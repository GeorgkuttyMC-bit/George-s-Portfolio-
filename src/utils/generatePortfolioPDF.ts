import { jsPDF } from "jspdf";
import {
  personalInfo,
  experiences,
  education,
  skills,
  aiTools,
  certifications,
  portfolioWorks,
  webApps,
  aiArtworks,
  youtubeShorts,
} from "../data";
import {
  experiences_de,
  education_de,
  certifications_de,
  portfolioWorks_de,
} from "../i18n/data_de";
import { translations, type Language } from "../i18n/translations";

// Color palette (RGB tuples)
const COLORS = {
  headerBg: [15, 23, 42] as const, // slate-900
  accent: [37, 99, 235] as const, // blue-600
  accentLight: [147, 197, 253] as const, // blue-300
  link: [29, 78, 216] as const, // blue-700
  heading: [15, 23, 42] as const, // slate-900
  body: [51, 65, 85] as const, // slate-700
  muted: [100, 116, 139] as const, // slate-500
  border: [226, 232, 240] as const, // slate-200
  cardBg: [248, 250, 252] as const, // slate-50
  white: [255, 255, 255] as const,
};

function sanitizeText(text: string): string {
  // Ensure WinAnsi compatibility for standard jsPDF Helvetica font
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2026/g, "...")
    .replace(/\u00A0/g, " ");
}

export function generatePortfolioPDF(language: Language): void {
  const isGerman = language === "de";
  const tr = translations[language];
  const expList = isGerman ? experiences_de : experiences;
  const eduList = isGerman ? education_de : education;
  const certList = isGerman ? certifications_de : certifications;
  const workList = isGerman ? portfolioWorks_de : portfolioWorks;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  doc.setProperties({
    title: `${personalInfo.name} - Portfolio`,
    subject: `${personalInfo.role} Portfolio & Case Studies`,
    author: personalInfo.fullName,
    keywords: "Graphic Designer, Generative AI, Portfolio, Infographics, AR, Adobe Firefly",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  const footerReserve = 16;
  const bottomLimit = pageHeight - footerReserve;

  let y = 0;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > bottomLimit) {
      doc.addPage();
      y = 18;
    }
  };

  const drawSectionHeader = (title: string, subtitle?: string) => {
    ensureSpace(18);
    y += 4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.setTextColor(...COLORS.heading);
    doc.text(sanitizeText(title), marginX, y);

    if (subtitle) {
      const titleW = doc.getTextWidth(sanitizeText(title));
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...COLORS.muted);
      doc.text(sanitizeText(`  |  ${subtitle}`), marginX + titleW, y);
    }

    y += 2.2;
    doc.setDrawColor(...COLORS.accent);
    doc.setLineWidth(0.6);
    doc.line(marginX, y, marginX + 26, y);
    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.25);
    doc.line(marginX + 26, y, marginX + contentWidth, y);
    y += 6;
  };

  const drawWrappedText = (
    text: string,
    x: number,
    maxWidth: number,
    fontSize: number,
    color: readonly [number, number, number],
    fontStyle: "normal" | "bold" | "italic" = "normal",
    lineHeightFactor = 1.42
  ) => {
    doc.setFont("helvetica", fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lineHeight = fontSize * 0.352778 * lineHeightFactor;
    const lines = doc.splitTextToSize(sanitizeText(text), maxWidth) as string[];
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  const drawClickableLink = (
    label: string,
    url: string,
    x: number,
    yPos: number,
    fontSize: number,
    color: readonly [number, number, number] = COLORS.link,
    fontStyle: "normal" | "bold" = "normal"
  ): number => {
    const cleanLabel = sanitizeText(label);
    doc.setFont("helvetica", fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    doc.textWithLink(cleanLabel, x, yPos, { url });
    const textWidth = doc.getTextWidth(cleanLabel);
    // Subtle underline for link discoverability
    doc.setDrawColor(...color);
    doc.setLineWidth(0.18);
    doc.line(x, yPos + 0.6, x + textWidth, yPos + 0.6);
    return textWidth;
  };

  // =========================================================================
  // 1. HEADER BANNER (with clickable contact & social hyperlinks)
  // =========================================================================
  const headerHeight = 47;
  doc.setFillColor(...COLORS.headerBg);
  doc.rect(0, 0, pageWidth, headerHeight, "F");
  doc.setFillColor(...COLORS.accent);
  doc.rect(0, headerHeight, pageWidth, 1.4, "F");

  // Name & Role
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...COLORS.white);
  doc.text(sanitizeText(personalInfo.name), marginX, 16);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.accentLight);
  doc.text(sanitizeText(`${tr.hero.role}  |  ${personalInfo.fullName}`), marginX, 23);

  // Contact line (clickable email + phone + location)
  const contactY = 31;
  let cx = marginX;
  cx += drawClickableLink(
    personalInfo.email,
    `mailto:${personalInfo.email}`,
    cx,
    contactY,
    9,
    COLORS.white
  );
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  const sep = "   |   ";
  doc.text(sep, cx, contactY);
  cx += doc.getTextWidth(sep);

  cx += drawClickableLink(
    personalInfo.phone,
    `tel:${personalInfo.phone.replace(/\s+/g, "")}`,
    cx,
    contactY,
    9,
    COLORS.white
  );
  doc.setTextColor(148, 163, 184);
  doc.text(sep, cx, contactY);
  cx += doc.getTextWidth(sep);
  doc.setTextColor(226, 232, 240);
  doc.text(sanitizeText(personalInfo.location), cx, contactY);

  // Clickable Social Profile Links row
  const socialY = 39.5;
  const socialLinks = [
    { label: "LinkedIn Profile", url: personalInfo.linkedin },
    { label: "Behance Portfolio", url: personalInfo.behance },
    { label: "Instagram (AI Art)", url: personalInfo.instagram },
    { label: "YouTube Channel", url: personalInfo.youtube },
  ];
  let sx = marginX;
  socialLinks.forEach((item, idx) => {
    sx += drawClickableLink(
      item.label,
      item.url,
      sx,
      socialY,
      9,
      COLORS.accentLight,
      "bold"
    );
    if (idx < socialLinks.length - 1) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      const divider = "   ·   ";
      doc.text(divider, sx, socialY);
      sx += doc.getTextWidth(divider);
    }
  });

  y = headerHeight + 8;

  // =========================================================================
  // 2. ABOUT / EXECUTIVE SUMMARY
  // =========================================================================
  drawSectionHeader(tr.about.title, tr.about.subtitle);
  drawWrappedText(tr.about.description, marginX, contentWidth, 9.5, COLORS.body);
  y += 2;

  // =========================================================================
  // 3. SKILLS & AI TOOLS
  // =========================================================================
  drawSectionHeader(tr.skills.title, tr.skills.subtitle);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.heading);
  doc.text(sanitizeText(`${tr.skills.coreSkills}:`), marginX, y);
  y += 4.5;
  drawWrappedText(skills.join("  ·  "), marginX, contentWidth, 9, COLORS.body);
  y += 2.5;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...COLORS.heading);
  doc.text(sanitizeText(`${tr.skills.aiTools}:`), marginX, y);
  y += 4.5;
  drawWrappedText(
    aiTools.map((tool) => tool.name).join("  ·  "),
    marginX,
    contentWidth,
    9,
    COLORS.body
  );
  y += 2;

  // =========================================================================
  // 4. EXPERIENCE (Problem-Solving & Design Decisions)
  // =========================================================================
  drawSectionHeader(tr.experience.title, tr.experience.subtitle);

  expList.forEach((exp, index) => {
    ensureSpace(34);

    // Company + Date row
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...COLORS.heading);
    doc.text(sanitizeText(exp.role), marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.muted);
    const metaText = sanitizeText(`${exp.date}  |  ${exp.location}`);
    const metaW = doc.getTextWidth(metaText);
    doc.text(metaText, pageWidth - marginX - metaW, y);
    y += 4.8;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...COLORS.accent);
    doc.text(sanitizeText(exp.company), marginX, y);
    y += 5;

    // Summary
    drawWrappedText(exp.summary, marginX, contentWidth, 9, COLORS.body, "italic");
    y += 1.5;

    // 4-Pillar Problem Solving Entries
    const pillars = [
      { label: `01. ${tr.experience.challengeLabel}`, text: exp.challenge },
      { label: `02. ${tr.experience.approachLabel}`, text: exp.approach },
      { label: `03. ${tr.experience.decisionsLabel}`, text: exp.designDecisions },
      { label: `04. ${tr.experience.outcomeLabel}`, text: exp.outcome },
    ];

    for (const pillar of pillars) {
      ensureSpace(12);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(...COLORS.heading);
      doc.text(sanitizeText(pillar.label), marginX + 2, y);
      y += 4;
      drawWrappedText(pillar.text, marginX + 2, contentWidth - 2, 8.5, COLORS.body);
      y += 1.2;
    }

    // Deliverables
    ensureSpace(8);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.muted);
    const delivLabel = sanitizeText(`${tr.experience.deliverablesLabel}: `);
    doc.text(delivLabel, marginX + 2, y);
    const delivLabelW = doc.getTextWidth(delivLabel);
    const delivText = sanitizeText(exp.deliverables.join("  ·  "));
    const firstLineMax = contentWidth - 2 - delivLabelW;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...COLORS.body);
    if (doc.getTextWidth(delivText) <= firstLineMax) {
      doc.text(delivText, marginX + 2 + delivLabelW, y);
      y += 5;
    } else {
      y += 4;
      drawWrappedText(delivText, marginX + 2, contentWidth - 2, 8.5, COLORS.body);
    }

    if (index < expList.length - 1) {
      y += 2;
      doc.setDrawColor(...COLORS.border);
      doc.setLineWidth(0.25);
      doc.line(marginX, y, marginX + contentWidth, y);
      y += 5.5;
    } else {
      y += 2;
    }
  });

  // =========================================================================
  // 5. EDUCATION
  // =========================================================================
  drawSectionHeader(tr.education.title);

  eduList.forEach((edu) => {
    ensureSpace(16);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(...COLORS.heading);
    doc.text(sanitizeText(`${edu.degree} - ${edu.institution}`), marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...COLORS.muted);
    const dateW = doc.getTextWidth(sanitizeText(edu.date));
    doc.text(sanitizeText(edu.date), pageWidth - marginX - dateW, y);
    y += 4.8;

    drawWrappedText(edu.description, marginX, contentWidth, 9, COLORS.body);
    y += 2;
  });

  // =========================================================================
  // 6. CERTIFICATIONS (with clickable LinkedIn credential hyperlinks & work impact)
  // =========================================================================
  drawSectionHeader(tr.certifications.title, tr.certifications.subtitle);

  certList.forEach((cert, idx) => {
    const certUrl = `https://www.linkedin.com/feed/update/urn:li:activity:${cert.id}`;
    ensureSpace(20);

    const viewLabel = isGerman ? "Zertifikat öffnen" : "View Certificate";
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    const viewW = doc.getTextWidth(viewLabel);
    drawClickableLink(
      viewLabel,
      certUrl,
      pageWidth - marginX - viewW,
      y,
      8,
      COLORS.link
    );

    // Title as clickable link (clipped if needed so it never touches the right-aligned link)
    const maxTitleW = contentWidth - viewW - 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    const rawTitle = sanitizeText(`${idx + 1}. ${cert.title}`);
    const titleLines = doc.splitTextToSize(rawTitle, maxTitleW) as string[];
    titleLines.forEach((line, lineIdx) => {
      drawClickableLink(line, certUrl, marginX, y + lineIdx * 4.2, 9.5, COLORS.link, "bold");
    });
    y += titleLines.length * 4.2 + 0.4;

    // Institution & Category
    doc.setFont("helvetica", "italic");
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.muted);
    doc.text(sanitizeText(`${cert.institution}  ·  ${cert.category}`), marginX + 3, y);
    y += 3.8;

    // How it helps in work
    drawWrappedText(
      `${tr.certifications.workImpactLabel}: ${cert.workImpact}`,
      marginX + 3,
      contentWidth - 3,
      8.5,
      COLORS.body
    );
    y += 2.8;
  });

  // =========================================================================
  // 7. SELECTED PORTFOLIO WORKS (Behance - with clickable hyperlinks)
  // =========================================================================
  drawSectionHeader(tr.portfolio.title, "Behance");

  // Featured Project
  ensureSpace(18);
  const featuredUrl = "https://www.behance.net/gallery/98981099/NEXT-TECHNOLOGYS";
  drawClickableLink(
    "Featured Project: NEXT TECHNOLOGYS",
    featuredUrl,
    marginX,
    y,
    10,
    COLORS.link,
    "bold"
  );
  y += 4.5;
  drawWrappedText(
    "Comprehensive branding and digital design project on Behance exploring modern technological aesthetics and visual identity.",
    marginX,
    contentWidth,
    8.5,
    COLORS.body
  );
  drawClickableLink(featuredUrl, featuredUrl, marginX, y, 8, COLORS.muted);
  y += 6.5;

  // All Behance works
  workList.forEach((work, idx) => {
    ensureSpace(12);
    const label = `${idx + 1}. ${work.title}`;
    const labelW = drawClickableLink(label, work.link, marginX, y, 9, COLORS.link, "bold");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.muted);
    doc.text(sanitizeText(`  (${work.type})`), marginX + labelW, y);
    y += 4;
    drawClickableLink(work.link, work.link, marginX + 3, y, 7.5, COLORS.muted);
    y += 5;
  });

  ensureSpace(8);
  drawClickableLink(
    `${tr.portfolio.viewAll}: ${personalInfo.behance}`,
    personalInfo.behance,
    marginX,
    y,
    8.5,
    COLORS.accent,
    "bold"
  );
  y += 7;

  // =========================================================================
  // 8. AI-POWERED WEB APPLICATIONS (with clickable live URLs)
  // =========================================================================
  drawSectionHeader(
    isGerman ? "KI-gestützte Webanwendungen" : "AI-Powered Web Applications",
    "Live Projects"
  );

  webApps.forEach((app, idx) => {
    ensureSpace(18);
    drawClickableLink(
      `${idx + 1}. ${app.title}`,
      app.url,
      marginX,
      y,
      9.5,
      COLORS.link,
      "bold"
    );

    const openLabel = isGerman ? "App öffnen" : "Open Live App";
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    const openW = doc.getTextWidth(openLabel);
    drawClickableLink(openLabel, app.url, pageWidth - marginX - openW, y, 8, COLORS.link);
    y += 4.5;

    drawWrappedText(app.description, marginX + 3, contentWidth - 3, 8.5, COLORS.body);

    if (app.howToUse && app.howToUse.length > 0) {
      y += 1.2;
      ensureSpace(12);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.setTextColor(...COLORS.heading);
      doc.text(isGerman ? "So funktioniert die App:" : "How to Use:", marginX + 3, y);
      y += 3.8;
      app.howToUse.forEach((step, sIdx) => {
        drawWrappedText(`${sIdx + 1}. ${step}`, marginX + 5, contentWidth - 5, 8.2, COLORS.body);
      });
    }

    if (app.studentScenario) {
      y += 1.5;
      ensureSpace(14);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      doc.setTextColor(...COLORS.heading);
      doc.text(sanitizeText(app.studentScenario.heading), marginX + 3, y);
      y += 3.8;
      drawWrappedText(
        `Problem: ${app.studentScenario.problem}`,
        marginX + 5,
        contentWidth - 5,
        8.2,
        COLORS.body
      );
      drawWrappedText(
        `How to Solve Using the App: ${app.studentScenario.howToSolve}`,
        marginX + 5,
        contentWidth - 5,
        8.2,
        COLORS.body
      );
      drawWrappedText(
        `The Solution: ${app.studentScenario.solution}`,
        marginX + 5,
        contentWidth - 5,
        8.2,
        COLORS.body
      );
    }

    y += 0.8;
    drawClickableLink(app.url, app.url, marginX + 3, y, 7.8, COLORS.muted);
    y += 5.5;
  });

  // =========================================================================
  // 9. AI ART WORK (Instagram Reels - 2-column clickable directory)
  // =========================================================================
  drawSectionHeader(tr.aiArt.title, "Instagram Reels");

  const colGap = 8;
  const colWidth = (contentWidth - colGap) / 2;

  for (let i = 0; i < aiArtworks.length; i += 2) {
    ensureSpace(11);
    const rowStartY = y;
    const leftItem = aiArtworks[i];
    const rightItem = aiArtworks[i + 1];

    const renderReelCell = (item: (typeof aiArtworks)[number], xPos: number) => {
      const num = String(item.id).padStart(2, "0");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      const clippedTitle = (doc.splitTextToSize(sanitizeText(`#${num} ${item.title}`), colWidth) as string[])[0];
      drawClickableLink(
        clippedTitle,
        item.url,
        xPos,
        rowStartY,
        8.5,
        COLORS.link,
        "bold"
      );
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(...COLORS.muted);
      const sub = sanitizeText(item.subtitle);
      const clipped = doc.splitTextToSize(sub, colWidth)[0] as string;
      doc.text(clipped, xPos, rowStartY + 3.8);
    };

    renderReelCell(leftItem, marginX);
    if (rightItem) {
      renderReelCell(rightItem, marginX + colWidth + colGap);
    }

    y = rowStartY + 9;
  }

  ensureSpace(8);
  drawClickableLink(
    `${tr.aiArt.viewAll}: @georgecreativestudio`,
    personalInfo.instagram,
    marginX,
    y,
    8.5,
    COLORS.accent,
    "bold"
  );
  y += 7;

  // =========================================================================
  // 10. YOUTUBE AI MICRO-FILMS (2-column clickable directory)
  // =========================================================================
  drawSectionHeader(tr.youtube.title, tr.youtube.subtitle);

  for (let i = 0; i < youtubeShorts.length; i += 2) {
    ensureSpace(9);
    const rowStartY = y;
    const leftShort = youtubeShorts[i];
    const rightShort = youtubeShorts[i + 1];

    const renderShortCell = (item: (typeof youtubeShorts)[number], xPos: number) => {
      const shortUrl = `https://www.youtube.com/shorts/${item.videoId}`;
      const num = String(item.id).padStart(2, "0");
      drawClickableLink(
        `#${num} ${item.title}`,
        shortUrl,
        xPos,
        rowStartY,
        8.5,
        COLORS.link,
        "bold"
      );
    };

    renderShortCell(leftShort, marginX);
    if (rightShort) {
      renderShortCell(rightShort, marginX + colWidth + colGap);
    }

    y = rowStartY + 6.5;
  }

  ensureSpace(8);
  y += 1.5;
  drawClickableLink(
    `${tr.youtube.viewAll}: ${personalInfo.youtube}`,
    personalInfo.youtube,
    marginX,
    y,
    8.5,
    COLORS.accent,
    "bold"
  );

  // =========================================================================
  // RUNNING FOOTER ON EVERY PAGE (with clickable email & page numbers)
  // =========================================================================
  const totalPages = doc.getNumberOfPages();
  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    doc.setPage(pageNum);
    const footerY = pageHeight - 9;

    doc.setDrawColor(...COLORS.border);
    doc.setLineWidth(0.25);
    doc.line(marginX, footerY - 4, pageWidth - marginX, footerY - 4);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.muted);
    const leftPrefix = sanitizeText(`${personalInfo.name}  |  `);
    doc.text(leftPrefix, marginX, footerY);
    const prefixW = doc.getTextWidth(leftPrefix);
    drawClickableLink(
      personalInfo.email,
      `mailto:${personalInfo.email}`,
      marginX + prefixW,
      footerY,
      7.5,
      COLORS.muted
    );

    const pageLabel = isGerman
      ? `Seite ${pageNum} von ${totalPages}`
      : `Page ${pageNum} of ${totalPages}`;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.muted);
    const pageLabelW = doc.getTextWidth(pageLabel);
    doc.text(pageLabel, pageWidth - marginX - pageLabelW, footerY);
  }

  const filename = isGerman
    ? "Georgekutty_MC_Portfolio_DE.pdf"
    : "Georgekutty_MC_Portfolio_EN.pdf";

  doc.save(filename);
}
