require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const { handleWebhook } = require("./webhook");

const app = express();

// Stripe webhook needs raw body - must be before express.json()
app.post(
  "/api/webhook",
  express.raw({ type: "application/json" }),
  handleWebhook
);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// ---------------------------------------------------------------------------
// Pricing tiers
// ---------------------------------------------------------------------------
const PRICING = {
  single: { briefs: 1, price: 1000, label: "1 Content Brief" },
  five_pack: { briefs: 5, price: 3000, label: "5 Content Briefs" },
  ten_pack: { briefs: 10, price: 5000, label: "10 Content Briefs" },
};

// ---------------------------------------------------------------------------
// POST /api/checkout  –  Create a Stripe Checkout Session
// ---------------------------------------------------------------------------
app.post("/api/checkout", async (req, res) => {
  try {
    const { plan, briefInputs } = req.body;
    const tier = PRICING[plan];

    if (!tier) {
      return res.status(400).json({ error: "Invalid plan selected." });
    }

    if (!briefInputs || !Array.isArray(briefInputs) || briefInputs.length === 0) {
      return res.status(400).json({ error: "At least one brief input is required." });
    }

    // Validate each brief input
    for (const input of briefInputs) {
      if (!input.name || !input.email || !input.websiteUrl || !input.businessDescription) {
        return res.status(400).json({
          error: "Each brief requires: name, email, websiteUrl, and businessDescription.",
        });
      }
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: briefInputs[0].email,
      line_items: [
        {
          price_data: {
            currency: "gbp",
            product_data: {
              name: tier.label,
              description: `AI-powered content brief${tier.briefs > 1 ? "s" : ""} by Glide Marketing`,
            },
            unit_amount: tier.price,
          },
          quantity: 1,
        },
      ],
      metadata: {
        plan,
        brief_inputs: JSON.stringify(briefInputs),
      },
      success_url: `${process.env.BASE_URL || "http://localhost:3000"}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.BASE_URL || "http://localhost:3000"}/cancel.html`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ error: "Failed to create checkout session." });
  }
});

// ---------------------------------------------------------------------------
// GET /api/session/:id  –  Check session status (for success page)
// ---------------------------------------------------------------------------
app.get("/api/session/:id", async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.id);
    res.json({
      status: session.payment_status,
      email: session.customer_email,
      plan: session.metadata.plan,
    });
  } catch (err) {
    res.status(404).json({ error: "Session not found." });
  }
});

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Content Brief Generator running on port ${PORT}`);
});
