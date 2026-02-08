# AI Content Brief Generator

A paid, AI-powered content brief generator for [Glide Marketing](https://glidemarketing.co.uk). Clients select a plan, fill in their project details, pay via Stripe, and receive a comprehensive content brief as a Word document in their inbox within minutes.

## How It Works

```
Client fills form  →  Stripe Checkout  →  Payment confirmed (webhook)
                                              ↓
                                         Claude AI generates brief
                                              ↓
                                         DOCX document built
                                              ↓
                                         Emailed to client
```

## Pricing Tiers

| Plan    | Briefs | Price |
|---------|--------|-------|
| Starter | 1      | £10   |
| Growth  | 5      | £30   |
| Agency  | 10     | £50   |

## What Each Brief Includes

- Target keyword research (primary, secondary, long-tail) with volume and difficulty
- Competitor analysis with content gaps
- Target audience persona and pain points
- Full content outline with section-by-section guidance
- SEO guidelines (meta tags, URL slug, schema markup, internal/external linking)
- Current trend insights and emerging topics
- Call-to-action recommendations
- KPIs and performance targets

## Tech Stack

- **Backend**: Node.js + Express
- **Payments**: Stripe Checkout + Webhooks
- **AI**: Anthropic Claude API (claude-sonnet-4-20250514)
- **Documents**: `docx` library (generates .docx Word files)
- **Email**: Nodemailer (any SMTP provider)
- **Frontend**: Vanilla HTML/CSS/JS (embeddable widget)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

- **Stripe**: Get keys from [dashboard.stripe.com](https://dashboard.stripe.com)
- **Anthropic**: Get API key from [console.anthropic.com](https://console.anthropic.com)
- **SMTP**: Use your email provider's SMTP settings (Gmail, SendGrid, Mailgun, etc.)

### 3. Set up Stripe webhook

In your Stripe dashboard:

1. Go to **Developers → Webhooks**
2. Add endpoint: `https://your-domain.com/api/webhook`
3. Select event: `checkout.session.completed`
4. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`

For local development, use the Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/webhook
```

### 4. Run the server

```bash
# Development (auto-restart on changes)
npm run dev

# Production
npm start
```

Visit `http://localhost:3000` to see the widget.

## Embedding on Your Website

Add this snippet to any page on glidemarketing.co.uk:

```html
<div id="glide-content-brief"></div>
<script src="https://your-api-domain.com/embed.js"
        data-api="https://your-api-domain.com"></script>
```

The widget loads in an iframe for style isolation, so it won't conflict with your site's CSS.

## Deployment

This can be deployed to any Node.js hosting:

### Railway / Render / Fly.io

1. Push the repo to GitHub
2. Connect to your hosting provider
3. Set the environment variables
4. Set start command: `npm start`
5. Configure the Stripe webhook URL to point at your deployed domain

### VPS (DigitalOcean, AWS EC2, etc.)

```bash
git clone <repo-url>
cd content-brief-generator
npm install
cp .env.example .env
# edit .env with your credentials
npm start
```

Use a reverse proxy (nginx/caddy) and process manager (pm2) for production.

## Project Structure

```
├── public/
│   ├── index.html       # Main widget (form + pricing)
│   ├── success.html      # Post-payment success page
│   ├── cancel.html       # Payment cancelled page
│   └── embed.js          # Embed script for external sites
├── src/
│   ├── server.js         # Express server + Stripe checkout
│   ├── webhook.js        # Stripe webhook handler (orchestrates the pipeline)
│   ├── generate-brief.js # Claude AI brief generation
│   ├── build-docx.js     # Word document builder
│   └── send-email.js     # Email delivery via SMTP
├── .env.example
├── package.json
└── README.md
```

## Currency

All prices are in **GBP (£)**. To change currency, update:
1. `currency` in `src/server.js` (Stripe line item)
2. Price displays in `public/index.html`
