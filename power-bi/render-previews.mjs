import { readFileSync, writeFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const healthcare = read('../healthcare-ops/summary.json');
const commerce = read('../ecommerce/summary.json');
const ink = '#172C3E';
const muted = '#475B6D';
const accent = '#007F86';
const slate = '#60768B';
const rule = '#D9E2E8';
const number = (value) => value.toLocaleString('en-US');
const escape = (value) => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const text = (x, y, value, size, { fill = ink, weight = 400, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}">${escape(value)}</text>`;
const line = (x1, y1, x2, y2) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${rule}"/>`;
const rect = (x, y, width, height, fill) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"/>`;

function render(folder, title, subtitle, cards, charts, note, source) {
  const cardWidth = 276;
  const body = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 645" width="1160" height="645" role="img" aria-labelledby="title description">',
    `<title id="title">${escape(title)}</title>`,
    `<desc id="description">${escape([subtitle, ...cards.map(([label, value]) => `${label}: ${value}`), note].join('. '))}</desc>`,
    '<g font-family="Segoe UI, Arial, sans-serif">',
    rect(0, 0, 1160, 645, '#F3F7F9'),
    rect(0, 0, 1160, 7, accent),
    text(36, 61, title, 31, { weight: 700 }),
    text(36, 91, subtitle, 16, { fill: muted }),
  ];
  for (const [index, [label, value, detail]] of cards.entries()) {
    const x = 36 + index * cardWidth;
    body.push(rect(x, 119, 260, 105, '#FFFFFF'),
      text(x + 16, 144, label, 15, { fill: muted, weight: 600 }),
      text(x + 16, 180, value, 29, { weight: 700 }),
      text(x + 16, 204, detail, 13, { fill: muted }));
  }
  body.push(rect(36, 244, 640, 276, '#FFFFFF'), rect(696, 244, 428, 276, '#FFFFFF'),
    ...charts, rect(36, 540, 1088, 54, '#E5F1F1'), rect(36, 540, 4, 54, accent),
    text(53, 573, note, 15, { weight: 600 }), text(36, 623, source, 13, { fill: muted }),
    '</g>', '</svg>');
  writeFileSync(new URL(`./${folder}/dashboard-preview.svg`, import.meta.url), body.join('\n') + '\n');
}

function comparison(heading, subtitle, rows, maximum, step) {
  const start = 173;
  const width = 317;
  const result = [text(55, 276, heading, 21, { weight: 700 }),
    text(55, 298, subtitle, 13, { fill: muted })];
  for (let tick = 0; tick <= maximum; tick += step) {
    const x = start + width * tick / maximum;
    result.push(line(x, 314, x, 461),
      text(x, 479, `${tick}%`, 12, { fill: muted, anchor: 'middle' }));
  }
  for (const [index, [label, rate, denominator, highlighted]] of rows.entries()) {
    const y = 320 + (index + 0.5) * (140 / rows.length) - 10;
    result.push(text(55, y + 15, label, 15, { weight: 600 }),
      rect(start, y, width * rate / maximum, 20, highlighted ? accent : slate),
      text(508, y + 15, denominator, 13, { fill: muted }),
      text(653, y + 15, `${rate.toFixed(maximum === 100 ? 1 : 2)}%`, 15, { weight: 700, anchor: 'end' }));
  }
  return result;
}

function columns(heading, subtitle, rows, maximum, color, suffix = '') {
  const width = 376 / rows.length;
  return [text(716, 276, heading, 19, { weight: 700 }),
    text(716, 298, subtitle, 13, { fill: muted }), line(718, 461, 1100, 461),
    ...rows.flatMap(([label, value], index) => {
      const x = 718 + (index + 0.5) * width;
      const height = 125 * value / maximum;
      return [rect(x - 12, 461 - height, 24, height, color),
        text(x, 453 - height, `${value}${suffix}`, 12, { anchor: 'middle' }),
        text(x, 479, label, 12, { fill: muted, anchor: 'middle' })];
    })];
}

const milestones = [['activation', 'First-week contact'], ['day30', 'Day 30 check-in'], ['day60', 'Day 60 activity']];
const missed = (group) => group.activation.eligible - group.activation.completed;
const { Direct, Employer } = healthcare.by_channel;
render('healthcare', 'First-week contact rates were lower for employer enrollments',
  'Member engagement scorecard | Synthetic data | September 30, 2026 snapshot',
  [['Enrolled members', number(healthcare.total_members), 'January through August 2026'],
    ...milestones.map(([key, label]) => {
      const metric = healthcare[key];
      return [label, `${metric.rate_pct.toFixed(1)}%`, `${metric.completed} of ${metric.eligible} eligible`];
    })],
  [...comparison('First-week contact by channel', 'Share of eligible members with a completed contact',
    ['Employer', 'Direct'].map((channel) => {
      const metric = healthcare.by_channel[channel].activation;
      return [channel, metric.rate_pct, `${metric.completed} / ${metric.eligible}`, channel === 'Employer'];
    }), 100, 25),
  ...columns('Monthly enrollments', 'Members enrolled by month in 2026',
    Object.entries(healthcare.monthly_enrollments).map(([month, count]) =>
      [new Date(`${month}-01T00:00:00Z`).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }), count]), 120, slate)],
  `Direct had ${missed(Direct)} missed contacts versus ${missed(Employer)} for Employer. Review Direct for workload and Employer for the lower rate.`,
  'Each milestone has its own eligibility window. Counts are from a fictional dataset.');

const visitors = commerce.visitor_types;
const traffic = commerce.traffic_standardization;
render('ecommerce', 'Returning visitors purchased at a lower rate',
  'Purchase behavior scorecard | UCI Online Shoppers Purchasing Intention dataset',
  [['Sessions', number(commerce.session_count), 'All visitor types'],
    ['Purchasing sessions', number(commerce.purchasing_session_count), 'Sessions with a purchase'],
    ['Overall purchase rate', `${commerce.overall_purchase_rate_pct.toFixed(2)}%`, 'Purchasing sessions / sessions'],
    ['Visitor gap (percentage points)', `${commerce.visitor_gap.new_minus_returning_points.toFixed(2)}`, 'New minus returning']],
  [...comparison('Purchase rate by visitor type', 'Raw rates and session counts',
    [['Returning', visitors.Returning_Visitor], ['New', visitors.New_Visitor], ['Other', visitors.Other]]
      .map(([label, group]) => [label, group.purchase_rate_pct, `n = ${number(group.sessions)}`, label === 'Returning']), 40, 10),
  ...columns('Purchase rate by product pages', 'Product pages viewed within a session',
    Object.entries(commerce.product_page_bands).map(([label, group]) => [label, group.purchase_rate_pct]), 40, slate, '%')],
  `Compare the return journey across ${traffic.eligible_traffic_type_count} traffic types. The adjusted gap is ${traffic.gap_points.toFixed(2)} percentage points across ${number(traffic.pooled_sessions)} sessions.`,
  'Each traffic type in the adjusted comparison had at least 30 sessions per group. Page depth alone cannot explain purchases.');
