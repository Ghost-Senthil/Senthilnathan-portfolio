import {jsPDF} from 'jspdf';
import {CONTACT_INFO, HERO_PROFILE} from '../data/portfolioData';

const MAROON: [number, number, number] = [83, 25, 43];
const INK: [number, number, number] = [43, 39, 40];
const MUTED: [number, number, number] = [91, 84, 86];

async function loadCircularPortrait(): Promise<string | undefined> {
  try {
    const portrait = new Image();
    portrait.src = HERO_PROFILE.avatarUrl;
    await new Promise<void>((resolve, reject) => {
      portrait.onload = () => resolve();
      portrait.onerror = () => reject(new Error('Profile photo could not be loaded'));
    });

    const side = Math.min(portrait.naturalWidth, portrait.naturalHeight);
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 480;
    const context = canvas.getContext('2d');
    if (!context) return undefined;

    context.beginPath();
    context.arc(240, 240, 240, 0, Math.PI * 2);
    context.clip();
    const sx = (portrait.naturalWidth - side) / 2;
    const sy = Math.max(0, (portrait.naturalHeight - side) * 0.12);
    context.drawImage(portrait, sx, sy, side, side, 0, 0, 480, 480);
    return canvas.toDataURL('image/jpeg', 0.9);
  } catch {
    return undefined;
  }
}

function sectionHeading(
  pdf: jsPDF,
  title: string,
  x: number,
  y: number,
  width: number,
): number {
  pdf.setTextColor(...MAROON);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.text(title.toUpperCase(), x, y);
  pdf.setDrawColor(...MAROON);
  pdf.setLineWidth(0.45);
  pdf.line(x, y + 2, x + width, y + 2);
  return y + 7;
}

function bodyText(
  pdf: jsPDF,
  text: string,
  x: number,
  y: number,
  width: number,
  fontSize = 8,
): number {
  pdf.setTextColor(...INK);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(fontSize);
  const lines = pdf.splitTextToSize(text, width) as string[];
  pdf.text(lines, x, y, {lineHeightFactor: 1.22});
  return y + lines.length * fontSize * 0.3528 * 1.22;
}

function itemText(
  pdf: jsPDF,
  title: string,
  detail: string,
  x: number,
  y: number,
  width: number,
  fontSize = 8,
): number {
  pdf.setTextColor(...INK);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(fontSize);
  const titleLines = pdf.splitTextToSize(title, width) as string[];
  pdf.text(titleLines, x, y, {lineHeightFactor: 1.2});
  y += titleLines.length * fontSize * 0.3528 * 1.2;
  y = bodyText(pdf, detail, x, y, width, fontSize - 0.35);
  return y + 2.3;
}

function socialLinkText(
  pdf: jsPDF,
  label: string,
  handle: string,
  url: string,
  x: number,
  y: number,
  width: number,
): number {
  const text = `${label}: ${handle}`;
  pdf.setTextColor(...INK);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.25);
  pdf.text(text, x, y);
  pdf.link(x, y - 2.4, Math.min(width, pdf.getTextWidth(text) + 1), 3.4, {url});
  return y + 7.1 * 0.3528 * 1.22 + 1.8;
}

export async function buildResumePdf(displayName: string): Promise<jsPDF> {
  const pdf = new jsPDF({orientation: 'portrait', unit: 'mm', format: 'a4'});
  const pageWidth = 210;
  const pageHeight = 297;
  const headerHeight = 59;
  const leftX = 13;
  const leftWidth = 62;
  const rightX = 88;
  const rightWidth = 109;

  pdf.setFillColor(250, 247, 247);
  pdf.rect(0, headerHeight, 78, pageHeight - headerHeight, 'F');
  pdf.setFillColor(...MAROON);
  pdf.rect(0, 0, pageWidth, headerHeight, 'F');

  const portrait = await loadCircularPortrait();
  if (portrait) {
    pdf.addImage(portrait, 'JPEG', 13, 12, 35, 35);
    pdf.setDrawColor(255, 255, 255);
    pdf.setLineWidth(0.9);
    pdf.circle(30.5, 29.5, 17.8, 'S');
  } else {
    pdf.setFillColor(255, 255, 255);
    pdf.circle(30.5, 29.5, 17.5, 'F');
    pdf.setTextColor(...MAROON);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(17);
    pdf.text('SS', 30.5, 31, {align: 'center'});
  }

  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(25);
  pdf.text(displayName.replace(/\./g, '').toUpperCase(), 57, 28);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11);
  pdf.text('Aspiring AI & Machine Learning Developer', 57, 38);
  pdf.setTextColor(242, 218, 222);
  pdf.setFontSize(8);
  pdf.text('ARTIFICIAL INTELLIGENCE  |  MACHINE LEARNING', 57, 46);

  pdf.setDrawColor(224, 212, 214);
  pdf.setLineWidth(0.35);
  pdf.line(81.5, 67, 81.5, 285);

  let leftY = sectionHeading(pdf, 'My Contact', leftX, 70, leftWidth);
  const contactLines = [
    `Email: ${CONTACT_INFO.email}`,
    `Phone: ${CONTACT_INFO.phone}`,
    'Location: Tamil Nadu, India',
    'Portfolio: Current website',
  ];
  contactLines.forEach((line) => {
    leftY = bodyText(pdf, line, leftX, leftY, leftWidth, 7.25) + 1.8;
  });
  const profileHandles: Record<string, string> = {
    GitHub: 'Ghost-Senthil',
    LinkedIn: 'senthil-nathan-82b238326',
    Instagram: '___sweety_boy_',
  };
  HERO_PROFILE.socials.forEach((social) => {
    leftY = socialLinkText(
      pdf,
      social.name,
      profileHandles[social.name] ?? social.name,
      social.href,
      leftX,
      leftY,
      leftWidth,
    );
  });

  leftY += 3;
  leftY = sectionHeading(pdf, 'Skills & Technology', leftX, leftY, leftWidth);
  [
    'Python',
    'AI & Machine Learning (Learning)',
    'Google AI Studio',
    'Anti Gravity IDE',
    'ChatGPT',
    'Basic Computer Knowledge',
  ].forEach((skill) => {
    pdf.setFillColor(...MAROON);
    pdf.circle(leftX + 1, leftY - 0.8, 0.65, 'F');
    leftY = bodyText(pdf, skill, leftX + 4, leftY, leftWidth - 4, 7.5) + 2.2;
  });

  leftY += 3;
  leftY = sectionHeading(pdf, 'Education Background', leftX, leftY, leftWidth);
  const education = [
    ['Popes College', 'B.Sc. Information Technology · III Year'],
    ['TDTA KGM HR SEC SCHOOL', 'Higher Secondary (+1 & +2) · PCMB'],
    ['TDTA KGM HR SEC SCHOOL', 'Classes 9 to 10'],
    ['HINDU MIDDLE SCHOOL', 'Classes 1 to 8'],
  ];
  education.forEach(([school, qualification]) => {
    leftY = itemText(pdf, school, qualification, leftX, leftY, leftWidth, 7.4);
  });

  let rightY = sectionHeading(pdf, 'About Me', rightX, 70, rightWidth);
  rightY = bodyText(
    pdf,
    'I am an aspiring Artificial Intelligence and Machine Learning enthusiast, currently developing my skills in AI and ML technologies. I am pursuing my learning journey through practical projects and a one-month AIML internship at Digisailor. I am passionate about learning new technologies and building innovative AI-based applications.',
    rightX,
    rightY,
    rightWidth,
    8.1,
  ) + 5;

  rightY = sectionHeading(pdf, 'Professional Experience', rightX, rightY, rightWidth);
  rightY = itemText(
    pdf,
    'AIML Intern · Digisailor',
    'Duration: 1 Month. Participating in internship learning and gaining practical exposure to Artificial Intelligence and Machine Learning concepts.',
    rightX,
    rightY,
    rightWidth,
    8.2,
  ) + 2;

  rightY = sectionHeading(pdf, 'Projects', rightX, rightY, rightWidth);
  itemText(
    pdf,
    'Personal Portfolio Website',
    'Developer portfolio presenting personal profile, skills, education, internship experience, and selected work. Built with React, TypeScript, and Tailwind CSS.',
    rightX,
    rightY,
    rightWidth,
    8.2,
  );

  pdf.setTextColor(...MUTED);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7);
  pdf.text('S. SENTHILNATHAN  •  CURRICULUM VITAE', 105, 289, {align: 'center'});
  return pdf;
}

export async function triggerCvDownload(displayName: string): Promise<void> {
  const pdf = await buildResumePdf(displayName);
  pdf.save('S_Senthilnathan_Resume.pdf');
}
