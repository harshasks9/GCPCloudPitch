import { GeneratedPresentation } from "./types";
import { jsPDF } from "jspdf";

const GCP_BLUE = "#4285F4";
const GCP_BLUE_700 = "#1A73E8";
const GCP_BLUE_900 = "#174EA6";
const GCP_RED = "#EA4335";
const GCP_GREEN = "#34A853";
const GCP_YELLOW = "#FBBC04";
const GCP_DARK = "#202124";
const GCP_GRAY_700 = "#5F6368";
const GCP_GRAY_300 = "#DADCE0";

export async function generatePdf(presentation: GeneratedPresentation): Promise<Blob> {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: [297, 167], // 16:9 aspect ratio at A4-ish scale
  });

  const pageWidth = 297;
  const pageHeight = 167;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  function addNewPage() {
    doc.addPage([297, 167], "landscape");
  }

  function drawColorBar() {
    const barHeight = 2;
    const segWidth = pageWidth / 4;
    doc.setFillColor(GCP_BLUE);
    doc.rect(0, 0, segWidth, barHeight, "F");
    doc.setFillColor(GCP_RED);
    doc.rect(segWidth, 0, segWidth, barHeight, "F");
    doc.setFillColor(GCP_YELLOW);
    doc.rect(segWidth * 2, 0, segWidth, barHeight, "F");
    doc.setFillColor(GCP_GREEN);
    doc.rect(segWidth * 3, 0, segWidth, barHeight, "F");
  }

  function drawSlideNumber(num: number, total: number) {
    doc.setFontSize(8);
    doc.setTextColor(GCP_GRAY_700);
    doc.text(`${num} / ${total}`, pageWidth - margin, pageHeight - 8, {
      align: "right",
    });
  }

  function drawFooter() {
    doc.setFontSize(7);
    doc.setTextColor(GCP_GRAY_300);
    doc.text("Google Cloud — Confidential", margin, pageHeight - 8);
  }

  // Iterate slides
  presentation.slides.forEach((slide, index) => {
    if (index > 0) addNewPage();

    const slideNum = index + 1;
    const total = presentation.slides.length;

    if (slide.type === "cover") {
      // Cover slide with blue background
      doc.setFillColor(GCP_BLUE_900);
      doc.rect(0, 0, pageWidth, pageHeight, "F");

      // Google Cloud text
      doc.setFontSize(14);
      doc.setTextColor("#FFFFFF");
      doc.text("Google Cloud", margin, 30);

      // Title
      doc.setFontSize(28);
      doc.setTextColor("#FFFFFF");
      const titleLines = doc.splitTextToSize(slide.title, contentWidth);
      doc.text(titleLines, margin, 60);

      // Subtitle
      if (slide.subtitle) {
        doc.setFontSize(14);
        doc.setTextColor("#FFFFFF");
        doc.text(slide.subtitle, margin, 60 + titleLines.length * 12 + 8);
      }

      // Headline
      if (slide.content.headline) {
        doc.setFontSize(16);
        doc.setTextColor(GCP_YELLOW);
        doc.text(
          slide.content.headline,
          margin,
          60 + titleLines.length * 12 + (slide.subtitle ? 24 : 8)
        );
      }

      // Stats
      if (slide.content.stats) {
        const startY = 120;
        const statWidth = contentWidth / slide.content.stats.length;
        slide.content.stats.forEach((stat, i) => {
          const x = margin + statWidth * i + statWidth / 2;
          doc.setFontSize(22);
          doc.setTextColor("#FFFFFF");
          doc.text(stat.value, x, startY, { align: "center" });
          doc.setFontSize(9);
          doc.setTextColor("#FFFFFF");
          doc.text(stat.label, x, startY + 8, { align: "center" });
        });
      }

      doc.setFontSize(8);
      doc.setTextColor("#FFFFFF");
      doc.text(`${slideNum} / ${total}`, pageWidth - margin, pageHeight - 8, {
        align: "right",
      });
    } else if (slide.type === "closing") {
      // Closing slide with dark background
      doc.setFillColor(GCP_DARK);
      doc.rect(0, 0, pageWidth, pageHeight, "F");

      doc.setFontSize(24);
      doc.setTextColor("#FFFFFF");
      doc.text(slide.title, pageWidth / 2, 45, { align: "center" });

      if (slide.content.headline) {
        doc.setFontSize(14);
        doc.setTextColor("#FFFFFF");
        const hlLines = doc.splitTextToSize(slide.content.headline, contentWidth - 40);
        doc.text(hlLines, pageWidth / 2, 60, { align: "center" });
      }

      if (slide.content.body) {
        doc.setFontSize(11);
        doc.setTextColor("#FFFFFF");
        const bodyLines = doc.splitTextToSize(slide.content.body, contentWidth - 40);
        doc.text(bodyLines, pageWidth / 2, 80, { align: "center" });
      }

      if (slide.content.cta) {
        doc.setFillColor(GCP_BLUE_700);
        const ctaWidth = Math.min(doc.getTextWidth(slide.content.cta) + 20, contentWidth);
        doc.roundedRect(
          (pageWidth - ctaWidth) / 2,
          100,
          ctaWidth,
          14,
          3,
          3,
          "F"
        );
        doc.setFontSize(11);
        doc.setTextColor("#FFFFFF");
        doc.text(slide.content.cta, pageWidth / 2, 109, { align: "center" });
      }

      doc.setFontSize(8);
      doc.setTextColor("#FFFFFF");
      doc.text(`${slideNum} / ${total}`, pageWidth - margin, pageHeight - 8, {
        align: "right",
      });
    } else if (slide.type === "case-study" && slide.content.caseStudy) {
      drawColorBar();
      const cs = slide.content.caseStudy;

      // Title
      doc.setFontSize(20);
      doc.setTextColor(GCP_DARK);
      doc.text(slide.title, margin, 20);

      // Three-column layout
      const colWidth = (contentWidth - 10) / 3;
      const colY = 32;

      // Challenge
      doc.setFillColor("#FEE2E2");
      doc.roundedRect(margin, colY, colWidth, 90, 3, 3, "F");
      doc.setFontSize(12);
      doc.setTextColor(GCP_RED);
      doc.text("Challenge", margin + 8, colY + 12);
      doc.setFontSize(9);
      doc.setTextColor(GCP_GRAY_700);
      const challengeLines = doc.splitTextToSize(cs.challenge, colWidth - 16);
      doc.text(challengeLines, margin + 8, colY + 22);

      // Solution
      const col2X = margin + colWidth + 5;
      doc.setFillColor("#E8F0FE");
      doc.roundedRect(col2X, colY, colWidth, 90, 3, 3, "F");
      doc.setFontSize(12);
      doc.setTextColor(GCP_BLUE_700);
      doc.text("Solution", col2X + 8, colY + 12);
      doc.setFontSize(9);
      doc.setTextColor(GCP_GRAY_700);
      const solutionLines = doc.splitTextToSize(cs.solution, colWidth - 16);
      doc.text(solutionLines, col2X + 8, colY + 22);

      // Results
      const col3X = margin + (colWidth + 5) * 2;
      doc.setFillColor("#D1FAE5");
      doc.roundedRect(col3X, colY, colWidth, 90, 3, 3, "F");
      doc.setFontSize(12);
      doc.setTextColor(GCP_GREEN);
      doc.text("Results", col3X + 8, colY + 12);
      doc.setFontSize(9);
      doc.setTextColor(GCP_GRAY_700);
      let resultY = colY + 22;
      cs.results.forEach((result) => {
        const rLines = doc.splitTextToSize(`• ${result}`, colWidth - 16);
        doc.text(rLines, col3X + 8, resultY);
        resultY += rLines.length * 5 + 3;
      });

      // Products used
      doc.setFontSize(8);
      doc.setTextColor(GCP_GRAY_700);
      doc.text(
        `Products: ${cs.productsUsed.join(", ")}`,
        margin,
        colY + 100
      );

      drawSlideNumber(slideNum, total);
      drawFooter();
    } else {
      // Standard slides (narrative, deep-dive, architecture)
      drawColorBar();

      // Title
      doc.setFontSize(20);
      doc.setTextColor(GCP_DARK);
      const titleLines = doc.splitTextToSize(slide.title, contentWidth);
      doc.text(titleLines, margin, 18);
      let yPos = 18 + titleLines.length * 8;

      // Headline
      if (slide.content.headline) {
        doc.setFontSize(12);
        doc.setTextColor(GCP_BLUE_700);
        const hlLines = doc.splitTextToSize(slide.content.headline, contentWidth);
        doc.text(hlLines, margin, yPos + 4);
        yPos += hlLines.length * 6 + 4;
      }

      // Body
      if (slide.content.body) {
        doc.setFontSize(10);
        doc.setTextColor(GCP_GRAY_700);
        const bodyLines = doc.splitTextToSize(slide.content.body, contentWidth);
        doc.text(bodyLines, margin, yPos + 4);
        yPos += bodyLines.length * 5 + 6;
      }

      // Bullets
      if (slide.content.bullets) {
        doc.setFontSize(9);
        doc.setTextColor(GCP_GRAY_700);
        slide.content.bullets.forEach((bullet) => {
          if (yPos > pageHeight - 25) return;
          const bLines = doc.splitTextToSize(`•  ${bullet}`, contentWidth - 8);
          doc.text(bLines, margin + 4, yPos + 2);
          yPos += bLines.length * 4.5 + 3;
        });
      }

      // Capabilities (compact)
      if (slide.content.capabilities) {
        const capPerRow = 2;
        const capWidth = (contentWidth - 8) / capPerRow;
        slide.content.capabilities.forEach((cap, i) => {
          if (yPos > pageHeight - 30) return;
          const col = i % capPerRow;
          const x = margin + col * (capWidth + 8);
          if (col === 0 && i > 0) yPos += 22;

          doc.setFontSize(10);
          doc.setTextColor(GCP_DARK);
          doc.text(cap.name, x, yPos + 4);
          doc.setFontSize(8);
          doc.setTextColor(GCP_GRAY_700);
          const descLines = doc.splitTextToSize(cap.description, capWidth - 4);
          doc.text(descLines.slice(0, 3), x, yPos + 10);
        });
      }

      // Stats sidebar (right side)
      if (slide.content.stats && slide.content.stats.length > 0) {
        const statsX = pageWidth - margin - 45;
        let statsY = 32;
        slide.content.stats.forEach((stat) => {
          doc.setFillColor("#E8F0FE");
          doc.roundedRect(statsX, statsY, 45, 20, 2, 2, "F");
          doc.setFontSize(14);
          doc.setTextColor(GCP_BLUE_900);
          doc.text(stat.value, statsX + 22.5, statsY + 10, { align: "center" });
          doc.setFontSize(7);
          doc.setTextColor(GCP_GRAY_700);
          doc.text(stat.label, statsX + 22.5, statsY + 16, { align: "center" });
          statsY += 26;
        });
      }

      drawSlideNumber(slideNum, total);
      drawFooter();
    }
  });

  return doc.output("blob");
}
