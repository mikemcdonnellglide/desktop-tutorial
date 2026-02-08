const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const { generateBrief } = require("./generate-brief");
const { buildDocx } = require("./build-docx");
const { sendBriefEmail } = require("./send-email");

/**
 * Handle Stripe webhook events.
 * When a checkout session completes:
 *   1. Parse the brief inputs from session metadata
 *   2. Generate each brief via Claude
 *   3. Convert to DOCX
 *   4. Email to the client
 */
async function handleWebhook(req, res) {
  const sig = req.headers["stripe-signature"];

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    // Acknowledge immediately — process in background
    res.json({ received: true });

    try {
      const briefInputs = JSON.parse(session.metadata.brief_inputs);
      console.log(
        `Payment received. Generating ${briefInputs.length} brief(s) for ${session.customer_email}...`
      );

      for (const input of briefInputs) {
        try {
          console.log(`  Generating brief for: ${input.websiteUrl}`);
          const brief = await generateBrief(input);

          console.log(`  Building DOCX...`);
          const docBuffer = await buildDocx(brief);

          console.log(`  Sending email to ${input.email}...`);
          await sendBriefEmail({
            to: input.email,
            name: input.name,
            docBuffer,
            briefTitle: brief.briefTitle || "Content Brief",
          });

          console.log(`  Brief delivered to ${input.email}`);
        } catch (briefErr) {
          console.error(
            `  Failed to generate/deliver brief for ${input.websiteUrl}:`,
            briefErr
          );
          // TODO: queue a retry or send a failure notification
        }
      }

      console.log("All briefs processed.");
    } catch (err) {
      console.error("Failed to process briefs:", err);
    }

    return;
  }

  // For other events, just acknowledge
  res.json({ received: true });
}

module.exports = { handleWebhook };
