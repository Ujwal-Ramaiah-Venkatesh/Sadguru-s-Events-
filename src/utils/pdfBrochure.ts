import { BRAND_INFO, BrochureItem } from '../data/eventsData';

function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLine(text: string, maxChars = 76): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length > maxChars) {
      if (current) lines.push(current);
      current = w;
    } else {
      current = current ? `${current} ${w}` : w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a valid, standards-compliant PDF 1.4 Blob client-side so
 * View & Download PDF work cleanly with zero unused static assets.
 */
export function buildBrochurePdfBlob(brochure: BrochureItem): Blob {
  const commands: string[] = [];

  // Deep Maroon header banner
  commands.push('0.141 0.039 0.071 rg');
  commands.push('0 715 612 77 re f');

  // Gold accent bar
  commands.push('0.784 0.608 0.329 rg');
  commands.push('0 711 612 4 re f');

  // Header text in ivory & gold
  commands.push('BT');
  commands.push('/F2 18 Tf 0.784 0.608 0.329 rg 48 756 Td');
  commands.push(`(${escapePdfText(BRAND_INFO.fullName.toUpperCase())}) Tj`);
  commands.push('/F1 10 Tf 0.98 0.96 0.94 rg 0 -18 Td');
  commands.push(`(${escapePdfText(`${BRAND_INFO.tagline} | ${BRAND_INFO.rating}`)}) Tj`);
  commands.push('ET');

  let y = 674;

  const drawText = (
    text: string,
    x: number,
    font: 'F1' | 'F2',
    size: number,
    rgb: [number, number, number],
    lineHeight: number
  ) => {
    commands.push('BT');
    commands.push(`/${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg ${x} ${y} Td`);
    commands.push(`(${escapePdfText(text)}) Tj`);
    commands.push('ET');
    y -= lineHeight;
  };

  drawText(brochure.category.toUpperCase(), 48, 'F2', 9, [0.651, 0.486, 0.227], 18);
  drawText(brochure.title, 48, 'F2', 20, [0.106, 0.078, 0.086], 24);
  drawText(brochure.subtitle, 48, 'F1', 11, [0.42, 0.357, 0.373], 22);

  // Subtle divider
  commands.push('0.88 0.84 0.78 rg');
  commands.push(`48 ${y + 6} 516 1 re f`);
  y -= 14;

  for (const line of wrapLine(brochure.summary, 80)) {
    drawText(line, 48, 'F1', 10.5, [0.18, 0.14, 0.15], 15);
  }
  y -= 10;

  drawText('KEY HIGHLIGHTS', 48, 'F2', 10, [0.353, 0.118, 0.18], 16);
  for (const hl of brochure.highlights) {
    for (const line of wrapLine(`- ${hl}`, 78)) {
      drawText(line, 56, 'F1', 10, [0.15, 0.12, 0.13], 14);
    }
  }
  y -= 10;

  for (const sec of brochure.sections) {
    if (y < 140) break;
    drawText(sec.heading.toUpperCase(), 48, 'F2', 10.5, [0.353, 0.118, 0.18], 16);
    for (const b of sec.bullets) {
      const wrapped = wrapLine(`* ${b}`, 76);
      for (const line of wrapped) {
        drawText(line, 56, 'F1', 10, [0.18, 0.14, 0.15], 14);
      }
      y -= 2;
    }
    y -= 10;
  }

  // Footer band
  commands.push('0.957 0.937 0.902 rg');
  commands.push('48 48 516 62 re f');
  commands.push('0.784 0.608 0.329 rg');
  commands.push('48 110 516 2 re f');

  y = 90;
  drawText(`Book a Consultation: ${BRAND_INFO.phoneDisplay} | ${BRAND_INFO.email}`, 60, 'F2', 9.5, [0.141, 0.039, 0.071], 14);
  drawText(`Address: ${BRAND_INFO.address}`, 60, 'F1', 8.5, [0.32, 0.26, 0.28], 13);
  drawText(`Instagram: ${BRAND_INFO.instagramHandle} | Hours: ${BRAND_INFO.hours}`, 60, 'F1', 8.5, [0.32, 0.26, 0.28], 12);

  const streamContent = commands.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadBrochurePdf(brochure: BrochureItem): void {
  const blob = buildBrochurePdfBlob(brochure);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Sadguru-Events-${brochure.id}.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
