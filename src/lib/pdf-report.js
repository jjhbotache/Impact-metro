import { jsPDF } from 'jspdf';

function hexToRgb(hex) {
  if (typeof hex !== 'string') {
    return [240, 239, 232];
  }

  const cleaned = hex.replace('#', '');
  const full = cleaned.length === 3
    ? cleaned.split('').map((char) => `${char}${char}`).join('')
    : cleaned;

  if (full.length !== 6) {
    return [240, 239, 232];
  }

  const number = Number.parseInt(full, 16);
  if (!Number.isFinite(number)) {
    return [240, 239, 232];
  }

  const red = (number >> 16) & 255;
  const green = (number >> 8) & 255;
  const blue = number & 255;

  return [red, green, blue];
}

export function exportDarkPdfReport({
  projectName,
  finalScore,
  scoreLabel,
  criteriaItems,
  weightsDisclaimer,
  tariff
}) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  doc.setFillColor(0, 0, 0);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  const safeName = projectName && projectName.trim() ? projectName.trim() : 'Proyecto sin nombre';
  const safeItems = Array.isArray(criteriaItems) ? criteriaItems : [];

  let cursorY = 44;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(240, 239, 232);
  doc.text('Reporte de utilidad comunitaria', 40, cursorY);

  cursorY += 20;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(122, 123, 116);
  doc.text('Software para la comunidad', 40, cursorY);

  cursorY += 28;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(200, 240, 96);
  doc.text(`Proyecto: ${safeName}`, 40, cursorY);

  cursorY += 26;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(240, 239, 232);
  doc.text(`Puntaje final: ${finalScore.toFixed(2)} / 10`, 40, cursorY);

  cursorY += 14;
  doc.setFont('helvetica', 'normal');
  
  doc.setFontSize(9);
  doc.setTextColor(122, 123, 116);
  doc.text(scoreLabel, 40, cursorY);

  cursorY += 24;
  // Include calculated tariff if provided
  if (typeof tariff !== 'undefined') {
    cursorY += 20;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(30);
    doc.setTextColor(109, 217, 190);
    const safeTariff = Number.isFinite(tariff) ? tariff.toFixed(2) : String(tariff);
    doc.text(`Tarifa calculada:  ${safeTariff} USD`, 40, cursorY);
    cursorY += 25;
  }

  safeItems.forEach((item, index) => {
    const safeScore = Number.isFinite(item.score) ? item.score : 0;
    const [r, g, b] = hexToRgb(item.color);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(r, g, b);
    doc.text(`${index + 1}. ${item.label}: ${safeScore.toFixed(2)} / 10`, 40, cursorY);

    cursorY += 10;

    const barWidth = 220;
    const barHeight = 6;
    const progressWidth = Math.max(0, Math.min(10, safeScore)) * (barWidth / 10);

    doc.setFillColor(46, 47, 43);
    doc.roundedRect(40, cursorY, barWidth, barHeight, 3, 3, 'F');
    doc.setFillColor(r, g, b);
    doc.roundedRect(40, cursorY, progressWidth, barHeight, 3, 3, 'F');

    cursorY += 18;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(160, 161, 154);

    const description = item.description && item.description.trim()
      ? item.description.trim()
      : 'Sin descripcion registrada.';

    const lines = doc.splitTextToSize(`Descripcion: ${description}`, pageWidth - 80);
    const limitedLines = lines.slice(0, 3);
    doc.text(limitedLines, 40, cursorY);

    cursorY += limitedLines.length * 11 + 8;
  });

  const disclaimerText = `Ponderados: ${weightsDisclaimer}`;
  const disclaimerLines = doc.splitTextToSize(disclaimerText, pageWidth - 80);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(106, 107, 102);

  const disclaimerStartY = pageHeight - 32 - (disclaimerLines.length - 1) * 8;
  doc.text(disclaimerLines, 40, disclaimerStartY);

  const normalizedFileName = safeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const datePart = new Date().toISOString().slice(0, 10);
  doc.save(`${normalizedFileName || 'proyecto'}-reporte-${datePart}.pdf`);
}
