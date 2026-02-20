# Mini SEO Audit: theevpros.com

**Date:** 2026-02-20
**Site:** [The EV Pros](https://theevpros.com/) — UK EV Repair Directory & Professional Community

---

## 1. Indexation & Crawlability

### Google Index Status: CRITICAL ISSUE

A `site:theevpros.com` search returns **only 1 indexed page** (the homepage). For a directory site with membership plans, multiple service categories, and presumably individual business listings, this is a severe problem. A site like this should have dozens to hundreds of indexed pages.

**Impact:** The site is essentially invisible to Google for any long-tail or category-level searches.

**Recommendations:**
- Verify Google Search Console is set up and inspect the index coverage report for errors
- Check for a `noindex` meta tag or X-Robots-Tag header that may be blocking indexing
- Ensure internal pages (pricing, about, contact, individual listings, blog) are crawlable and not behind authentication walls
- Submit an XML sitemap via Google Search Console

### Robots.txt & Sitemap: UNABLE TO VERIFY

Direct requests to `https://theevpros.com/robots.txt` and `https://theevpros.com/sitemap.xml` were not accessible during this audit. The server returned `403 Forbidden` with `x-deny-reason: host_not_allowed` via an Envoy proxy, suggesting Cloudflare or similar CDN/WAF protection.

**Recommendations:**
- Ensure `robots.txt` exists and does not inadvertently block important paths
- Create and submit an XML sitemap listing all public-facing pages
- Verify the WAF/CDN is not blocking legitimate search engine crawlers (Googlebot, Bingbot)

---

## 2. Title Tag & Meta Description

### Title Tag
**Current:** `The EV Pros – UK EV Repair Directory & Professional Community`

**Assessment:** Good structure. Includes the brand name, geographic qualifier (UK), and primary keywords (EV Repair Directory). At ~60 characters, it fits within Google's display limit.

**Minor improvement:** Consider leading with the value proposition for better CTR:
> `UK EV Repair Directory & Professional Community | The EV Pros`

### Meta Description
**Current (from search snippet):** Describes finding trusted EV repair professionals across the UK for battery, motor, and charging system repairs.

**Assessment:** The description appears functional but could be stronger with a clear call-to-action and differentiation.

**Recommendation:** Include a CTA and unique selling points:
> `Find trusted EV repair specialists across the UK for battery, motor & charging system repairs. 60-day free trial for professionals. Join the UK's verified EV network.`

---

## 3. Content & Heading Structure

### What's Visible
Based on search engine data, the homepage covers:
- Searchable directory (by location, service type, vehicle brand)
- Trust badge system for verified professionals
- Knowledge base & training resources
- Community networking features
- Membership plans with 60-day free trial
- Service categories: vehicle sales, maintenance, repair, parts sourcing

### Issues
- **No secondary pages indexed:** About, pricing, contact, FAQ, blog — none appear in search results. Either they don't exist or they're blocked from indexing.
- **No content marketing / blog:** No evidence of blog posts, guides, or educational content that would attract organic traffic.
- **No individual listing pages indexed:** For a directory, individual business pages are the primary SEO asset. Their absence in the index is the single biggest SEO gap.

**Recommendations:**
- Create standalone, indexable pages for each business listing with unique content
- Add a blog targeting keywords like "EV battery repair near me," "electric car MOT UK," "EV charging system repair cost"
- Ensure key pages (about, pricing, FAQ, contact) are publicly accessible and indexable

---

## 4. Technical SEO Observations

### Server & Infrastructure
- Server identified as **Envoy** (reverse proxy), suggesting the site is behind a CDN or application platform
- HTTPS is properly configured (redirects from HTTP)
- Aggressive bot protection may be blocking legitimate crawlers — this needs investigation

### Potential Issues
- **JavaScript-rendered content:** If the site is a single-page application (SPA) built with React, Vue, or similar, Google may struggle to index dynamic content. Server-side rendering (SSR) or static site generation (SSG) would be essential.
- **Bot blocking:** The 403 responses to standard HTTP clients suggest the WAF may be overly aggressive. Googlebot should be whitelisted.
- **Page speed:** Unable to measure directly, but should be tested via [PageSpeed Insights](https://pagespeed.web.dev/) — aim for 90+ on desktop and 70+ on mobile.

**Recommendations:**
- Test with Google's URL Inspection tool to confirm Google can render the pages
- Review WAF rules to ensure Googlebot and other search engine bots are not blocked
- Implement server-side rendering if using a JavaScript framework

---

## 5. Off-Site SEO & Authority

### Domain Authority & Backlinks
- No backlink data available from public tools during this audit
- The domain appears relatively new with limited web presence

### Social Media Presence: MISSING
- **No LinkedIn company page** found for theevpros.com
- **No Twitter/X, Facebook, or Instagram** profiles found
- This is a missed opportunity for brand signals, referral traffic, and link building

### Local SEO
- No evidence of Google Business Profile
- For a UK-focused directory, local SEO signals are important

**Recommendations:**
- Create and maintain social media profiles (LinkedIn, Twitter/X, Facebook minimum)
- Set up a Google Business Profile if applicable
- Pursue backlinks from UK EV industry publications (e.g., Inside EVs, EV publications)
- Get listed on relevant UK business directories

---

## 6. Keyword Opportunity Analysis

### Primary Keywords (Not Currently Ranking)
| Keyword | Monthly Search Volume (est.) | Difficulty |
|---------|------------------------------|------------|
| EV repair UK | Medium | Medium |
| electric car repair near me | High | Medium |
| EV battery replacement UK | Medium | Medium |
| electric vehicle mechanic | Medium | Low-Medium |
| EV charging repair | Low-Medium | Low |

### Content Gap Opportunities
- "How much does EV battery replacement cost UK"
- "Electric car MOT requirements"
- "Common EV problems and repairs"
- "EV warranty and independent repair rights UK"
- "Best EV repair garages [city name]" (location pages)

---

## 7. Priority Action Items (Ranked)

### Critical (Do Immediately)
1. **Fix indexation** — Investigate why only 1 page is indexed. Check for `noindex` tags, JavaScript rendering issues, or bot blocking.
2. **Create and submit XML sitemap** to Google Search Console.
3. **Verify Googlebot access** — Ensure the WAF/CDN is not blocking search engine crawlers.

### High Priority
4. **Make directory listings indexable** — Each business should have its own URL with unique, crawlable content.
5. **Create essential pages** — About, Contact, FAQ, Pricing should all be standalone, indexable pages.
6. **Set up Google Search Console** (if not already done) and monitor index coverage.

### Medium Priority
7. **Start a blog** with EV repair guides targeting long-tail keywords.
8. **Create location-based landing pages** (e.g., "EV Repair London," "EV Repair Manchester").
9. **Build social media profiles** on LinkedIn, Twitter/X, and Facebook.
10. **Implement structured data** (LocalBusiness schema, FAQ schema, Review schema).

### Lower Priority
11. **Build backlinks** via UK EV industry partnerships, guest posts, and directory submissions.
12. **Optimize Core Web Vitals** and page speed.
13. **Add internal linking strategy** connecting blog posts to directory listings and service pages.

---

## Summary

**Overall SEO Health: Poor (needs significant work)**

The EV Pros has a solid value proposition and good title tag, but the site is fundamentally underperforming in search due to critical indexation issues. Only 1 page is indexed by Google, which means the site is essentially invisible for organic search. The immediate priority should be diagnosing and fixing crawlability/indexation problems, followed by creating indexable directory listing pages and supporting content. The lack of social media presence and content marketing represent significant missed opportunities in a growing market.

The UK EV repair market is expanding rapidly, and there is genuine search demand for the services this directory connects. Addressing the issues above could position The EV Pros to capture meaningful organic traffic.
