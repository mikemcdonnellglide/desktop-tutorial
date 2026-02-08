const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

/**
 * Generate a comprehensive content brief using Claude.
 *
 * @param {object} input
 * @param {string} input.name          – Client name
 * @param {string} input.email         – Client email
 * @param {string} input.websiteUrl    – Their website
 * @param {string} input.businessDescription – Who they are / what they do
 * @param {string} input.competitors   – Main competitors (comma-separated)
 * @param {string} input.goals         – What they're trying to achieve
 * @returns {Promise<object>}          – Structured brief object
 */
async function generateBrief(input) {
  const prompt = `You are an expert SEO strategist and content marketing consultant working for Glide Marketing, a leading UK digital marketing agency. You have been paid to produce a premium, actionable content brief.

CLIENT INFORMATION:
- Name: ${input.name}
- Website: ${input.websiteUrl}
- Business description: ${input.businessDescription}
- Main competitors: ${input.competitors || "Not specified – research likely competitors based on their business description"}
- Goals: ${input.goals || "Increase organic traffic and improve search visibility"}

Produce a comprehensive content brief in the following JSON structure. Be specific, data-driven, and actionable. Every section must contain real, usable recommendations — not generic filler.

{
  "briefTitle": "Content Brief: [Primary Target Keyword/Topic]",
  "preparedFor": "${input.name}",
  "preparedBy": "Glide Marketing",
  "date": "${new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}",

  "executiveSummary": "2-3 paragraph overview of the opportunity, the market landscape, and the recommended content approach.",

  "targetKeywords": {
    "primary": { "keyword": "", "estimatedSearchVolume": "", "difficulty": "", "intent": "" },
    "secondary": [
      { "keyword": "", "estimatedSearchVolume": "", "difficulty": "", "intent": "" }
    ],
    "longTail": [
      { "keyword": "", "estimatedSearchVolume": "", "intent": "" }
    ]
  },

  "competitorAnalysis": [
    {
      "competitor": "",
      "topRankingContent": "",
      "strengths": "",
      "weaknesses": "",
      "contentGaps": ""
    }
  ],

  "targetAudience": {
    "primaryPersona": "",
    "painPoints": [],
    "searchBehaviour": "",
    "contentPreferences": ""
  },

  "contentRecommendations": {
    "recommendedTitle": "",
    "alternativeTitles": [],
    "contentType": "",
    "recommendedWordCount": "",
    "tone": "",
    "formatGuidelines": ""
  },

  "contentOutline": {
    "introduction": "",
    "sections": [
      { "heading": "", "subheadings": [], "keyPoints": [], "targetKeywords": [] }
    ],
    "conclusion": ""
  },

  "seoGuidelines": {
    "metaTitle": "",
    "metaDescription": "",
    "urlSlug": "",
    "internalLinkingSuggestions": [],
    "externalLinkingSuggestions": [],
    "imageAltTextGuidance": "",
    "schemaMarkupRecommendation": ""
  },

  "trendInsights": {
    "currentTrends": [],
    "seasonalConsiderations": "",
    "emergingTopics": []
  },

  "callToAction": {
    "primaryCTA": "",
    "secondaryCTA": "",
    "placement": ""
  },

  "kpis": [
    { "metric": "", "target": "", "timeframe": "" }
  ],

  "additionalNotes": ""
}

IMPORTANT RULES:
1. Return ONLY valid JSON — no markdown, no code fences, no commentary.
2. Provide at least 4 secondary keywords and 6 long-tail keywords.
3. Analyse at least 3 competitors (use the ones provided or research likely ones).
4. The content outline must have at least 6 detailed sections.
5. All recommendations must be specific to THIS business — no generic advice.
6. Use UK English spelling throughout.
7. Search volume and difficulty should be realistic estimates based on your knowledge.
8. Trends and insights should reflect the current market landscape.`;

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 8000,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content[0].text;

  // Parse the JSON response
  try {
    return JSON.parse(text);
  } catch {
    // If Claude included any wrapping, extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("Failed to parse brief from AI response.");
  }
}

module.exports = { generateBrief };
