const nodemailer = require("nodemailer");

let transporter;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
}

/**
 * Send the content brief as a .docx attachment.
 *
 * @param {object} opts
 * @param {string} opts.to        – Recipient email
 * @param {string} opts.name      – Recipient name
 * @param {Buffer} opts.docBuffer – The .docx file as a Buffer
 * @param {string} opts.briefTitle – Title for the email subject
 */
async function sendBriefEmail({ to, name, docBuffer, briefTitle }) {
  const mail = getTransporter();

  const safeTitle = (briefTitle || "Content Brief").replace(/[^a-zA-Z0-9 \-]/g, "");
  const filename = `${safeTitle.replace(/\s+/g, "-")}.docx`;

  await mail.sendMail({
    from: process.env.EMAIL_FROM || "Glide Marketing <briefs@glidemarketing.co.uk>",
    to,
    subject: `Your Content Brief is Ready — ${safeTitle}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #1A1A2E; padding: 30px; text-align: center;">
          <h1 style="color: #FFFFFF; margin: 0; font-size: 24px;">Glide Marketing</h1>
          <p style="color: #E94560; margin: 5px 0 0 0; font-size: 14px;">Content Brief Generator</p>
        </div>
        <div style="padding: 30px; background: #FFFFFF;">
          <p style="color: #333333; font-size: 16px;">Hi ${name},</p>
          <p style="color: #333333; font-size: 16px;">
            Thank you for your purchase! Your AI-powered content brief is attached to this email as a Word document.
          </p>
          <p style="color: #333333; font-size: 16px;">
            This brief includes:
          </p>
          <ul style="color: #333333; font-size: 15px; line-height: 1.8;">
            <li>Target keyword research with volume & difficulty estimates</li>
            <li>Competitor analysis with content gap identification</li>
            <li>Target audience persona and pain points</li>
            <li>Full content outline with section-by-section guidance</li>
            <li>SEO guidelines including meta tags and schema markup</li>
            <li>Current trend insights and emerging topics</li>
            <li>KPIs to measure content performance</li>
          </ul>
          <p style="color: #333333; font-size: 16px;">
            If you have any questions or would like to discuss a full content strategy,
            we'd love to help.
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://glidemarketing.co.uk"
               style="background: #E94560; color: #FFFFFF; padding: 12px 30px;
                      text-decoration: none; border-radius: 5px; font-size: 16px;">
              Visit Glide Marketing
            </a>
          </div>
        </div>
        <div style="background: #F5F5F5; padding: 20px; text-align: center;">
          <p style="color: #888888; font-size: 12px; margin: 0;">
            &copy; ${new Date().getFullYear()} Glide Marketing | glidemarketing.co.uk
          </p>
        </div>
      </div>
    `,
    attachments: [
      {
        filename,
        content: docBuffer,
        contentType:
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      },
    ],
  });

  console.log(`Brief emailed to ${to}`);
}

module.exports = { sendBriefEmail };
