const pptxgen = require("C:/Users/tianh/.agents/skills/pptx/node_modules/pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "模量科技";
pres.title = "研发项目管理体系建设";

// Editoral palette: paper, ink, one accent
const PAPER = "FFFFFF";
const INK = "191919";
const INK_2 = "454545";
const GRAY = "8A8A85";
const HAIR = "D8D6CF";
const ACC = "B23A2C";       // 朱红
const ACC_SOFT = "F4E6E2";
const TEAL = "0E5B52";
const TEAL_SOFT = "E4EFEC";
const WASH = "F6F5F1";

const FONT_T = "Source Han Serif SC Heavy";
const FONT_B = "Microsoft YaHei";
const W = 13.333, H = 7.5, M = 0.78;
const BODY = 1.9;

const rgb = h => [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)];
const rx = (r,g,b) => [r,g,b].map(v => Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("").toUpperCase();

function frame(s, kicker, title, pageNo, sub) {
  s.background = { color: PAPER };
  if (kicker) {
    s.addText(kicker, { x: M, y: 0.52, w: 7, h: 0.26, fontFace: FONT_B, fontSize: 9.5, bold: true, color: ACC, charSpacing: 2.4, margin: 0 });
  }
  s.addText(title, { x: M - 0.03, y: kicker ? 0.8 : 0.66, w: W - M*2 + 0.06, h: 0.76, fontFace: FONT_T, fontSize: 32, color: INK, margin: 0 });
  if (sub) {
    s.addText(sub, { x: M, y: 1.55, w: W - M*2, h: 0.34, fontFace: FONT_B, fontSize: 11.5, color: GRAY, margin: 0 });
  }
  s.addShape(pres.ShapeType.line, { x: M, y: 7.02, w: W - M*2, h: 0, line: { color: HAIR, width: 0.75 } });
  s.addText("模量科技 · 研发项目管理体系建设", { x: M, y: 7.12, w: 8, h: 0.24, fontFace: FONT_B, fontSize: 8.5, color: GRAY, margin: 0 });
  s.addText(String(pageNo), { x: W - M - 0.5, y: 7.08, w: 0.5, h: 0.3, fontFace: FONT_B, fontSize: 10, bold: true, color: INK, align: "right", margin: 0 });
}

function text(s, str, x, y, w, h, opt = {}) {
  s.addText(str, {
    x, y, w, h, fontFace: opt.serif ? FONT_T : FONT_B,
    fontSize: opt.size || 11, bold: !!opt.bold, color: opt.color || INK_2,
    align: opt.align || "left", valign: opt.valign || "top",
    margin: 0, lineSpacing: opt.lh || (opt.size ? opt.size * 1.45 : 16)
  });
}
function rule(s, x, y, w, color, h) {
  s.addShape(pres.ShapeType.line, { x, y, w, h: 0, line: { color: color || HAIR, width: h || 0.75 } });
}
function chip(s, t, x, y, w, h, fill, fontColor, size) {
  s.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: fill }, line: { color: fill, width: 0 } });
  s.addText(t, { x, y, w, h, fontFace: FONT_B, fontSize: size || 10, bold: true, color: fontColor || PAPER, align: "center", valign: "middle", margin: 0 });
}
function arrow(s, x1, y1, x2, y2, color, width) {
  const left = Math.min(x1, x2), top = Math.min(y1, y2);
  const w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
  const o = { x: left, y: top, w, h, line: { color: color || INK, width: width || 1.2, endArrowType: "triangle" } };
  if (x2 < x1) o.flipH = true;
  if (y2 < y1) o.flipV = true;
  s.addShape(pres.ShapeType.line, o);
}
function box(s, t, x, y, w, h, opt = {}) {
  s.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: opt.fill || PAPER }, line: { color: opt.line || INK, width: opt.lw || 1.1 } });
  s.addText(t, { x, y, w, h, fontFace: FONT_B, fontSize: opt.size || 10.5, bold: !!opt.bold, color: opt.color || INK, align: "center", valign: "middle", margin: 0, lineSpacing: (opt.size || 10.5) * 1.4 });
}

/* ---------------- 1 COVER ---------------- */
let s = pres.addSlide();
s.background = { color: PAPER };
s.addShape(pres.ShapeType.rect, { x: M, y: 0.9, w: 0.16, h: 0.6, fill: { color: ACC }, line: { color: ACC, width: 0 } });
s.addText("模量科技 · 2026", { x: M + 0.34, y: 0.95, w: 6, h: 0.4, fontFace: FONT_B, fontSize: 11, bold: true, color: GRAY, charSpacing: 2, margin: 0 });
s.addText("研发项目管理\n体系建设", { x: M - 0.05, y: 1.9, w: 9.6, h: 2.3, fontFace: FONT_T, fontSize: 62, color: INK, margin: 0, lineSpacing: 72 });
s.addText("看得见投入与承诺，接得住延期与风险。", { x: M, y: 4.35, w: 9, h: 0.42, fontFace: FONT_B, fontSize: 15, color: INK_2, margin: 0 });
s.addShape(pres.ShapeType.line, { x: M, y: 5.55, w: W - M*2, h: 0, line: { color: HAIR, width: 1 } });
s.addText("对内讲清三件事：钱和人投在哪、今年要出什么、哪里卡住了。", { x: M, y: 5.75, w: 8.6, h: 0.34, fontFace: FONT_B, fontSize: 11, color: GRAY, margin: 0 });
s.addText("V1.0 · 内部", { x: W - M - 2.2, y: 5.75, w: 2.2, h: 0.34, fontFace: FONT_B, fontSize: 10, color: GRAY, align: "right", margin: 0 });

/* ---------------- 2 WHY ---------------- */
s = pres.addSlide();
frame(s, "01 · 为什么要建", "管理层的问题，过去只能靠开会凑", 2, "问题是同样的四个，只是答案散在不同人手里。");
const why = [
  ["钱和人投在哪", "项目角色、任务执行人、人天都记在系统里，但过去没有一处能按产品线汇总。", "现在：项目角色 + 任务分配 + 计划人天，按产品线一拉。"],
  ["今年要出什么", "Epic 只在 PPT 里，目标时间没有和迭代、需求对上。", "现在：Epic 目标日期 → 迭代窗口 → 需求清单，一条线。"],
  ["哪里卡住了", "延期靠周会追，风险靠人记；发现时调整窗口已经过去。", "现在：节点延期、风险与问题的持续时间，随时可查。"],
  ["做完得到了什么", "验收材料散在邮件和群里，下次重来一遍。", "现在：测试报告与验收结论挂在对象上，可回看。"]
];
let wy = 1.95;
why.forEach(([q, now, fix], i) => {
  s.addText("0" + (i + 1), { x: M, y: wy, w: 0.5, h: 0.32, fontFace: FONT_B, fontSize: 11, bold: true, color: ACC, margin: 0 });
  s.addText(q, { x: M + 0.55, y: wy - 0.04, w: 2.6, h: 0.34, fontFace: FONT_B, fontSize: 13, bold: true, color: INK, margin: 0 });
  s.addText(now, { x: M + 3.2, y: wy - 0.04, w: 4.3, h: 0.62, fontFace: FONT_B, fontSize: 10, color: GRAY, margin: 0, lineSpacing: 14 });
  s.addText(fix, { x: M + 7.65, y: wy - 0.04, w: 4.1, h: 0.62, fontFace: FONT_B, fontSize: 10.5, color: INK_2, margin: 0, lineSpacing: 14 });
  if (i < 3) rule(s, M, wy + 0.78, W - M*2, HAIR, 0.6);
  wy += 1.06;
});

/* ---------------- 3 WHAT BOSS SEES ---------------- */
s = pres.addSlide();
frame(s, "01 · 能看到什么", "打开系统，六个问题各有位置", 3, "每个问题都对应一个具体的页面或视图，不是「再开会问问」。");
// left: six rows
const rows = [
  ["资源投向", "项目角色 / 任务执行人 / 计划人天，按产品线汇总"],
  ["并行项目", "在研项目数，按产品线、类型、阶段分布"],
  ["产品线目标", "项目目标 + 支撑的 Epic + 优先级"],
  ["何时交出什么", "Epic 目标日期 → 迭代窗口 → 需求清单"],
  ["节点延期", "阶段与节点的计划 / 实际 / 延期标记"],
  ["何时介入", "重大风险与问题的时长、责任人、对策"]
];
let ry = 1.95;
rows.forEach(([k, v], i) => {
  s.addText(k, { x: M, y: ry, w: 1.7, h: 0.3, fontFace: FONT_B, fontSize: 11, bold: true, color: INK, margin: 0 });
  s.addText(v, { x: M + 1.85, y: ry, w: 5.3, h: 0.3, fontFace: FONT_B, fontSize: 10, color: INK_2, margin: 0 });
  rule(s, M, ry + 0.42, 7.05, HAIR, 0.6);
  ry += 0.62;
});
// right: mini dashboard wireframe
const dx = 8.35, dy = 1.85, dw = 4.2;
s.addShape(pres.ShapeType.rect, { x: dx, y: dy, w: dw, h: 4.35, fill: { color: WASH }, line: { color: HAIR, width: 0.75 } });
s.addText("项目总览（示意）", { x: dx + 0.2, y: dy + 0.16, w: 3.6, h: 0.26, fontFace: FONT_B, fontSize: 8.5, bold: true, color: GRAY, margin: 0 });
const kpis = [["在研", "12"], ["延期", "3"], ["本月验收", "5"]];
kpis.forEach(([k, v], i) => {
  const x = dx + 0.2 + i * 1.27;
  s.addShape(pres.ShapeType.rect, { x, y: dy + 0.5, w: 1.15, h: 0.8, fill: { color: PAPER }, line: { color: HAIR, width: 0.75 } });
  s.addText(v, { x, y: dy + 0.56, w: 1.15, h: 0.38, fontFace: FONT_T, fontSize: 20, color: INK, align: "center", margin: 0 });
  s.addText(k, { x, y: dy + 0.98, w: 1.15, h: 0.22, fontFace: FONT_B, fontSize: 8, color: GRAY, align: "center", margin: 0 });
});
// bars by product line
s.addText("按产品线", { x: dx + 0.2, y: dy + 1.5, w: 2, h: 0.22, fontFace: FONT_B, fontSize: 8, color: GRAY, margin: 0 });
const bars = [["RS", 1.55], ["ES", 0.75], ["TS", 0.45], ["VT", 0.3]];
bars.forEach(([n, wB], i) => {
  const y = dy + 1.82 + i * 0.36;
  s.addText(n, { x: dx + 0.2, y, w: 0.4, h: 0.26, fontFace: FONT_B, fontSize: 8, color: INK_2, margin: 0 });
  s.addShape(pres.ShapeType.rect, { x: dx + 0.62, y: y + 0.04, w: wB, h: 0.18, fill: { color: i === 0 ? ACC : TEAL }, line: { color: i === 0 ? ACC : TEAL, width: 0 } });
});
// stage pipeline
s.addText("阶段分布", { x: dx + 0.2, y: dy + 3.34, w: 2, h: 0.22, fontFace: FONT_B, fontSize: 8, color: GRAY, margin: 0 });
const stg = ["需求", "立项", "制作", "交付", "验收"];
stg.forEach((t, i) => {
  s.addShape(pres.ShapeType.rect, { x: dx + 0.2 + i * 0.74, y: dy + 3.62, w: 0.66, h: 0.26, fill: { color: i === 2 ? TEAL : WASH }, line: { color: i === 2 ? TEAL : HAIR, width: 0.75 } });
  s.addText(t, { x: dx + 0.2 + i * 0.74, y: dy + 3.62, w: 0.66, h: 0.26, fontFace: FONT_B, fontSize: 7.5, color: i === 2 ? PAPER : GRAY, align: "center", valign: "middle", margin: 0 });
});

/* ---------------- 4 METRICS ---------------- */
s = pres.addSlide();
frame(s, "01 · 怎么判断", "四个数字，替代「我感觉还行」", 4, "指标用正式项目数据，先建基线，再看趋势。");
// chart: 承诺人天 vs 可用人天 (illustrative)
const labels = ["W36", "W37", "W38", "W39", "W40", "W41", "W42", "W43"];
const committed = [42, 46, 51, 55, 58, 54, 49, 45];
const capacity = [48, 48, 48, 48, 48, 48, 48, 48];
s.addChart(pres.ChartType.line, [
  { name: "承诺人天", labels, values: committed },
  { name: "可用人天", labels, values: capacity }
], {
  x: M, y: 1.95, w: 6.9, h: 4.1,
  chartColors: [ACC, TEAL],
  showTitle: true, title: "承诺人天 vs 可用人天（示意，用于看超载与闲置）", titleFontSize: 10, titleColor: INK_2,
  showLegend: true, legendPos: "b", legendFontSize: 9,
  catAxisLabelColor: GRAY, catAxisLabelFontSize: 8, catAxisLineShow: true, catAxisLineColor: HAIR,
  valAxisLabelColor: GRAY, valAxisLabelFontSize: 8,
  valGridLine: { color: "EDEBE5", size: 0.6 }, catGridLine: { style: "none" },
  lineSize: 2, lineSmooth: false,
  showValue: false,
  valAxisMaxVal: 70
});
const metrics = [
  ["迭代承诺兑现率", "当轮承诺的需求里，已验收的比例", "承诺守不守得住"],
  ["人天容量使用率", "承诺人天 ÷ 可用人天", "资源是闲置、刚好还是超载"],
  ["风险与问题时长", "从登记到关闭的天数", "什么问题必须提级"],
  ["验收证据齐备率", "需验证事项里有结论和附件的比例", "成果能不能被验收"]
];
let my = 2.0;
metrics.forEach(([k, how, use], i) => {
  s.addText(k, { x: 7.95, y: my, w: 4.5, h: 0.26, fontFace: FONT_B, fontSize: 11, bold: true, color: INK, margin: 0 });
  s.addText(how, { x: 7.95, y: my + 0.28, w: 4.5, h: 0.24, fontFace: FONT_B, fontSize: 9, color: GRAY, margin: 0 });
  s.addText("→ " + use, { x: 7.95, y: my + 0.54, w: 4.5, h: 0.24, fontFace: FONT_B, fontSize: 9, color: TEAL, margin: 0 });
  if (i < 3) rule(s, 7.95, my + 0.9, 4.45, HAIR, 0.6);
  my += 1.02;
});
text(s, "容量口径：可用人天按角色统计，扣请假与公共事务；承诺人天取本轮需求与行动的计划人天之和；每周刷新一次。", M, 6.25, 6.9, 0.5, { size: 8.5, color: GRAY, lh: 12 });

/* ---------------- 5 R&D CHAIN ---------------- */
s = pres.addSlide();
frame(s, "02 · 怎么运转", "研发：从项目目标到迭代承诺", 5, "同一条线上，谁负责哪一段、留下什么，说清楚。");
const chain = [
  ["项目", "项目经理", "产品线与目标、优先级、协调事项"],
  ["Epic", "产品负责人", "可验收的能力、目标日期、验收标准"],
  ["需求", "产品负责人", "边界、验收标准、预计人天"],
  ["迭代", "产品负责人", "本轮承诺范围、负责人、时间窗口"],
  ["验收", "产品负责人 + 质量", "成果与测试报告、结转项"]
];
const cw = 2.28, gap = 0.16, cx0 = M;
chain.forEach(([t, who, what], i) => {
  const x = cx0 + i * (cw + gap);
  s.addShape(pres.ShapeType.chevron, { x, y: 2.5, w: cw + 0.18, h: 0.72, fill: { color: i === 4 ? ACC : WASH }, line: { color: i === 4 ? ACC : HAIR, width: 1 } });
  s.addText(t, { x, y: 2.5, w: cw - 0.1, h: 0.72, fontFace: FONT_B, fontSize: 13, bold: true, color: i === 4 ? PAPER : INK, align: "center", valign: "middle", margin: 0 });
  s.addText(who, { x, y: 3.38, w: cw, h: 0.26, fontFace: FONT_B, fontSize: 9, bold: true, color: ACC, margin: 0 });
  s.addText(what, { x, y: 3.68, w: cw - 0.06, h: 0.85, fontFace: FONT_B, fontSize: 9, color: INK_2, margin: 0, lineSpacing: 13 });
});
rule(s, M, 4.95, W - M*2, HAIR, 0.75);
s.addText("复盘的固定动作", { x: M, y: 5.1, w: 3, h: 0.28, fontFace: FONT_B, fontSize: 10.5, bold: true, color: INK, margin: 0 });
const review = ["迭代开始时确认承诺范围与人天", "执行中每周更新进展与阻塞", "结束时按验收标准核对成果与报告", "对照承诺列出已验收、未完成、变更、结转"];
review.forEach((t, i) => {
  s.addText("· " + t, { x: M + (i % 2) * 6.1, y: 5.5 + Math.floor(i / 2) * 0.52, w: 5.9, h: 0.3, fontFace: FONT_B, fontSize: 10, color: INK_2, margin: 0 });
});

/* ---------------- 6 DELIVERY 5 STAGES ---------------- */
s = pres.addSlide();
frame(s, "02 · 怎么运转", "交付：五阶段推进，制作阶段做分解", 6, "两类交付的差别只在首件确认：先送首件，还是直接交齐。");
const st6 = [
  ["需求", "确认范围、交付方式、客户交期"],
  ["立项设计", "方案设计、评审、锁定设计版本"],
  ["制作", "拆任务、排甘特、采购、调试、标定"],
  ["交付", "首件确认或一次交付、出货"],
  ["验收", "客户签收、验收结项"]
];
const sw6 = 2.24, sg6 = 0.18;
st6.forEach(([t1, d1], i) => {
  const x = M + i * (sw6 + sg6);
  s.addShape(pres.ShapeType.rect, { x, y: 2.05, w: sw6, h: 0.62, fill: { color: i === 2 ? TEAL : WASH }, line: { color: i === 2 ? TEAL : HAIR, width: 1 } });
  s.addText(t1, { x, y: 2.05, w: sw6, h: 0.62, fontFace: FONT_B, fontSize: 12.5, bold: true, color: i === 2 ? PAPER : INK, align: "center", valign: "middle", margin: 0 });
  s.addText(d1, { x, y: 2.76, w: sw6, h: 0.62, fontFace: FONT_B, fontSize: 8.5, color: GRAY, margin: 0, lineSpacing: 12 });
  if (i < 4) arrow(s, x + sw6 + 0.02, 2.36, x + sw6 + sg6 - 0.02, 2.36, INK, 1.2);
});
// decision diamond
s.addShape(pres.ShapeType.diamond, { x: M + 0.35, y: 3.95, w: 3.1, h: 1.45, fill: { color: PAPER }, line: { color: ACC, width: 1.5 } });
s.addText("客户是否\n要求首件确认？", { x: M + 0.35, y: 3.95, w: 3.1, h: 1.45, fontFace: FONT_B, fontSize: 10.5, bold: true, color: ACC, align: "center", valign: "middle", margin: 0, lineSpacing: 14 });
s.addText("是", { x: M + 3.6, y: 4.5, w: 0.5, h: 0.26, fontFace: FONT_B, fontSize: 9, bold: true, color: INK, margin: 0 });
s.addText("制作阶段增加首件：送样 → 客户确认 → 放行后才能批量。", { x: M + 4.1, y: 4.45, w: 5.2, h: 0.32, fontFace: FONT_B, fontSize: 10, color: INK_2, margin: 0 });
s.addText("否", { x: M + 3.6, y: 5.0, w: 0.5, h: 0.26, fontFace: FONT_B, fontSize: 9, bold: true, color: INK, margin: 0 });
s.addText("一次交付，制作完成后直接进入交付阶段。", { x: M + 4.1, y: 4.95, w: 5.2, h: 0.32, fontFace: FONT_B, fontSize: 10, color: INK_2, margin: 0 });
// 制作阶段展开
s.addShape(pres.ShapeType.rect, { x: 9.55, y: 3.95, w: 3.0, h: 1.85, fill: { color: WASH }, line: { color: HAIR, width: 0.75 } });
s.addText("制作阶段展开", { x: 9.7, y: 4.05, w: 2.7, h: 0.24, fontFace: FONT_B, fontSize: 8.5, bold: true, color: GRAY, margin: 0 });
["采购：询价、下单、到料检验", "调试：固件、装配、标定", "测试：可靠性、型式、标定", "交付：首件、出货、签收"].forEach((m, i) => {
  s.addText("· " + m, { x: 9.7, y: 4.36 + i * 0.34, w: 2.75, h: 0.28, fontFace: FONT_B, fontSize: 8.5, color: INK_2, margin: 0 });
});
text(s, "每一阶段都要有人签字：需求阶段项目经理定交期；制作阶段项目经理排期；验收阶段客户签收。", M, 6.35, W - M*2, 0.3, { size: 9, color: GRAY });

/* ---------------- 7 TASK BREAKDOWN FLOW ---------------- */
s = pres.addSlide();
frame(s, "02 · 怎么运转", "制作阶段：任务怎么拆、怎么派", 7, "拆成四个模块，各有一位主导；先沟通出结论，再落任务。");
box(s, "交付项目进入制作阶段", W/2 - 1.65, 1.85, 3.3, 0.5, { size: 10, bold: true });
arrow(s, W/2, 2.35, W/2, 2.55);
// four modules with lead names
const mods7 = [
  ["采购", "主导：采购 / 项目经理"],
  ["调试", "主导：工程师"],
  ["测试", "主导：测试 / 质量"],
  ["交付", "主导：项目经理"]
];
const mw7 = 2.72, mg7 = 0.2, mx0 = M + 0.2;
mods7.forEach(([m, leadWho], i) => {
  const x = mx0 + i * (mw7 + mg7);
  s.addShape(pres.ShapeType.rect, { x, y: 2.55, w: mw7, h: 0.66, fill: { color: WASH }, line: { color: HAIR, width: 1 } });
  s.addText(m, { x, y: 2.55, w: mw7, h: 0.36, fontFace: FONT_B, fontSize: 12, bold: true, color: INK, align: "center", valign: "middle", margin: 0 });
  s.addText(leadWho, { x, y: 2.9, w: mw7, h: 0.24, fontFace: FONT_B, fontSize: 8, color: GRAY, align: "center", valign: "middle", margin: 0 });
});
arrow(s, W/2, 3.21, W/2, 3.42);
// diamond decision
s.addShape(pres.ShapeType.diamond, { x: W/2 - 1.45, y: 3.42, w: 2.9, h: 0.95, fill: { color: PAPER }, line: { color: ACC, width: 1.5 } });
s.addText("需要跨模块、跨人协调？", { x: W/2 - 1.45, y: 3.42, w: 2.9, h: 0.95, fontFace: FONT_B, fontSize: 9.5, bold: true, color: ACC, align: "center", valign: "middle", margin: 0 });
// left branch
s.addText("是", { x: W/2 - 0.55, y: 4.42, w: 0.4, h: 0.24, fontFace: FONT_B, fontSize: 9, bold: true, color: INK, margin: 0 });
arrow(s, W/2 - 0.35, 4.4, M + 3.05, 4.78, INK, 1.2);
box(s, "先线下沟通，谈出结论", M + 0.2, 4.78, 2.85, 0.6, { fill: ACC_SOFT, line: ACC, size: 10, bold: true, color: ACC });
arrow(s, M + 1.62, 5.38, M + 1.62, 5.62);
box(s, "在飞书项目派任务", M + 0.2, 5.62, 2.85, 0.6, { size: 10, bold: true });
// right branch
s.addText("否（很小的活）", { x: W/2 + 0.15, y: 4.38, w: 1.4, h: 0.24, fontFace: FONT_B, fontSize: 8.5, bold: true, color: TEAL, margin: 0 });
arrow(s, W/2 + 0.35, 4.4, M + 4.15, 4.78, TEAL, 1.2);
box(s, "口头安排，不入系统", M + 3.4, 4.78, 2.6, 0.6, { fill: WASH, line: HAIR, size: 9.5, color: GRAY });
// exploratory callout
s.addShape(pres.ShapeType.rect, { x: M + 6.45, y: 4.62, w: 6.1, h: 1.62, fill: { color: PAPER }, line: { color: HAIR, width: 0.75 } });
s.addText("探索性任务必须落单", { x: M + 6.65, y: 4.72, w: 5.7, h: 0.28, fontFace: FONT_B, fontSize: 10.5, bold: true, color: INK, margin: 0 });
s.addText("时漂算法研发、标定方法研发、测试架调试这类没有现成路径的工作，写成任务有三个作用：", { x: M + 6.65, y: 5.02, w: 5.7, h: 0.32, fontFace: FONT_B, fontSize: 8.5, color: GRAY, margin: 0 });
s.addText("① 团队共享信息    ② 沉淀项目经验    ③ 作为绩效与奖金依据", { x: M + 6.65, y: 5.62, w: 5.7, h: 0.3, fontFace: FONT_B, fontSize: 9.5, color: TEAL, bold: true, margin: 0 });
text(s, "模块主导写在制作阶段子任务的负责人上；按模块分组，排期、分工、进度、延期都在这一段看得见。", M, 6.5, W - M*2, 0.3, { size: 9, color: GRAY });

/* ---------------- 8 SWIMLANE ---------------- */
s = pres.addSlide();
frame(s, "02 · 怎么运转", "测试与问题：一条泳道走完闭环", 8, "测试任务必须提交才能出报告；问题由产品负责人单独审核，再分派整改。");
const laneNames = ["产品负责人", "质量", "测试", "工程师", "项目经理"];
const stepNames = ["提交问题", "审核与分派", "整改", "测试验证", "关闭"];
const laneX = M, laneY = 2.05, laneW = 1.55, colW = (W - M*2 - laneW) / 5, headH = 0.42, rowH = 0.66;
// header
s.addShape(pres.ShapeType.rect, { x: laneX, y: laneY, w: laneW, h: headH, fill: { color: PAPER }, line: { color: PAPER, width: 0 } });
stepNames.forEach((t, i) => {
  s.addShape(pres.ShapeType.rect, { x: laneX + laneW + i * colW, y: laneY, w: colW, h: headH, fill: { color: INK }, line: { color: PAPER, width: 1 } });
  s.addText(t, { x: laneX + laneW + i * colW, y: laneY, w: colW, h: headH, fontFace: FONT_B, fontSize: 9.5, bold: true, color: PAPER, align: "center", valign: "middle", margin: 0 });
});
laneNames.forEach((n, r) => {
  const y = laneY + headH + r * rowH;
  s.addShape(pres.ShapeType.rect, { x: laneX, y, w: laneW, h: rowH, fill: { color: WASH }, line: { color: HAIR, width: 0.75 } });
  s.addText(n, { x: laneX, y, w: laneW, h: rowH, fontFace: FONT_B, fontSize: 10, bold: true, color: INK, align: "center", valign: "middle", margin: 0 });
  s.addShape(pres.ShapeType.line, { x: laneX + laneW, y: y + rowH, w: W - M*2 - laneW, h: 0, line: { color: HAIR, width: 0.6 } });
});
// cells: [row, col, text, kind] kind: main / join / none
const cells = [
  [0, 0, "可提交", "join"], [0, 1, "单独审核\n指定责任人", "main"], [0, 2, "跟踪进度", "join"], [0, 3, "确认结论", "join"], [0, 4, "确认关闭", "main"],
  [1, 0, "主要提交", "main"], [1, 1, "提供质量数据", "join"], [1, 2, "跟踪质量风险", "join"], [1, 3, "参与验证", "join"], [1, 4, "归档记录", "join"],
  [2, 0, "主要提交", "main"], [2, 1, "提供复现信息", "join"], [2, 2, "待验证", "none"], [2, 3, "执行验证\n出报告", "main"], [2, 4, "归档记录", "join"],
  [3, 0, "可提交", "join"], [3, 2, "实施整改", "main"], [3, 3, "配合复现", "join"],
  [4, 1, "协调资源", "join"], [4, 2, "处理阻塞", "join"]
];
cells.forEach(([r, c, t, kind]) => {
  const x = laneX + laneW + c * colW + 0.1;
  const y = laneY + headH + r * rowH + 0.1;
  const w = colW - 0.2, h = rowH - 0.2;
  if (kind === "main") {
    s.addShape(pres.ShapeType.rect, { x, y, w, h, fill: { color: TEAL_SOFT }, line: { color: TEAL, width: 1.2 } });
    s.addText(t, { x, y, w, h, fontFace: FONT_B, fontSize: 8.5, bold: true, color: TEAL, align: "center", valign: "middle", margin: 0, lineSpacing: 11 });
  } else if (kind === "join") {
    s.addText(t, { x, y, w, h, fontFace: FONT_B, fontSize: 8, color: GRAY, align: "center", valign: "middle", margin: 0, lineSpacing: 10 });
  } else {
    s.addText(t, { x, y, w, h, fontFace: FONT_B, fontSize: 8, color: "C4C2BA", align: "center", valign: "middle", margin: 0 });
  }
});
text(s, "问题闭环：提交 → 产品负责人审核并指定责任人 → 整改 → 测试验证（出报告）→ 关闭；验证不通过退回整改。", M, 5.95, W - M*2, 0.3, { size: 9, color: INK_2 });
text(s, "测试任务在完成前必须提交测试报告和结论，否则不能关闭——这条是所有状态回报的前提。", M, 6.35, W - M*2, 0.3, { size: 9, color: GRAY });

/* ---------------- 9 MODULE EXAMPLE ---------------- */
s = pres.addSlide();
frame(s, "03 · 各模块", "以行动为例：一个模块的四个面向", 9, "功能、流转、什么时候用、输入和输出，缺一项就会用错。");
const quad = [
  ["功能", "任何跨部门、可交付的具体任务；测试是行动的一种类型。", M, 1.95, ACC],
  ["流转", "提交 → 审核 → 执行中 → 待确认 → 完成。测试类在完成前必须交报告与结论。", M + 6.0, 1.95, ACC],
  ["什么时候用", "需要指定责任人与期限时用；很小的活不入系统；探索性任务必须落单。", M, 3.95, TEAL],
  ["输入 / 输出", "输入：任务说明、执行人、成果要求、协商周期。\n输出：成果与附件、进展记录、测试报告。", M + 6.0, 3.95, TEAL]
];
quad.forEach(([k, v, x, y, c]) => {
  s.addShape(pres.ShapeType.line, { x, y: y - 0.14, w: 5.4, h: 0, line: { color: c, width: 1.6 } });
  s.addText(k, { x, y, w: 5.4, h: 0.28, fontFace: FONT_B, fontSize: 11, bold: true, color: c, margin: 0 });
  s.addText(v, { x, y: y + 0.34, w: 5.4, h: 1.0, fontFace: FONT_B, fontSize: 10, color: INK_2, margin: 0, valign: "top", lineSpacing: 15 });
});
const mini = ["提交", "审核", "执行", "待确认", "完成"];
mini.forEach((t1, i) => {
  const x = M + 6.0 + i * 1.06;
  s.addShape(pres.ShapeType.rect, { x, y: 3.42, w: 0.92, h: 0.3, fill: { color: i === 4 ? TEAL : WASH }, line: { color: i === 4 ? TEAL : HAIR, width: 0.75 } });
  s.addText(t1, { x, y: 3.42, w: 0.92, h: 0.3, fontFace: FONT_B, fontSize: 7.5, color: i === 4 ? PAPER : INK_2, align: "center", valign: "middle", margin: 0 });
});
s.addShape(pres.ShapeType.rect, { x: M, y: 5.85, w: W - M*2, h: 0.86, fill: { color: WASH }, line: { color: HAIR, width: 0.75 } });
s.addText("常见误用：把很小的活也塞进系统（任务表淹掉）；探索性任务只做不记（经验带不走）；测试类行动没交报告就关闭（验收无凭据）。", { x: M + 0.25, y: 5.85, w: W - M*2 - 0.5, h: 0.86, fontFace: FONT_B, fontSize: 9.5, color: INK_2, valign: "middle", margin: 0 });

/* ---------------- 10 ROLE MAP ---------------- */
s = pres.addSlide();
frame(s, "04 · 团队怎么用", "四个角色，四条日常动作", 10, "不是培训课，是每天打开系统要先做的事。");
const roles = [
  ["项目经理", "建项目、定优先级、看计划", ["建项目、配角色、定里程碑", "每周看节点延期与计划偏离", "推动结项与客户签收"], ACC],
  ["产品负责人", "技术把控、需求迭代", ["拆 Epic、评审需求", "排本轮迭代承诺与人天", "审核问题、分派整改"], TEAL],
  ["质量", "录入问题、维护质量风险", ["提交问题并附数据", "跟踪风险与问题持续时间", "归档验证记录"], INK],
  ["工程师", "接行动、每日更新", ["接行动与制作任务", "每天更新进展与阻塞", "交成果与测试报告"], GRAY]
];
roles.forEach(([name, duty, items, color], i) => {
  const x = M + (i % 2) * 6.0;
  const y = 1.95 + Math.floor(i / 2) * 2.3;
  s.addShape(pres.ShapeType.rect, { x, y, w: 5.5, h: 2.02, fill: { color: PAPER }, line: { color: HAIR, width: 0.75 } });
  s.addShape(pres.ShapeType.rect, { x, y, w: 0.08, h: 2.02, fill: { color }, line: { color, width: 0 } });
  s.addText(name, { x: x + 0.28, y: y + 0.2, w: 2.6, h: 0.36, fontFace: FONT_T, fontSize: 17, color: INK, margin: 0 });
  s.addText(duty, { x: x + 0.28, y: y + 0.62, w: 5.0, h: 0.26, fontFace: FONT_B, fontSize: 9, color: GRAY, margin: 0 });
  items.forEach((t, j) => {
    s.addText("· " + t, { x: x + 0.3, y: y + 1.0 + j * 0.31, w: 4.9, h: 0.28, fontFace: FONT_B, fontSize: 9.5, color: INK_2, margin: 0 });
  });
});

/* ---------------- 11 BOUNDARY ---------------- */
s = pres.addSlide();
frame(s, "05 · 现状边界", "哪些已经跑通，哪些还在路上", 11, "讲清楚边界，团队才不会按想象用。");
const okList = ["项目五阶段与研发迭代已在运行", "行动与测试的完成必填已生效", "风险与问题的闭环可走通", "进展记录与最近进展已可用"];
const waitList = ["Epic 与需求的完整规则待上线", "执行人与测试人逐步落库在校验", "行动列表最近进展尚未自动回写", "版本与变更暂不启用（OA + 邮件）"];
s.addText("已跑通", { x: M, y: 1.95, w: 3, h: 0.28, fontFace: FONT_B, fontSize: 10.5, bold: true, color: TEAL, margin: 0 });
okList.forEach((t, i) => {
  s.addText("✓ " + t, { x: M, y: 2.35 + i * 0.55, w: 5.6, h: 0.3, fontFace: FONT_B, fontSize: 10.5, color: INK_2, margin: 0 });
});
rule(s, 6.6, 1.95, 0, HAIR, 0.75);
s.addShape(pres.ShapeType.line, { x: 6.6, y: 1.95, w: 0, h: 2.5, line: { color: HAIR, width: 0.75 } });
s.addText("还在路上", { x: 6.9, y: 1.95, w: 3, h: 0.28, fontFace: FONT_B, fontSize: 10.5, bold: true, color: ACC, margin: 0 });
waitList.forEach((t, i) => {
  s.addText("· " + t, { x: 6.9, y: 2.35 + i * 0.55, w: 5.6, h: 0.3, fontFace: FONT_B, fontSize: 10.5, color: INK_2, margin: 0 });
});
s.addShape(pres.ShapeType.rect, { x: M, y: 4.95, w: W - M*2, h: 1.0, fill: { color: WASH }, line: { color: HAIR, width: 0.75 } });
s.addText("下一步：选定首个试点项目 → 用两轮迭代验证承诺、容量与验收口径 → 季度复盘三项指标再决定扩展。", { x: M + 0.3, y: 4.95, w: W - M*2 - 0.6, h: 1.0, fontFace: FONT_B, fontSize: 10.5, color: INK, valign: "middle", margin: 0 });

/* ---------------- 12 END ---------------- */
s = pres.addSlide();
s.background = { color: INK };
s.addShape(pres.ShapeType.rect, { x: M, y: 1.35, w: 0.16, h: 0.5, fill: { color: ACC }, line: { color: ACC, width: 0 } });
s.addText("研发项目管理体系建设", { x: M + 0.34, y: 1.35, w: 10, h: 0.5, fontFace: FONT_B, fontSize: 11, bold: true, color: "BDBBB3", charSpacing: 2, margin: 0 });
s.addText("先让目标、投入、承诺和风险\n出现在同一处。", { x: M - 0.05, y: 2.2, w: 11.5, h: 1.9, fontFace: FONT_T, fontSize: 40, color: PAPER, margin: 0, lineSpacing: 58 });
s.addText("模量科技 · 2026 · V1.0", { x: M, y: 6.35, w: 6, h: 0.3, fontFace: FONT_B, fontSize: 9.5, color: "8F8D86", margin: 0 });

const out = "D:/AndyTian/Temp/report2/研发项目管理体系建设_V1.1.pptx";
pres.writeFile({ fileName: out }).then(() => console.log("WROTE " + out));
