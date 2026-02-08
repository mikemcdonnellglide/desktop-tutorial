const {
  Document,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  BorderStyle,
  Packer,
  PageBreak,
} = require("docx");

// Brand colours
const BRAND = {
  primary: "1A1A2E",
  accent: "E94560",
  light: "F5F5F5",
  text: "333333",
};

// Helpers ----------------------------------------------------------------

function heading(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({
    heading: level,
    spacing: { before: 300, after: 120 },
    children: [
      new TextRun({
        text,
        bold: true,
        color: BRAND.primary,
        font: "Calibri",
      }),
    ],
  });
}

function body(text) {
  return new Paragraph({
    spacing: { after: 100 },
    children: [
      new TextRun({ text, font: "Calibri", size: 22, color: BRAND.text }),
    ],
  });
}

function bullet(text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60 },
    children: [
      new TextRun({ text, font: "Calibri", size: 22, color: BRAND.text }),
    ],
  });
}

function labelValue(label, value) {
  return new Paragraph({
    spacing: { after: 80 },
    children: [
      new TextRun({ text: `${label}: `, bold: true, font: "Calibri", size: 22, color: BRAND.primary }),
      new TextRun({ text: String(value), font: "Calibri", size: 22, color: BRAND.text }),
    ],
  });
}

function divider() {
  return new Paragraph({
    spacing: { before: 200, after: 200 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 1, color: BRAND.accent },
    },
    children: [new TextRun({ text: "" })],
  });
}

function keywordTable(keywords) {
  const rows = keywords.map(
    (kw) =>
      new TableRow({
        children: [
          new TableCell({
            width: { size: 3500, type: WidthType.DXA },
            children: [body(kw.keyword || "")],
          }),
          new TableCell({
            width: { size: 2000, type: WidthType.DXA },
            children: [body(kw.estimatedSearchVolume || kw.searchVolume || "—")],
          }),
          new TableCell({
            width: { size: 1500, type: WidthType.DXA },
            children: [body(kw.difficulty || "—")],
          }),
          new TableCell({
            width: { size: 2500, type: WidthType.DXA },
            children: [body(kw.intent || "—")],
          }),
        ],
      })
  );

  // Header row
  const header = new TableRow({
    tableHeader: true,
    children: ["Keyword", "Est. Volume", "Difficulty", "Intent"].map(
      (h) =>
        new TableCell({
          width: { size: 2500, type: WidthType.DXA },
          shading: { fill: BRAND.primary },
          children: [
            new Paragraph({
              children: [
                new TextRun({ text: h, bold: true, color: "FFFFFF", font: "Calibri", size: 20 }),
              ],
            }),
          ],
        })
    ),
  });

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [header, ...rows],
  });
}

// Build doc --------------------------------------------------------------

async function buildDocx(brief) {
  const children = [];

  // Title page
  children.push(
    new Paragraph({ spacing: { before: 2000 }, children: [] }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: brief.briefTitle || "Content Brief",
          bold: true,
          size: 52,
          color: BRAND.primary,
          font: "Calibri",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 },
      children: [
        new TextRun({
          text: `Prepared for ${brief.preparedFor || "Client"}`,
          size: 28,
          color: BRAND.text,
          font: "Calibri",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 100 },
      children: [
        new TextRun({
          text: `By ${brief.preparedBy || "Glide Marketing"}`,
          size: 24,
          color: BRAND.accent,
          font: "Calibri",
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: brief.date || new Date().toLocaleDateString("en-GB"),
          size: 22,
          color: BRAND.text,
          font: "Calibri",
          italics: true,
        }),
      ],
    }),
    new Paragraph({ children: [new PageBreak()] })
  );

  // Executive Summary
  children.push(heading("Executive Summary"), body(brief.executiveSummary || ""), divider());

  // Target Keywords
  if (brief.targetKeywords) {
    children.push(heading("Target Keywords"));

    if (brief.targetKeywords.primary) {
      children.push(heading("Primary Keyword", HeadingLevel.HEADING_2));
      children.push(keywordTable([brief.targetKeywords.primary]));
    }

    if (brief.targetKeywords.secondary?.length) {
      children.push(heading("Secondary Keywords", HeadingLevel.HEADING_2));
      children.push(keywordTable(brief.targetKeywords.secondary));
    }

    if (brief.targetKeywords.longTail?.length) {
      children.push(heading("Long-Tail Keywords", HeadingLevel.HEADING_2));
      children.push(keywordTable(brief.targetKeywords.longTail));
    }
    children.push(divider());
  }

  // Competitor Analysis
  if (brief.competitorAnalysis?.length) {
    children.push(heading("Competitor Analysis"));
    for (const comp of brief.competitorAnalysis) {
      children.push(heading(comp.competitor || "Competitor", HeadingLevel.HEADING_2));
      children.push(labelValue("Top Ranking Content", comp.topRankingContent));
      children.push(labelValue("Strengths", comp.strengths));
      children.push(labelValue("Weaknesses", comp.weaknesses));
      children.push(labelValue("Content Gaps", comp.contentGaps));
    }
    children.push(divider());
  }

  // Target Audience
  if (brief.targetAudience) {
    const ta = brief.targetAudience;
    children.push(heading("Target Audience"));
    children.push(labelValue("Primary Persona", ta.primaryPersona));
    if (ta.painPoints?.length) {
      children.push(heading("Pain Points", HeadingLevel.HEADING_3));
      ta.painPoints.forEach((p) => children.push(bullet(p)));
    }
    children.push(labelValue("Search Behaviour", ta.searchBehaviour));
    children.push(labelValue("Content Preferences", ta.contentPreferences));
    children.push(divider());
  }

  // Content Recommendations
  if (brief.contentRecommendations) {
    const cr = brief.contentRecommendations;
    children.push(heading("Content Recommendations"));
    children.push(labelValue("Recommended Title", cr.recommendedTitle));
    if (cr.alternativeTitles?.length) {
      children.push(heading("Alternative Titles", HeadingLevel.HEADING_3));
      cr.alternativeTitles.forEach((t) => children.push(bullet(t)));
    }
    children.push(labelValue("Content Type", cr.contentType));
    children.push(labelValue("Recommended Word Count", cr.recommendedWordCount));
    children.push(labelValue("Tone", cr.tone));
    children.push(labelValue("Format Guidelines", cr.formatGuidelines));
    children.push(divider());
  }

  // Content Outline
  if (brief.contentOutline) {
    const co = brief.contentOutline;
    children.push(heading("Content Outline"));
    children.push(heading("Introduction", HeadingLevel.HEADING_2));
    children.push(body(co.introduction || ""));

    if (co.sections?.length) {
      for (const section of co.sections) {
        children.push(heading(section.heading, HeadingLevel.HEADING_2));
        if (section.subheadings?.length) {
          section.subheadings.forEach((sh) =>
            children.push(heading(sh, HeadingLevel.HEADING_3))
          );
        }
        if (section.keyPoints?.length) {
          children.push(heading("Key Points", HeadingLevel.HEADING_3));
          section.keyPoints.forEach((kp) => children.push(bullet(kp)));
        }
        if (section.targetKeywords?.length) {
          children.push(
            labelValue("Target Keywords", section.targetKeywords.join(", "))
          );
        }
      }
    }

    children.push(heading("Conclusion", HeadingLevel.HEADING_2));
    children.push(body(co.conclusion || ""));
    children.push(divider());
  }

  // SEO Guidelines
  if (brief.seoGuidelines) {
    const seo = brief.seoGuidelines;
    children.push(heading("SEO Guidelines"));
    children.push(labelValue("Meta Title", seo.metaTitle));
    children.push(labelValue("Meta Description", seo.metaDescription));
    children.push(labelValue("URL Slug", seo.urlSlug));
    if (seo.internalLinkingSuggestions?.length) {
      children.push(heading("Internal Linking Suggestions", HeadingLevel.HEADING_3));
      seo.internalLinkingSuggestions.forEach((s) => children.push(bullet(s)));
    }
    if (seo.externalLinkingSuggestions?.length) {
      children.push(heading("External Linking Suggestions", HeadingLevel.HEADING_3));
      seo.externalLinkingSuggestions.forEach((s) => children.push(bullet(s)));
    }
    children.push(labelValue("Image Alt Text Guidance", seo.imageAltTextGuidance));
    children.push(labelValue("Schema Markup", seo.schemaMarkupRecommendation));
    children.push(divider());
  }

  // Trend Insights
  if (brief.trendInsights) {
    const ti = brief.trendInsights;
    children.push(heading("Trend Insights"));
    if (ti.currentTrends?.length) {
      children.push(heading("Current Trends", HeadingLevel.HEADING_2));
      ti.currentTrends.forEach((t) => children.push(bullet(t)));
    }
    children.push(labelValue("Seasonal Considerations", ti.seasonalConsiderations));
    if (ti.emergingTopics?.length) {
      children.push(heading("Emerging Topics", HeadingLevel.HEADING_2));
      ti.emergingTopics.forEach((t) => children.push(bullet(t)));
    }
    children.push(divider());
  }

  // Call to Action
  if (brief.callToAction) {
    const cta = brief.callToAction;
    children.push(heading("Call to Action Recommendations"));
    children.push(labelValue("Primary CTA", cta.primaryCTA));
    children.push(labelValue("Secondary CTA", cta.secondaryCTA));
    children.push(labelValue("Placement", cta.placement));
    children.push(divider());
  }

  // KPIs
  if (brief.kpis?.length) {
    children.push(heading("Key Performance Indicators"));
    const kpiHeader = new TableRow({
      tableHeader: true,
      children: ["Metric", "Target", "Timeframe"].map(
        (h) =>
          new TableCell({
            shading: { fill: BRAND.primary },
            children: [
              new Paragraph({
                children: [
                  new TextRun({ text: h, bold: true, color: "FFFFFF", font: "Calibri", size: 20 }),
                ],
              }),
            ],
          })
      ),
    });
    const kpiRows = brief.kpis.map(
      (kpi) =>
        new TableRow({
          children: [kpi.metric, kpi.target, kpi.timeframe].map(
            (v) =>
              new TableCell({
                children: [body(v || "")],
              })
          ),
        })
    );
    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [kpiHeader, ...kpiRows],
      })
    );
    children.push(divider());
  }

  // Additional Notes
  if (brief.additionalNotes) {
    children.push(heading("Additional Notes"));
    children.push(body(brief.additionalNotes));
  }

  // Footer
  children.push(
    new Paragraph({ spacing: { before: 400 }, children: [] }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: "Generated by Glide Marketing — glidemarketing.co.uk",
          italics: true,
          color: BRAND.accent,
          font: "Calibri",
          size: 20,
        }),
      ],
    })
  );

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: "Calibri", size: 22, color: BRAND.text },
        },
      },
    },
    sections: [{ children }],
  });

  return Packer.toBuffer(doc);
}

module.exports = { buildDocx };
