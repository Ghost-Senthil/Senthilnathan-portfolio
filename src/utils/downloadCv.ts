import {
  ABOUT_DETAILS,
  CONTACT_INFO,
  EDUCATION_ITEMS,
  EXPERIENCE_ITEMS,
  HERO_PROFILE,
  SKILLS_LIST,
} from '../data/portfolioData';

export function triggerCvDownload(displayName: string): void {
  const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${displayName} — Curriculum Vitae</title>
  <style>
    body { font-family: Georgia, serif; max-width: 780px; margin: 40px auto; padding: 0 24px; color: #0f172a; line-height: 1.6; }
    h1 { margin-bottom: 4px; font-size: 32px; }
    h2 { border-bottom: 2px solid #80F04A; padding-bottom: 4px; margin-top: 28px; font-size: 20px; }
    .meta { color: #475569; font-family: system-ui, sans-serif; font-size: 14px; margin-bottom: 20px; }
    .item { margin-bottom: 16px; }
    .item-title { font-weight: bold; }
    .item-sub { color: #334155; font-family: system-ui, sans-serif; font-size: 14px; }
    p { font-family: system-ui, sans-serif; font-size: 14px; margin: 6px 0 0; }
  </style>
</head>
<body>
  <h1>${displayName}</h1>
  <div class="meta">${HERO_PROFILE.subtitle} · ${CONTACT_INFO.email} · ${CONTACT_INFO.phone} · ${CONTACT_INFO.country}</div>
  <p>${HERO_PROFILE.intro}</p>

  <h2>Experience</h2>
  ${EXPERIENCE_ITEMS.map(
    (exp) => `<div class="item">
      <div class="item-title">${exp.title} — ${exp.company}</div>
      <div class="item-sub">${exp.date}</div>
      <p>${exp.description}</p>
    </div>`,
  ).join('')}

  <h2>Education</h2>
  ${EDUCATION_ITEMS.map(
    (edu) => `<div class="item">
      <div class="item-title">${edu.degree} — ${edu.institution}</div>
      <div class="item-sub">${edu.date}</div>
      <p>${edu.description}</p>
    </div>`,
  ).join('')}

  <h2>Core Technical Skills</h2>
  <p>${SKILLS_LIST.map((s) => s.name).join(' · ')}</p>

  <h2>Profile Details</h2>
  ${ABOUT_DETAILS.map((d) => `<p><strong>${d.label}:</strong> ${d.value}</p>`).join('')}
</body>
</html>`;

  const blob = new Blob([htmlContent], {type: 'text/html;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${displayName.replace(/\s+/g, '_')}_CV.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
