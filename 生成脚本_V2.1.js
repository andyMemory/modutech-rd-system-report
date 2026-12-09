const path = require('node:path');
const os = require('node:os');

const skillDir = path.join(os.homedir(), '.agents', 'skills', 'pptx');
const PptxGenJS = require(path.join(skillDir, 'node_modules', 'pptxgenjs'));
const { applyTheme } = require(path.join(skillDir, 'scripts', 'apply_theme.js'));

const deck = new PptxGenJS();
deck.layout = 'LAYOUT_WIDE';
deck.author = '模量科技';
deck.company = '模量科技';
deck.title = '研发项目管理体系建设';
deck.subject = '研发与交付项目工作方式';
deck.lang = 'zh-CN';

const W = 13.333333;
const M = 0.72;
const R = W - M;
const BW = R - M;
const HEAD = 'Source Han Serif SC Heavy';
const BODY = 'Microsoft YaHei';
const palette = {
  dk1: '191919', lt1: 'FFFFFF', dk2: '484845', lt2: 'F7F7F4',
  accent1: 'B23A2C', accent2: '0E5B52', accent3: '8A8A85', accent4: 'D8D6CF',
  accent5: 'F8EDE9', accent6: 'E8F1EF', hlink: '0E5B52', folHlink: 'B23A2C',
};
const theme = {
  name: '模量科技', headFontFace: HEAD, bodyFontFace: BODY, colors: palette,
};
deck.theme = theme;

const scheme = deck.SchemeColor;
const INK = scheme.text1;
const WHITE = scheme.background1;
const GRAY = scheme.text2;
const PAPER = scheme.background2;
const RED = scheme.accent1;
const GREEN = scheme.accent2;
const MUTED = scheme.accent3;
const HAIR = scheme.accent4;
const BLUSH = scheme.accent5;
const MINT = scheme.accent6;
const SHAPE = deck.ShapeType;

const sections = [
  '对企业和管理层有什么用', '研发和交付项目怎么运转', '各模块怎么用', '团队怎么用',
];
const sectionStartPages = [2, 6, 10, 16];
const sources = {
  outline: '《PPT大纲 · 研发项目管理体系建设》2026-12-10',
  report: '《研发项目管理体系建设 · 报告内容稿 v2》2026-12-10',
  facts: '《飞书研发项目管理改造总结》2026-12-09',
  homepage: '《飞书项目首版主页与看板执行记录》2026-12-10',
};

const footer = '模量科技 · 研发项目管理体系建设';
const footerObjects = [
  { line: { x: M, y: 7.035, w: BW, h: 0, line: { color: HAIR, width: 0.65 } } },
  { text: { text: footer, options: {
    x: M, y: 7.12, w: 8, h: 0.21, fontFace: BODY, color: GRAY, fontSize: 8.5, margin: 0,
  } } },
];
deck.defineSlideMaster({
  title: 'Cover', background: { color: palette.lt1 }, objects: footerObjects,
});
deck.defineSlideMaster({
  title: 'Content', background: { color: palette.lt1 },
  objects: [
    ...footerObjects,
    { placeholder: { options: {
      name: 'heading', type: 'title', x: M, y: 0.8, w: BW, h: 0.61,
      fontFace: HEAD, fontSize: 32, color: INK, margin: 0, align: 'left', valign: 'mid',
    }, text: '' } },
  ],
});

function label(slide, value, x, y, w, h, options = {}) {
  const { size = 11, color = INK, bold = false, align = 'left', valign = 'mid',
    fontFace = BODY, name = value.replaceAll('\n', '／').slice(0, 60) } = options;
  slide.addText(value, {
    x, y, w, h, fontFace, fontSize: size, bold, color, align, valign,
    lang: 'zh-CN', margin: 0, isTextBox: true, objectName: name,
  });
}

function panel(slide, x, y, w, h, fill, stroke = fill, name = '分区') {
  slide.addShape(SHAPE.rect, {
    x, y, w, h, fill: { color: fill }, line: { color: stroke, width: stroke === fill ? 0 : 0.8 },
    objectName: name,
  });
}

function line(slide, x1, y1, x2, y2, options = {}) {
  const { color = HAIR, width = 0.7, arrow = false, dash = 'solid' } = options;
  slide.addShape(SHAPE.line, {
    x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1),
    flipH: x2 < x1, flipV: y2 < y1,
    line: { color, width, dashType: dash, ...(arrow ? { endArrowType: 'triangle' } : {}) },
  });
}

function route(slide, points, options = {}) {
  for (let i = 1; i < points.length; i++) {
    line(slide, ...points[i - 1], ...points[i], {
      color: options.color ?? GREEN, width: options.width ?? 1.15,
      dash: options.dash, arrow: i === points.length - 1 && options.arrow !== false,
    });
  }
}

function node(slide, value, x, y, w, h, options = {}) {
  const { fill = MINT, stroke = fill, color = GREEN, size = 11, bold = true } = options;
  panel(slide, x, y, w, h, fill, stroke, `步骤 · ${value.replaceAll('\n', '／')}`);
  label(slide, value, x + 0.06, y, w - 0.12, h, { color, size, bold, align: 'center' });
}

function diamond(slide, value, x, y, w, h) {
  slide.addShape(SHAPE.diamond, {
    x, y, w, h, fill: { color: BLUSH }, line: { color: RED, width: 0.9 },
    objectName: '决策 · ' + value.replaceAll('\n', '／'),
  });
  label(slide, value, x + w * 0.2, y + 0.14, w * 0.6, h - 0.28,
    { size: 10.5, color: RED, bold: true, align: 'center' });
}

function notes(slide, body, refs) {
  slide.addNotes(`${body}\n\n${refs.map(ref => sources[ref]).join('\n')}`);
}

function page(section, number, title, subtitle) {
  const slide = deck.addSlide({ masterName: 'Content', sectionTitle: sections[section] });
  slide.addText(title, { placeholder: 'heading', lang: 'zh-CN', align: 'left' });
  label(slide, sections[section], M, 0.47, BW, 0.23, { color: RED, bold: true, size: 10 });
  label(slide, subtitle, M, 1.51, BW, 0.26, { size: 11.5, color: GRAY });
  pageNumber(slide, number);
  return slide;
}

function pageNumber(slide, number) {
  label(slide, String(number).padStart(2, '0'), R - 0.55, 7.105, 0.55, 0.23,
    { align: 'right', bold: true, size: 9.5, name: '页码' });
}

function strip(slide, title, body, y = 6.18, color = GREEN) {
  const fill = color === RED ? BLUSH : MINT;
  panel(slide, M, y, BW, 0.48, fill, fill, title);
  label(slide, title, M + 0.18, y, 1.42, 0.48, { color, bold: true, size: 10.5 });
  label(slide, body, M + 1.65, y, BW - 1.84, 0.48, { size: 10.5 });
}

// 01 · 封面
deck.addSection({ title: sections[0] });
{
  const slide = deck.addSlide({ masterName: 'Cover', sectionTitle: sections[0] });
  label(slide, '模量科技内部汇报', M, 1.26, 6.5, 0.24, { color: RED, bold: true });
  label(slide, '研发项目管理\n体系建设', M - 0.025, 1.72, 7.8, 2.34,
    { fontFace: HEAD, size: 55, name: '封面标题' });
  label(slide, '这份材料讲四件事：管理层看什么、研发和交付怎么走、\n每个模块怎么用、团队每天做什么', M, 4.32, 7.5, 0.65,
    { size: 13, color: GRAY });
  label(slide, '2026 年 12 月    V2.1', M, 5.78, 5.8, 0.25, { size: 10, color: GRAY });
  const x = 8.78;
  const y = 2.03;
  line(slide, x, y - 0.12, x, y + 2.81, { color: HAIR });
  label(slide, '页码', R - 0.45, y - 0.31, 0.45, 0.21, { color: GRAY, size: 9, align: 'right' });
  sections.forEach((section, i) => {
    const top = y + i * 0.67;
    label(slide, String(i + 1).padStart(2, '0'), x + 0.31, top, 0.39, 0.31,
      { color: i === 0 ? RED : GREEN, bold: true, size: 11 });
    label(slide, section, x + 0.91, top, R - x - 1.48, 0.31, { size: 13, bold: true });
    label(slide, String(sectionStartPages[i]).padStart(2, '0'), R - 0.45, top, 0.45, 0.31,
      { color: GRAY, size: 10, align: 'right' });
    if (i < sections.length - 1) line(slide, x + 0.31, top + 0.48, R, top + 0.48);
  });
  pageNumber(slide, 1);
  notes(slide, '面向管理层和项目团队，按汇报的四个主题展开。', ['outline', 'report']);
}

function managementRows(slide, headers, rows, rowH, accentLast = false) {
  const top = 2.06;
  const headH = 0.49;
  const widths = [2.47, 4.31, BW - 6.78];
  const position = [M, M + widths[0], M + widths[0] + widths[1]];
  panel(slide, M, top, BW, headH, PAPER, PAPER, '表头');
  headers.forEach((header, i) => label(slide, header, position[i] + 0.15, top, widths[i] - 0.30, headH,
    { bold: true, color: accentLast && i === 2 ? RED : GREEN, size: 11 }));
  rows.forEach((row, index) => {
    const y = top + headH + index * rowH;
    line(slide, M, y, R, y);
    row.forEach((value, i) => label(slide, value, position[i] + 0.15, y, widths[i] - 0.30, rowH,
      { size: i === 0 ? 12 : 11, bold: i === 0, color: accentLast && i === 2 ? RED : i === 0 ? INK : GRAY }));
  });
  line(slide, M, top + headH + rows.length * rowH, R, top + headH + rows.length * rowH);
}

// 02 · 管理层过去遇到的问题
{
  const slide = page(0, 2, '过去这四个问题要靠开会和翻资料',
    '信息散在周报、年初计划、会议和邮件里，管理层往往要问几个人才能作出调整。');
  managementRows(slide, ['管理问题', '现在怎么答', '代价'], [
    ['钱和人投在哪', '问项目经理，再翻各项目周报。', '统计口径对不上，难以比较各项目的投入。'],
    ['今年要出什么', '看年初的 PPT，找当时定下的目标。', '目标和迭代对不上，难以判断功能何时能交付。'],
    ['哪里卡住了', '等周会逐个追问进展。', '发现延期时，已经没有多少调整空间。'],
    ['做完得到了什么', '到邮件和聊天记录里找成果。', '下次遇到同类工作，找不到记录就得重做。'],
  ], 0.87, true);
  notes(slide, '这里是体系建设要解决的四个管理问题。', ['outline', 'report']);
}

// 03 · 六个管理问题的查询字段
{
  const slide = page(0, 3, '六个问题各自查什么',
    '管理层按产品线查看目标、项目数和所处阶段，再追到延期节点及需要介入的问题。');
  managementRows(slide, ['管理问题', '直接查这些字段', '怎么用'], [
    ['人力投向', '项目角色、执行人、计划人天', '按优先级调配人力。'],
    ['并行项目', '项目总览里的在研数、类型、阶段', '据此决定要不要收掉一部分项目。'],
    ['产品线目标', '项目目标、Epic、优先级', '核对人力是否投到了关键能力上。'],
    ['何时交出什么', 'Epic 目标日期、迭代窗口、里程碑', '核对重大功能和预计交付时间。'],
    ['哪个节点延期', '节点计划、实际日期、计划偏离', '提前协调交付资源和排期。'],
    ['何时需要介入', '严重程度、持续时间、责任人、对策', '需要管理层协调的重大或久拖事项及时提级。'],
  ], 0.61);
  notes(slide, '从项目目标、角色和计划查投入与承诺。交付异常可以追到节点，需提级的事项可以查到责任人和对策。', ['report', 'facts', 'homepage']);
}

// 04 · 四个判断与经营看板线框
{
  const slide = page(0, 4, '看完能判断什么',
    '把产品线目标、迭代承诺、延期和风险放在一起看，管理层就能判断该调整什么。');
  const decisions = [
    ['产品线走到哪一步', '把产品线目标和 Epic 对上，再看本轮承诺和实际进度。'],
    ['下一阶段有什么要求', '对照 Epic 验收标准和本轮结转项，确认下一阶段要交什么。'],
    ['当前什么问题急需改善', '按严重程度和持续时间排查，找出需要优先处理的事项。'],
    ['人力是否足够或有余量', '比较承诺人天、实际投入和可用人天，看是否需要调配人力。'],
  ];
  decisions.forEach(([title, evidence], i) => {
    const y = 2.05 + i * 0.99;
    label(slide, title, M, y + 0.08, 5.65, 0.30, { bold: true, size: 13, color: GREEN });
    label(slide, evidence, M, y + 0.47, 5.65, 0.32, { size: 11, color: GRAY });
    if (i < decisions.length - 1) line(slide, M, y + 0.88, 6.55, y + 0.88);
  });

  const bx = 6.86;
  const by = 1.98;
  const bw = R - bx;
  panel(slide, bx, by, bw, 3.93, WHITE, HAIR, '项目总览看板线框');
  panel(slide, bx, by, bw, 0.50, PAPER, PAPER, '项目总览页头');
  label(slide, '项目总览', bx + 0.18, by + 0.10, 2.4, 0.28, { bold: true, size: 12 });
  label(slide, '经营视图示意', R - 1.61, by + 0.11, 1.43, 0.26,
    { color: RED, align: 'right', bold: true, size: 10 });

  const kpis = [['在研项目', '12 项'], ['交付节点延期', '2 个'], ['重大未结事项', '3 项']];
  kpis.forEach(([name, value], i) => {
    const x = bx + 0.18 + i * 1.74;
    panel(slide, x, 2.64, 1.59, 0.72, i === 0 ? MINT : BLUSH, undefined, name);
    label(slide, name, x + 0.12, 2.69, 1.38, 0.23, { color: GRAY, size: 9.5 });
    label(slide, value, x + 0.12, 2.94, 1.36, 0.32,
      { color: i === 0 ? GREEN : RED, bold: true, size: 16 });
  });

  label(slide, '产品线在研项目', bx + 0.19, 3.52, 3.1, 0.24, { bold: true, size: 10.5 });
  [['产品线 A', 5], ['产品线 B', 4], ['产品线 C', 3]].forEach(([name, n], i) => {
    const y = 3.86 + i * 0.30;
    label(slide, name, bx + 0.19, y - 0.07, 1.2, 0.23, { size: 9.5, color: GRAY });
    panel(slide, bx + 1.36, y, 3.15, 0.115, PAPER);
    panel(slide, bx + 1.36, y, 3.15 * n / 6, 0.115, GREEN, GREEN, name + '项目数');
    label(slide, String(n), bx + 4.66, y - 0.07, 0.52, 0.23, { size: 9.5, align: 'right' });
  });

  label(slide, '当前阶段分布', bx + 0.19, 4.83, 3.1, 0.23, { bold: true, size: 10.5 });
  const stages = [['计划与设计', 3, HAIR, INK], ['实施', 6, GREEN, GREEN], ['验证与验收', 3, BLUSH, RED]];
  let sx = bx + 0.19;
  stages.forEach(([name, n, fill, color]) => {
    const sw = (bw - 0.38) * n / 12;
    panel(slide, sx, 5.18, sw, 0.20, fill, fill, name);
    label(slide, `${name} ${n}`, sx, 5.45, sw, 0.23, { size: 8.5, color, align: 'center' });
    sx += sw;
  });

  notes(slide, '右侧为经营视图线框，项目数、延期数和阶段分布均为示意。空间主页提供项目与产品线总览入口。正式汇总要明确项目范围、人天和节点排期口径。', ['report', 'facts', 'homepage']);
}

// 05 · 原生折线图与四项判断口径
{
  const slide = page(0, 5, '人天缺口决定是否调整范围和排期',
    '承诺超过容量时协调资源或调整承诺，容量有余量时再安排优先级更高的工作。');
  const x = M;
  const y = 1.99;
  const w = 6.55;
  panel(slide, x, y, w, 4.02, WHITE, HAIR, '承诺与容量');
  label(slide, '承诺人天与可用人天', x + 0.20, y + 0.14, 3.75, 0.28, { bold: true, size: 13 });
  label(slide, '示意', x + w - 0.79, y + 0.15, 0.57, 0.25,
    { color: RED, size: 10.5, bold: true, align: 'right' });
  const labels = ['1', '2', '3', '4', '5', '6'];
  slide.addChart(deck.ChartType.line, [
    { name: '承诺人天', labels, values: [86, 108, 121, 112, 89, 93] },
    { name: '可用人天', labels, values: [98, 99, 100, 102, 100, 100] },
  ], {
    x: x + 0.18, y: y + 0.74, w: w - 0.39, h: 2.58,
    chartColors: [palette.accent1, palette.accent2],
    showLegend: false, showTitle: false, showValue: false,
    showCatName: false, showBorder: false, showMarker: true,
    lineSize: 2.35, lineDataSymbol: 'circle', lineDataSymbolSize: 5,
    catAxisLabelFontFace: BODY, catAxisLabelFontSize: 9, catAxisLabelColor: palette.dk2,
    valAxisLabelFontFace: BODY, valAxisLabelFontSize: 9, valAxisLabelColor: palette.dk2,
    valAxisMinVal: 70, valAxisMaxVal: 130, valAxisMajorUnit: 15,
    valAxisLineColor: palette.accent4, catAxisLineColor: palette.accent4,
    valGridLine: { color: palette.accent4, size: 0.65 }, catGridLine: { style: 'none' },
    showCatAxisTitle: false, showValAxisTitle: false,
    objectName: '原生折线图 · 承诺人天与可用人天',
  });
  label(slide, '人天', x + 0.22, y + 0.52, 0.59, 0.21, { color: GRAY, size: 9 });
  label(slide, '周次', x + w - 0.55, y + 3.18, 0.35, 0.20, { color: GRAY, size: 9, align: 'right' });
  [[RED, '承诺人天'], [GREEN, '可用人天']].forEach(([color, name], i) => {
    const lx = x + 3.86 + i * 1.29;
    line(slide, lx, y + 0.60, lx + 0.23, y + 0.60, { color, width: 2.25 });
    label(slide, name, lx + 0.30, y + 0.485, 0.82, 0.22, { size: 9.4 });
  });
  line(slide, x + 0.19, y + 3.43, x + w - 0.20, y + 3.43);
  label(slide, '第 2–4 周超载', x + 0.23, y + 3.56, 2.45, 0.23, { color: RED, bold: true });
  label(slide, '第 1、5、6 周有余量', x + 3.56, y + 3.56, 2.79, 0.23, { color: GREEN, bold: true });

  const mx = 7.64;
  const metrics = [
    ['人天容量使用率', '承诺人天 ÷ 可用人天', '判断人力是否足够'],
    ['迭代承诺兑现率', '当轮验收的承诺需求 ÷ 当轮承诺需求', '判断承诺能否兑现'],
    ['重大风险与问题未解决时长', '从登记算到关闭或统计日', '识别需要介入的久拖事项'],
    ['验收证据齐备率', '有结论和附件的事项 ÷ 需验证事项', '判断成果能否验收'],
  ];
  metrics.forEach(([name, formula, intent], i) => {
    const my = 2.01 + i * 0.98;
    label(slide, name, mx, my, R - mx, 0.31, { size: 13, bold: true, color: i === 0 ? GREEN : INK });
    label(slide, formula, mx, my + 0.34, R - mx, 0.22, { size: 10.5 });
    label(slide, intent, mx, my + 0.60, R - mx, 0.21, { size: 10, color: GRAY });
    if (i < metrics.length - 1) line(slide, mx, my + 0.89, R, my + 0.89);
  });
  strip(slide, '每周刷新', '可用人天按角色扣除请假和公共事务。承诺人天取本轮需求与行动的计划人天合计。');
  notes(slide, '图表为示意数据。用正式项目建立各项指标的基线。验收证据的附件包括测试报告或对应的成果材料。', ['report', 'facts']);
}

function stageChain(slide, stages, top, highlight) {
  const gap = 0.31;
  const sw = (BW - gap * (stages.length - 1)) / stages.length;
  stages.forEach(([name, owner, work, evidence], i) => {
    const x = M + i * (sw + gap);
    const active = i === highlight;
    node(slide, name, x, top, sw, 0.58, {
      fill: active ? GREEN : MINT, color: active ? WHITE : GREEN, size: 14,
    });
    if (i < stages.length - 1) {
      route(slide, [[x + sw + 0.04, top + 0.29], [x + sw + gap - 0.045, top + 0.29]]);
    }
    label(slide, owner, x + 0.04, top + 0.76, sw - 0.08, 0.26, { size: 11, bold: true });
    label(slide, work, x + 0.04, top + 1.07, sw - 0.08, 0.47, { size: 10.5, color: GRAY });
    line(slide, x + 0.04, top + 1.68, x + sw - 0.04, top + 1.68);
    label(slide, evidence, x + 0.04, top + 1.80, sw - 0.08, 0.53,
      { size: 10.5, bold: true, color: GREEN });
  });
}

// 06 · 研发链路
deck.addSection({ title: sections[1] });
{
  const slide = page(1, 6, '研发按迭代承诺推进，按标准验收',
    '项目经理定目标和优先级，产品负责人拆出产品能力和需求，团队按轮次执行和复盘。');
  const stages = [
    ['项目', '项目经理', '明确产品线、研发目标\n和项目优先级', '项目目标、角色、优先级'],
    ['Epic', '产品负责人', '定义一项产品能力\n及其验收标准', '能力清单、目标日期、验收标准'],
    ['需求', '产品负责人', '评审需求边界和验收标准\n与工程师估算工作量', '评审结论、预计人天'],
    ['迭代', '产品负责人、工程师', '确认承诺范围、负责人和窗口\n执行中更新进展与阻塞', '本轮需求清单、进展与阻塞'],
    ['验收', '产品负责人、质量', '核查成果和测试报告\n确认本轮验收及结转范围', '验收结论、测试证据、结转项'],
  ];
  stageChain(slide, stages, 2.05, 3);

  line(slide, M, 4.74, R, 4.74);
  label(slide, '迭代复盘', M, 4.98, 1.45, 0.26, { color: GREEN, bold: true, size: 12 });
  const reviews = [
    ['开工', '确认本轮承诺'], ['每周', '更新进展、范围变更与阻塞'],
    ['结束', '核对成果和验收证据'], ['下一轮', '列出结转事项和原因'],
  ];
  reviews.forEach(([when, action], i) => {
    const x = M + 1.65 + i * 2.57;
    label(slide, when, x, 4.98, 2.4, 0.26, { color: RED, bold: true });
    label(slide, action, x, 5.31, 2.42, 0.52, { size: 11 });
  });
  strip(slide, '遇到异常', '工程师更新阻塞和进展，产品负责人处理需求范围，重大风险或问题归入项目跟踪。');
  notes(slide, '横向是工作推进顺序。需求先入池评审，再排入迭代承诺。项目确立目标后，Epic 定义可验收能力，迭代结束将结果与当轮承诺逐项核对。', ['report', 'facts']);
}

// 07 · 交付链路与首件决策
{
  const slide = page(1, 7, '交付按五阶段推进，首件在批量出货前确认',
    '项目经理在需求阶段确认交付范围和客户交期，制作完成后按约定的交付方式出货。');
  const stages = [
    ['需求', '项目经理', '确认交付范围、方式\n和客户要求交期', '交付目标、方式、交期'],
    ['立项设计', '产品负责人、工程师', '完成方案设计与评审\n锁定设计版本', '技术要求、设计版本、评审结论'],
    ['制作', '项目经理、采购、工程师', '项目经理拆任务和排期\n采购与工程师执行', '任务计划、样件'],
    ['交付', '项目经理', '组织首件确认或一次交付\n跟踪出货与客户确认', '出货记录、客户确认'],
    ['验收', '项目经理', '收回签收或验收材料\n确认项目结项', '客户验收结论、结项材料'],
  ];
  stageChain(slide, stages, 2.00, 2);

  label(slide, '首件确认分支', M, 4.56, 3.2, 0.29, { size: 13, bold: true, color: GREEN });
  label(slide, '制作完成后按客户要求选择交付方式。', M, 4.92, 3.48, 0.44,
    { size: 11, color: GRAY });
  route(slide, [[6.667, 4.33], [6.667, 4.52]], { color: GREEN });
  diamond(slide, '客户要求\n首件确认？', 5.48, 4.52, 2.374, 1.02);
  route(slide, [[7.854, 5.03], [8.46, 5.03]]);
  label(slide, '是', 7.96, 4.74, 0.38, 0.24, { color: GREEN, bold: true, align: 'center' });
  node(slide, '送首件样品', 8.46, 4.79, 1.65, 0.48);
  route(slide, [[10.11, 5.03], [10.46, 5.03]]);
  node(slide, '客户确认首件', 10.46, 4.79, 1.78, 0.48);
  route(slide, [[11.35, 5.27], [11.35, 5.72]]);
  route(slide, [[6.667, 5.54], [6.667, 5.96], [10.46, 5.96]]);
  label(slide, '否，按一次交付执行', 7.02, 5.63, 2.21, 0.25, { color: GREEN, bold: true, size: 10.5 });
  node(slide, '按订单安排出货', 10.46, 5.72, 1.78, 0.48, { fill: GREEN, color: WHITE });
  notes(slide, '一次交付按订单交齐。需要首件确认时，先送样，客户确认后再批量出货。验收材料由项目经理收回并用于结项。', ['report', 'facts']);
}

// 08 · 制作任务拆解与派发
{
  const slide = page(1, 8, '制作任务按四个模块分工和派发',
    '项目经理确认 Excel 排期后，将任务落到制作阶段的子任务或节点，并把原排期存入项目附件。');
  const left = M;
  const mainW = 8.19;
  const sideX = 9.24;
  const sideW = R - sideX;
  label(slide, '每个模块指定一名主导成员', left, 2.02, mainW, 0.26, { size: 13, bold: true });
  const modules = [
    ['采购', '采购成员', '下单、到料记录'],
    ['调试', '工程师', '装配、调试和标定记录'],
    ['测试', '测试或质量成员', '测试报告和结论'],
    ['交付', '项目经理', '首件、出货和签收材料'],
  ];
  const cw = 1.91;
  const pitch = (mainW - cw) / 3;
  const middle = left + mainW / 2;
  modules.forEach(([name, owner, result], i) => {
    const x = left + pitch * i;
    panel(slide, x, 2.45, cw, 0.96, PAPER, HAIR, `制作模块 · ${name}`);
    label(slide, name, x + 0.12, 2.51, cw - 0.24, 0.24, { size: 12, bold: true, color: GREEN });
    label(slide, owner, x + 0.12, 2.79, cw - 0.24, 0.21, { size: 10.5, bold: true });
    label(slide, result, x + 0.12, 3.04, cw - 0.24, 0.21, { size: 9.5, color: GRAY });
    line(slide, x + cw / 2, 3.41, x + cw / 2, 3.61, { color: GREEN, width: 0.8 });
  });
  const leftCenter = left + cw / 2;
  const rightCenter = left + pitch * 3 + cw / 2;
  line(slide, leftCenter, 3.61, rightCenter, 3.61, { color: GREEN, width: 0.8 });
  line(slide, middle, 3.61, middle, 3.80, { color: GREEN, width: 0.9 });
  label(slide, '按任务类型分派', left, 3.89, mainW, 0.33,
    { size: 12, bold: true, color: GREEN, align: 'center' });

  const modes = [
    ['跨模块或涉及多人', '先沟通确认处理办法', BLUSH, RED],
    ['已排期的常规任务', '按计划和负责人分派', MINT, GREEN],
    ['很小的临时事项', '口头安排', PAPER, GRAY],
  ];
  const modeW = (mainW - 0.42) / 3;
  modes.forEach(([condition, action, fill, color], i) => {
    const x = left + i * (modeW + 0.21);
    panel(slide, x, 4.41, modeW, 0.90, fill, fill, condition);
    label(slide, condition, x + 0.14, 4.52, modeW - 0.28, 0.25, { size: 10.5, color });
    label(slide, action, x + 0.14, 4.89, modeW - 0.28, 0.26, { size: 11, color, bold: true });
  });
  line(slide, left, 5.53, left + mainW, 5.53, { color: HAIR });
  route(slide, [[middle, 5.53], [middle, 6.06]]);
  label(slide, '需要建单的事项', middle + 0.13, 5.63, 2.12, 0.24, { size: 10, color: GRAY });
  node(slide, '在飞书项目派发，执行人接单并更新进展', left, 6.06, mainW, 0.46,
    { fill: GREEN, color: WHITE, size: 10.5 });

  panel(slide, sideX, 2.02, sideW, 4.50, MINT, MINT, '探索性任务');
  label(slide, '探索性任务必须建单', sideX + 0.22, 2.26, sideW - 0.44, 0.33,
    { size: 14, bold: true, color: GREEN });
  label(slide, '时漂算法研发、标定方法研发\n和测试架调试',
    sideX + 0.22, 2.73, sideW - 0.44, 0.55, { size: 11 });
  line(slide, sideX + 0.22, 3.50, R - 0.22, 3.50, { color: HAIR });
  const uses = [
    ['过程共享', '记录尝试、进展和下一步'],
    ['后续项目复用', '留下方法、条件和测试结果'],
    ['绩效与奖金', '用任务结果作为绩效和奖金依据'],
  ];
  uses.forEach(([name, detail], i) => {
    const y = 3.74 + i * 0.78;
    label(slide, name, sideX + 0.22, y, sideW - 0.44, 0.24, { size: 11, bold: true });
    label(slide, detail, sideX + 0.22, y + 0.29, sideW - 0.44, 0.24, { size: 10.5, color: GRAY });
  });
  notes(slide, '制作阶段统一按采购、调试、测试和交付分组。各块负责人对进度和结果负责。沟通有结论后再把跨模块事项写成可执行的任务。属于探索性工作的事项直接建单。', ['report']);
}

// 09 · 测试与问题泳道
{
  const slide = page(1, 9, '测试发现的问题由产品负责人审核',
    '测试任务必须先提交，完成时交测试结论和报告。任何成员都可提交问题，产品负责人单独审核并分派。');
  const roles = ['产品负责人', '质量', '测试', '工程师', '项目经理'];
  const phases = ['提交问题', '审核与分派', '整改', '测试验证', '关闭'];
  const rows = [
    [['提交问题', 1], ['审核并指定整改人', 1], ['跟踪处理', 0], ['确认测试结论', 0], ['确认关闭', 1]],
    [['提交质量问题', 1], ['提供质量数据', 0], ['跟踪质量风险', 0], ['参与验证', 0], ['归档质量记录', 0]],
    [['提交测试问题', 1], ['提供复现信息', 0], null, ['复测并出具报告', 1], ['归档测试记录', 0]],
    [['补充现象与证据', 0], null, ['实施整改并记录', 1], ['配合复现', 0], null],
    [null, ['协调所需资源', 0], ['协调处理阻塞', 0], null, null],
  ];
  const y = 2.12;
  const roleW = 1.39;
  const col = (BW - roleW) / phases.length;
  const rowH = 0.62;
  const headH = 0.48;
  const cardW = col - 0.46;
  const cardH = 0.37;
  const bodyTop = y + headH;
  const xCol = i => M + roleW + i * col;
  const rowY = i => bodyTop + i * rowH;
  const cx = i => xCol(i) + 0.23;
  const cy = i => rowY(i) + rowH / 2;
  const end = bodyTop + roles.length * rowH;
  panel(slide, M, y, BW, headH, PAPER, PAPER, '泳道步骤区');
  label(slide, '角色', M + 0.16, y, roleW - 0.25, headH, { color: GRAY, bold: true });

  phases.forEach((phase, i) => {
    const x = xCol(i);
    label(slide, phase, x + 0.07, y, col - 0.14, headH, { color: GREEN, bold: true, align: 'center', size: 11.5 });
    line(slide, x, y, x, end, { color: HAIR, width: 0.54 });
    if (i > 0) route(slide, [[x - 0.16, y + 0.24], [x + 0.15, y + 0.24]], { width: 0.8 });
  });
  roles.forEach((role, i) => {
    const top = rowY(i);
    panel(slide, M, top, roleW, rowH, PAPER, PAPER, `泳道 · ${role}`);
    line(slide, M, top, R, top);
    label(slide, role, M + 0.16, top, roleW - 0.23, rowH, { size: 11, bold: true });
  });
  line(slide, M, end, R, end);

  // 连接线放在列间留缝，避免覆盖参与者的动作。
  const submitJoin = xCol(1) - 0.035;
  for (const r of [1, 2]) {
    route(slide, [[cx(0) + cardW, cy(r)], [submitJoin, cy(r)], [submitJoin, cy(0)]],
      { color: GREEN, arrow: false, width: 0.95 });
  }
  route(slide, [[cx(0) + cardW, cy(0)], [cx(1), cy(0)]], { width: 0.95 });
  for (const [fromCol, fromRow, toRow] of [[1, 0, 3], [2, 3, 2], [3, 2, 0]]) {
    const boundary = xCol(fromCol + 1);
    route(slide, [
      [cx(fromCol) + cardW, cy(fromRow)], [boundary, cy(fromRow)],
      [boundary, cy(toRow)], [cx(fromCol + 1), cy(toRow)],
    ], { width: 1.12 });
  }

  rows.forEach((steps, r) => steps.forEach((step, c) => {
    if (!step) return;
    const [name, lead] = step;
    node(slide, name, cx(c), cy(r) - cardH / 2, cardW, cardH, {
      fill: lead ? GREEN : MINT, color: lead ? WHITE : GREEN, size: 10, bold: Boolean(lead),
    });
  }));

  node(slide, '主责动作', R - 2.19, 5.85, 1.01, 0.30, { fill: GREEN, color: WHITE, size: 9 });
  node(slide, '参与动作', R - 1.01, 5.85, 1.01, 0.30, { size: 9, bold: false });
  strip(slide, '测试结果', '验证通过后关闭问题。验证未通过则回到整改，完成后重新测试。', 6.28, RED);
  notes(slide, '行动类型选测试后提交任务。发现问题时主要由产品负责人、质量或测试登记。质量、测试提供判断所需的数据，审核和分派由产品负责人单独负责。整改完成后进入测试验证。', ['report', 'facts']);
}

function modulePair(sectionPage, title, subtitle, modules, advice, note, refs = ['report', 'facts']) {
  const slide = page(2, sectionPage, title, subtitle);
  const w = (BW - 0.58) / 2;
  line(slide, M + w + 0.29, 2.08, M + w + 0.29, 5.90);
  modules.forEach((module, i) => {
    const x = M + i * (w + 0.58);
    const color = i === 0 ? GREEN : RED;
    const tint = i === 0 ? MINT : BLUSH;
    label(slide, module.name, x, 2.05, w, 0.36, { size: 19, bold: true, color });
    label(slide, module.function, x, 2.52, w, 0.26, { size: 12, bold: true });
    label(slide, module.when, x, 2.94, w, 0.30, { size: 11, color: GRAY });

    line(slide, x, 3.43, x + w, 3.43);
    label(slide, '流转', x, 3.56, w, 0.23, { color, bold: true, size: 10 });
    const gap = 0.20;
    const stepW = (w - gap * (module.flow.length - 1)) / module.flow.length;
    module.flow.forEach((step, index) => {
      const sx = x + index * (stepW + gap);
      node(slide, step, sx, 3.88, stepW, 0.48, { fill: tint, color, size: 10 });
      if (index < module.flow.length - 1) {
        route(slide, [[sx + stepW + 0.023, 4.12], [sx + stepW + gap - 0.025, 4.12]], { color, width: 0.85 });
      }
    });

    line(slide, x, 4.65, x + w, 4.65);
    const right = x + w / 2 + 0.21;
    label(slide, '输入', x, 4.84, w / 2 - 0.27, 0.25, { color, bold: true, size: 10 });
    label(slide, '输出', right, 4.84, w / 2 - 0.21, 0.25, { color, bold: true, size: 10 });
    label(slide, module.input, x, 5.17, w / 2 - 0.24, 0.66, { size: 11 });
    route(slide, [[x + w / 2 - 0.15, 5.50], [x + w / 2 + 0.09, 5.50]], { color, width: 0.95 });
    label(slide, module.output, right, 5.17, w / 2 - 0.21, 0.66, { size: 11 });
  });
  if (advice) strip(slide, advice[0], advice[1]);
  notes(slide, note, refs);
}

// 10–15 · 模块使用卡
deck.addSection({ title: sections[2] });
modulePair(10, '项目目标拆成可验收的研发能力',
  '项目承载目标、角色和计划，研发 Epic 把一项产品能力写到可以验收的粒度。', [
    {
      name: '项目', function: '管理项目目标、角色分工和阶段计划。',
      when: '立项时创建，执行中每周更新进展。',
      flow: ['建立项目', '明确目标与计划', '按类型推进', '验收与结项'],
      input: '研发或交付目标、产品线\n客户信息、计划日期',
      output: '项目台账、阶段进度\n项目进展和验收材料',
    },
    {
      name: '研发 Epic', function: '定义一项可以验收的产品或技术能力。',
      when: '产品目标明确后，按能力拆解时使用。',
      flow: ['提出能力', '评审', '拆解需求', '确认验收'],
      input: '项目目标、目标日期\nEpic 验收标准',
      output: '能力清单、关联需求\n验收结论',
    },
  ], ['推进方式', '研发项目按迭代推进，交付项目按订单节点和五个阶段推进。'],
  '项目确定目标、归属、角色和日期，Epic 用于承接可验收的能力。项目经理定项目优先级，由产品负责人拆解 Epic 并写清验收标准。');

modulePair(11, '评审通过的需求进入迭代承诺',
  '产品负责人在评审时写清需求范围、验收标准和预计工作量，再确定本轮可承诺的范围。', [
    {
      name: '需求', function: '明确一项具体要交付的功能或改动。',
      when: '由 Epic 拆出功能，或收到可执行的研发需求时使用。',
      flow: ['入需求池', '评审边界', '进入就绪', '纳入迭代'],
      input: '需求描述、验收标准\n预计工作量',
      output: '评审结论、负责人\n可排期的需求',
    },
    {
      name: '迭代', function: '记录本轮承诺，并逐项核对交付结果。',
      when: '开迭代时确定范围，结束时核对约定成果。',
      flow: ['确认承诺', '执行并更新', '对照验收', '确认结转'],
      input: '就绪需求、计划人天\n迭代窗口',
      output: '本轮承诺、验收结果\n结转项及原因',
    },
  ], ['复盘入口', '在项目的「研发进展」查看当前迭代需求，结束后对照承诺、验收和结转项。'],
  '需求先评审后纳入迭代。执行中发生变更时，记录原因与影响。迭代结束时，区分已验收、未完成、变更和结转。');

modulePair(12, '行动交成果，测试另交结论和报告',
  '凡是需要指定执行人、完成期限和交付结果的工作，都可用行动分派。测试作为一种行动类型提交。', [
    {
      name: '行动', function: '把具体工作交给明确的执行人和审核人。',
      when: '工作需要跨人协作，或需要按时交付成果时使用。',
      flow: ['提交', '审核', '执行', '确认成果', '完成'],
      input: '任务说明、审核人和执行人\n交付要求、完成期限',
      output: '交付成果、附件\n执行进展',
    },
    {
      name: '测试行动', function: '测试也用行动提交，完成前必须交结论和报告。',
      when: '安排可靠性、型式、标定或其他验证工作时提交。',
      flow: ['提交测试', '审核分派', '执行测试', '交结论和报告'],
      input: '测试类别、被测版本\n负责测试的人员',
      output: '测试结论、测试报告\n发现的问题另行登记',
    },
  ], ['完成条件', '测试行动完成前要提交结论和报告。发现问题后，按第 9 页的分工登记、整改和复测。'],
  '常规行动按约定提供成果。测试行动在新建时选择测试类别、被测版本，完成时提交测试结论和报告。测试执行中发现的问题按问题流程走。');

modulePair(13, '风险要有对策，进展要能按历史追查',
  '可能发生的情况登记为风险，已经发生的情况登记为问题。处理过程中，把变化写到对应项目或行动下。', [
    {
      name: '风险与问题', function: '记录影响、责任人、处理对策和验证结论。',
      when: '出现重大风险、测试问题或持续阻塞时登记。',
      flow: ['登记', '审核', '处理', '验证', '关闭'],
      input: '现象、影响、涉及模组\n责任人、严重程度',
      output: '根因、临时与长期对策\n处理结论和验证记录',
    },
    {
      name: '进展', function: '记录每次变化和阻塞，按对象回看历史。',
      when: '项目每周更新，行动按日更新，状态变化时及时补记。',
      flow: ['打开所属对象', '登记进展', '查看历史'],
      input: '所属项目或行动\n标题、正文、日期',
      output: '按时间排列的进展记录\n最新一条记录',
    },
  ], ['从哪里查', '在对应项目或行动的进展历史中查看最新一条记录。'],
  '风险是可能出现的情况，问题是已经发生的异常。记录严重程度、影响和责任人，便于识别需要管理层协调的事项。');

{
  const slide = page(2, 14, '客户需求先评估，再决定转到哪里',
    '客户提出的事项先登记评估，再决定进入项目还是研发需求。');
  label(slide, '用途', M, 2.14, 1.34, 0.27, { color: GREEN, bold: true });
  label(slide, '在立项前记录客户希望解决的问题。', M + 1.50, 2.14, BW - 1.50, 0.27, { size: 11 });
  label(slide, '什么时候用', M, 2.57, 1.34, 0.27, { color: GREEN, bold: true });
  label(slide, '客户已提出诉求，团队尚未确认项目或需求归属时使用。',
    M + 1.50, 2.57, BW - 1.50, 0.27, { size: 11 });
  line(slide, M, 3.14, R, 3.14);
  label(slide, '流转', M, 3.34, BW, 0.28, { color: GREEN, bold: true });
  const steps = ['登记客户诉求', '评估范围', '转项目或需求'];
  const gap = 0.45;
  const stepW = (BW - 2 * gap) / 3;
  steps.forEach((step, i) => {
    const x = M + i * (stepW + gap);
    const final = i === steps.length - 1;
    node(slide, step, x, 3.79, stepW, 0.60,
      { fill: final ? GREEN : MINT, color: final ? WHITE : GREEN, size: 12 });
    if (!final) route(slide, [[x + stepW + 0.07, 4.09], [x + stepW + gap - 0.07, 4.09]]);
  });
  line(slide, M, 4.74, R, 4.74);
  label(slide, '输入', M, 4.99, 4.95, 0.27, { color: GREEN, bold: true });
  label(slide, '客户名称、产品线\n需求描述', M, 5.36, 4.95, 0.60);
  route(slide, [[M + BW / 2 - 0.23, 5.67], [M + BW / 2 + 0.14, 5.67]]);
  label(slide, '输出', M + BW / 2 + 0.38, 4.99, 4.95, 0.27, { color: GREEN, bold: true });
  label(slide, '客户需求池\n评估和转出结论', M + BW / 2 + 0.38, 5.36, 4.95, 0.60);
  notes(slide, '客户需求用于立项前收集和评估。', ['report', 'facts']);
}

{
  const slide = page(2, 15, '变更走OA审批，版本通过邮件发布',
    '飞书项目保留版本与变更入口。变更在 OA 审批，版本通过邮件发布并确认。');
  const w = (BW - 0.58) / 2;
  const right = M + w + 0.58;
  line(slide, M + w + 0.29, 2.34, M + w + 0.29, 5.42);
  label(slide, '飞书项目', M, 2.44, w, 0.34, { color: GREEN, bold: true, size: 15 });
  label(slide, '实际办理', right, 2.44, w, 0.34, { color: RED, bold: true, size: 15 });
  panel(slide, M, 3.02, w, 1.82, MINT, MINT, '飞书项目保留入口');
  label(slide, '版本与变更', M + 0.22, 3.49, w - 0.44, 0.33, { color: GREEN, bold: true, size: 14 });
  label(slide, '入口保留', M + 0.22, 3.96, w - 0.44, 0.30, { size: 11, color: GRAY });
  [['变更审批', 'OA'], ['版本发布与确认', '邮件']].forEach(([task, channel], i) => {
    const y = 3.02 + i * 0.99;
    panel(slide, right, y, w, 0.83, BLUSH, BLUSH, task);
    label(slide, task, right + 0.22, y, 2.86, 0.83, { color: RED, bold: true, size: 12 });
    label(slide, channel, right + w - 1.53, y, 1.27, 0.83, { size: 12, align: 'right' });
  });
  notes(slide, '版本与变更在飞书项目内作为预留入口，现行办理入口为 OA 和邮件。', ['report', 'facts']);
}

// 16 · 角色、动作与产出的日常交接
deck.addSection({ title: sections[3] });
{
  const slide = page(3, 16, '四个角色按分工交接计划、问题和成果',
    '团队从自己的待办和项目视图进入，把排期、需求、问题或执行结果交给下一位处理人。');
  const roleX = M;
  const roleW = 1.96;
  const actionX = 3.15;
  const actionW = 4.36;
  const outX = 8.05;
  const outW = R - outX;
  label(slide, '角色', roleX, 1.99, roleW, 0.25, { color: GREEN, bold: true });
  label(slide, '平时怎么做', actionX, 1.99, actionW, 0.25, { color: GREEN, bold: true });
  label(slide, '交给谁、交什么', outX, 1.99, outW, 0.25, { color: GREEN, bold: true });

  const lanes = [
    ['项目经理', '立项时、每周', '建项目、定优先级和排期\n每周核对里程碑、节点延期和交付节奏', '团队查看', '项目计划和最新优先级'],
    ['产品负责人', '每轮迭代前、收到问题时', '把控技术和需求范围，确认迭代承诺\n审核问题并指定整改人', '工程师接收', '本轮需求、验收标准和整改任务'],
    ['质量', '每天查看问题队列', '登记问题并维护质量风险\n核对严重程度、持续时间和整改状态', '产品负责人审核', '问题记录、影响和质量证据'],
    ['工程师', '每天更新', '查看「我的工作」，接行动和整改任务\n更新进展、阻塞或所负责的测试报告', '产品负责人、质量查看', '任务进展、成果附件或测试报告'],
  ];
  lanes.forEach(([role, when, action, receiver, output], i) => {
    const y = 2.36 + i * 1.03;
    const h = 0.83;
    const strong = i % 2 === 0 ? GREEN : RED;
    const tint = i % 2 === 0 ? MINT : BLUSH;
    panel(slide, roleX, y, roleW, h, strong, strong, `角色 · ${role}`);
    label(slide, role, roleX + 0.14, y + 0.09, roleW - 0.27, 0.29,
      { size: 13, bold: true, color: WHITE });
    label(slide, when, roleX + 0.14, y + 0.51, roleW - 0.27, 0.21, { size: 9, color: WHITE });
    route(slide, [[roleX + roleW + 0.07, y + h / 2], [actionX - 0.07, y + h / 2]], { color: strong });

    panel(slide, actionX, y, actionW, h, PAPER, PAPER, `日常动作 · ${role}`);
    label(slide, action, actionX + 0.17, y + 0.08, actionW - 0.34, h - 0.16, { size: 11 });
    route(slide, [[actionX + actionW + 0.07, y + h / 2], [outX - 0.07, y + h / 2]], { color: strong });

    panel(slide, outX, y, outW, h, tint, tint, `产出 · ${role}`);
    label(slide, receiver, outX + 0.17, y + 0.08, outW - 0.34, 0.25, { size: 10, bold: true, color: strong });
    label(slide, output, outX + 0.17, y + 0.39, outW - 0.34, 0.27, { size: 11 });
  });

  notes(slide, [
    '项目经理用项目计划跟进交付偏离。产品负责人从需求池和当前迭代看承诺，质量看风险与问题，工程师从「我的工作」进入任务。',
    '待确认',
    '经营汇总的正式项目范围、计划人天与交付节点日期口径，以及重大事项提级时限。',
    'Epic、需求和迭代完整规则的上线安排，两套需求模板的用途与存量。',
    '风险与问题执行人、测试人自动分派，复测不通过时的关单行为和风险进展历史。',
    '行动列表最新进展的自动回写，以及其他成员首次打开研发复盘时的默认分组。',
  ].join('\n'), ['report', 'facts', 'homepage']);
}

async function main() {
  const output = process.argv[2] || path.join(__dirname, '研发项目管理体系建设_V2.1.pptx');
  await deck.writeFile({ fileName: output });
  await applyTheme(output, theme);
  console.log(output);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
