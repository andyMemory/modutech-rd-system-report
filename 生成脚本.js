const pptxgen = require("C:/Users/tianh/.agents/skills/pptx/node_modules/pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "模量科技";
pres.title = "研发项目管理体系建设";

const NAVY = "181B55", NAVY_2 = "1F2A68", INK = "151721", BLUE = "2C5FC4";
const LIGHT = "E8EEFB", BORDER = "A9BCE4", ROW_ALT = "F3F5FA", TAB_BORDER = "D9DEEA";
const MUTED = "6B7280", WHITE = "FFFFFF", WARN = "B03A2E";
const RAINBOW = ["754CAD", "5151B8", "2C5FCA", "1D84D7", "12B0E4", "17B9AD", "4FBF8B", "C9D46A", "E9C35B", "E9964F", "D96A52"];

const FONT = "Microsoft YaHei";
const W = 13.333, H = 7.5, M = 0.62;
const HEAD_Y = 0.26, RULE_Y = 1.02, BODY_Y = 1.28;

const rgb = h => [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)];
const rx = (r,g,b) => [r,g,b].map(v => Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("").toUpperCase();

function rainbowRule(s) {
  const x0 = M, x1 = W - M, n = RAINBOW.length - 1, seg = (x1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const a = rgb(RAINBOW[i]), b = rgb(RAINBOW[i+1]);
    s.addShape(pres.ShapeType.rect, {
      x: x0 + i*seg, y: RULE_Y, w: seg + 0.012, h: 0.032,
      fill: { color: rx((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2) }, line: { color: WHITE, width: 0 }
    });
  }
}

function header(s, section, pageNo) {
  s.addText("模量科技", { x: M, y: HEAD_Y, w: 1.6, h: 0.38, fontFace: FONT, fontSize: 16.5, bold: true, color: NAVY, charSpacing: 1, margin: 0, valign: "middle" });
  s.addText("MODUTECH", { x: M, y: HEAD_Y + 0.38, w: 1.6, h: 0.18, fontFace: FONT, fontSize: 6.5, bold: true, color: BLUE, charSpacing: 1.8, margin: 0 });
  s.addShape(pres.ShapeType.line, { x: M + 1.72, y: HEAD_Y + 0.03, w: 0, h: 0.48, line: { color: TAB_BORDER, width: 1 } });
  s.addText("研发项目管理体系建设", { x: M + 1.9, y: HEAD_Y + 0.03, w: 5.2, h: 0.48, fontFace: FONT, fontSize: 10, color: MUTED, margin: 0, valign: "middle" });
  s.addText(section, { x: W - M - 8.4, y: HEAD_Y - 0.03, w: 7.6, h: 0.5, fontFace: FONT, fontSize: 20.5, bold: true, color: INK, align: "right", margin: 0, valign: "middle" });
  s.addText(String(pageNo), { x: W - M - 0.45, y: HEAD_Y, w: 0.45, h: 0.44, fontFace: FONT, fontSize: 15, bold: true, color: INK, align: "right", margin: 0, valign: "middle" });
  rainbowRule(s);
}

function lead(s, text, y) {
  s.addText(text, { x: M, y: y || BODY_Y, w: W - M*2, h: 0.38, fontFace: FONT, fontSize: 15, bold: true, color: NAVY_2, margin: 0 });
}
function note(s, text, y, size) {
  s.addText(text, { x: M, y, w: W - M*2, h: 0.34, fontFace: FONT, fontSize: size || 10, color: MUTED, margin: 0 });
}
function table(s, rows, x, y, w, colW, opts = {}) {
  const fs = opts.fontSize || 11.5, headH = opts.headH || 0.4, rowH = opts.rowH || 0.42;
  const data = rows.map((r, ri) => r.map((cell, ci) => ({
    text: cell,
    options: {
      fontFace: FONT, fontSize: ri === 0 ? fs + 0.5 : fs,
      bold: ri === 0 || ci === 0,
      color: ri === 0 ? WHITE : (ci === 0 ? NAVY_2 : INK),
      fill: { color: ri === 0 ? NAVY : (ri % 2 === 0 ? ROW_ALT : WHITE) },
      align: ci === 0 ? "left" : "left", valign: "middle",
      margin: [0.05, 0.08, 0.05, 0.08]
    }
  })));
  s.addTable(data, { x, y, w, colW, rowH: rows.map((_, i) => i === 0 ? headH : rowH), border: { type: "solid", pt: 0.75, color: TAB_BORDER }, autoPage: false });
}
function box(s, text, x, y, w, h, strong, fs) {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.05, fill: { color: strong ? NAVY : LIGHT }, line: { color: strong ? NAVY : BORDER, width: 1 } });
  s.addText(text, { x, y, w, h, fontFace: FONT, fontSize: fs || 11.5, bold: true, color: strong ? WHITE : NAVY_2, align: "center", valign: "middle", margin: 0 });
}
function arrow(s, x1, y1, x2, y2) {
  const left = Math.min(x1, x2), top = Math.min(y1, y2);
  const w = Math.abs(x2 - x1), h = Math.abs(y2 - y1);
  const opts = { x: left, y: top, w, h, line: { color: NAVY_2, width: 1.4, endArrowType: "triangle" } };
  if (x2 < x1) opts.flipH = true;
  if (y2 < y1) opts.flipV = true;
  s.addShape(pres.ShapeType.line, opts);
}

/* ============ 1. 封面 ============ */
let s = pres.addSlide();
s.background = { color: WHITE };
s.addText("模量科技", { x: M, y: 0.5, w: 3, h: 0.5, fontFace: FONT, fontSize: 22, bold: true, color: NAVY, charSpacing: 1, margin: 0 });
s.addText("MODUTECH", { x: M, y: 1.0, w: 3, h: 0.24, fontFace: FONT, fontSize: 8, bold: true, color: BLUE, charSpacing: 2, margin: 0 });
s.addText("研发项目管理体系建设", { x: 3.1, y: 0.55, w: 9.6, h: 1.0, fontFace: FONT, fontSize: 40, bold: true, color: INK, align: "right", margin: 0, valign: "middle" });
s.addShape(pres.ShapeType.rect, { x: 0, y: 1.9, w: W, h: H - 1.9, fill: { color: NAVY }, line: { color: NAVY, width: 0 } });

const coverRows = [
  ["主题 / Subject", "研发项目管理体系建设"],
  ["范围 / Scope", "研发项目 · 交付项目 · 通用对象与角色"],
  ["编制 / Author", "模量科技 研发管理"],
  ["日期 / Date", "2026年12月"],
  ["版本 / Version", "V1.0"]
];
let cy = 2.35;
coverRows.forEach(([k, v]) => {
  s.addText(k, { x: 2.1, y: cy, w: 2.9, h: 0.38, fontFace: FONT, fontSize: 13, bold: true, color: "CDD3EE", margin: 0, valign: "middle" });
  s.addText(v, { x: 5.05, y: cy, w: 6.2, h: 0.38, fontFace: FONT, fontSize: 13, color: WHITE, margin: 0, valign: "middle" });
  s.addShape(pres.ShapeType.line, { x: 2.1, y: cy + 0.44, w: 9.15, h: 0, line: { color: "5A5F99", width: 0.75, dashType: "dash" } });
  cy += 0.58;
});
s.addText("本文件用于内部对齐研发项目管理体系的建设目标、运转方式与使用规范。", { x: 2.1, y: 5.55, w: 9.1, h: 0.34, fontFace: FONT, fontSize: 10, color: "BFC5E4", margin: 0 });
s.addText("模量科技 · 内部资料", { x: 2.1, y: 6.55, w: 6, h: 0.3, fontFace: FONT, fontSize: 9.5, color: "9AA0CF", margin: 0 });
s.addText("V1.0", { x: W - M - 1.2, y: 6.55, w: 1.2, h: 0.3, fontFace: FONT, fontSize: 9.5, color: "9AA0CF", align: "right", margin: 0 });

/* ============ 2. 目录 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "目录", 2);
const toc = [
  ["01", "为什么要建这套体系", "企业和管理层要回答的四个问题"],
  ["02", "研发与交付项目怎么运转", "两条链路、环节职责、任务拆解、测试与问题"],
  ["03", "各模块做什么", "功能、流转、使用时机、输入输出"],
  ["04", "团队怎么用", "四个角色的日常动作"],
  ["05", "现状边界", "哪些已经跑通，哪些还在推进"]
];
let ty = 1.6;
toc.forEach(([no, title, desc], i) => {
  box(s, no, M, ty, 0.95, 0.62, true, 15);
  s.addText(title, { x: M + 1.15, y: ty - 0.02, w: 5.6, h: 0.4, fontFace: FONT, fontSize: 16, bold: true, color: INK, margin: 0 });
  s.addText(desc, { x: M + 1.15, y: ty + 0.34, w: 7.6, h: 0.32, fontFace: FONT, fontSize: 11, color: MUTED, margin: 0 });
  if (i < toc.length - 1) s.addShape(pres.ShapeType.line, { x: M, y: ty + 0.85, w: W - M*2, h: 0, line: { color: TAB_BORDER, width: 0.75 } });
  ty += 1.0;
});

/* ============ 3. 为什么要建体系 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "为什么要建这套体系", 3);
lead(s, "研发投入分散在多个项目和多条产品线，管理层的问题过去只能靠口头拼图。");
const pains = [
  ["投入看不清", "人和钱投到了哪些项目、哪条产品线，只能靠人回忆"],
  ["并行度不明", "同时开着多少项目、各自处在什么阶段，没有统一视图"],
  ["延期发现晚", "等到周会或客户追问才知道节点延期，调整窗口已过"],
  ["经验留不下", "探索性工作做完就散，下次重来，也难作为绩效依据"]
];
let py = 1.95;
pains.forEach(([t, d], i) => {
  const x = M + (i % 2) * 6.05;
  const y = py + Math.floor(i / 2) * 1.55;
  s.addShape(pres.ShapeType.rect, { x, y, w: 5.85, h: 1.3, fill: { color: ROW_ALT }, line: { color: TAB_BORDER, width: 0.75 } });
  s.addShape(pres.ShapeType.rect, { x, y, w: 0.08, h: 1.3, fill: { color: NAVY }, line: { color: NAVY, width: 0 } });
  s.addText(t, { x: x + 0.28, y: y + 0.16, w: 5.2, h: 0.36, fontFace: FONT, fontSize: 14, bold: true, color: NAVY_2, margin: 0 });
  s.addText(d, { x: x + 0.28, y: y + 0.62, w: 5.2, h: 0.55, fontFace: FONT, fontSize: 11.5, color: INK, margin: 0, lineSpacing: 15 });
});
note(s, "体系要做的，是把目标、投入、承诺、进展、风险和验收放在同一处，让偏差在还来得及的时候被看见。", 5.35, 11);

/* ============ 4. 管理层能看到什么 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "管理层能看到什么", 4);
lead(s, "六个问题，六个能打开的位置，六种能做的决定。");
table(s, [
  ["关注点", "能看到什么", "据此做的决定"],
  ["研发资源在哪", "人力投到哪些项目、哪条产品线、哪些角色，投入规模多大", "判断投入是否对得上优先级，调人"],
  ["同时在跑多少项目", "在研项目数量，按产品线与类型的分布，各自所处阶段", "判断并行度，收敛范围"],
  ["产品线的目标", "该产品线今年的产品目标，支撑它的 Epic 与优先级", "确认资源对着目标"],
  ["什么时间能交出什么", "Epic 目标时间、迭代窗口、关键里程碑", "对外承诺与内部排期对齐"],
  ["哪个节点延期了", "阶段与节点的计划、实际、延期标记，交付项目尤其明显", "提前调配资源，调整交付节奏"],
  ["什么时候需要介入", "重大风险、长期未解问题、责任人与应对措施", "提级处理，或授权团队自决"]
], M, 1.85, W - M*2, [2.35, 6.95, 2.79], { fontSize: 11, rowH: 0.66 });

/* ============ 5. 看完能回答什么 + 指标 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "看完能回答什么", 5);
lead(s, "从「看现象」到「做决定」，靠四个问题加四项指标。");
const q4 = [
  ["产品线走到哪一步", "目标、Epic、本轮承诺与实际进度在同一条线上"],
  ["下一阶段的要求", "从 Epic 验收标准和本轮结转项直接看出来"],
  ["急需改善的问题", "按严重程度与持续时间排序，不用等周会"],
  ["资源够不够", "承诺人天与可用人天两条线一对比就清楚"]
];
let qy = 1.85;
q4.forEach(([t, d], i) => {
  const x = M + (i % 2) * 6.05;
  const y = qy + Math.floor(i / 2) * 1.02;
  box(s, String(i + 1).padStart(2, "0"), x, y, 0.5, 0.5, true, 12);
  s.addText(t, { x: x + 0.68, y: y - 0.04, w: 5.0, h: 0.34, fontFace: FONT, fontSize: 13.5, bold: true, color: INK, margin: 0 });
  s.addText(d, { x: x + 0.68, y: y + 0.32, w: 5.0, h: 0.36, fontFace: FONT, fontSize: 11, color: MUTED, margin: 0 });
});
table(s, [
  ["指标", "怎么算", "用来判断"],
  ["迭代承诺兑现率", "当轮承诺的需求中已验收的比例", "承诺是否守得住"],
  ["人天容量使用率", "本轮承诺人天 ÷ 团队可用人天容量", "资源闲置、刚好还是超载"],
  ["重大风险与问题未解决时长", "从登记到关闭的时长", "何时必须提级"],
  ["验收证据齐备率", "需验证事项中留有结论与附件的比例", "成果是否真的可验收"]
], M, 4.35, W - M*2, [3.3, 5.2, 3.59], { fontSize: 10.5, rowH: 0.5 });
note(s, "容量口径：可用人天按角色统计（不含请假与公共事务）；承诺人天取本轮需求与行动的计划人天之和；每周刷新。", 6.85, 9.5);

/* ============ 6. 研发链路 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "研发链路：从项目到需求", 6);
lead(s, "项目定目标，Epic 拆能力，迭代定承诺，需求记录交付内容。");
const chain = ["项目", "Epic", "迭代", "需求", "验收"];
const bw = 2.18, bh = 0.7, gap = 0.3, startX = M + 0.1;
chain.forEach((t, i) => {
  const x = startX + i * (bw + gap);
  box(s, t, x, 1.85, bw, bh, i === 4);
  if (i < 4) arrow(s, x + bw + 0.03, 1.85 + bh/2, x + bw + gap - 0.03, 1.85 + bh/2);
});
table(s, [
  ["环节", "谁负责", "职责", "留下什么"],
  ["立项与定目标", "项目经理、产品负责人", "定目标、优先级与协调事项；把目标拆成可验收的 Epic", "研发目标、项目角色、Epic 与验收标准"],
  ["需求评审与迭代承诺", "产品负责人", "评审边界、验收标准、预计工作量；开迭代确认承诺范围与时间窗口", "评审结论、本轮需求清单、计划工作量"],
  ["执行与异常处理", "工程师、产品负责人", "更新进展与阻塞；处理变更与范围；风险与问题从项目内登记", "当前负责人、最近进展、阻塞、对策"],
  ["验证与复盘", "产品负责人、质量", "按验收标准检查成果与测试报告；确认结转项", "成果与测试证据、迭代结果、结转项"]
], M, 3.0, W - M*2, [2.5, 2.5, 4.4, 2.69], { fontSize: 10.5, rowH: 0.72 });

/* ============ 7. 交付五阶段 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "交付链路：五阶段推进", 7);
lead(s, "按订单推进，制作阶段做任务分解；两类交付的差别在首件确认。");
const stages = ["需求阶段", "立项设计", "制作阶段", "交付阶段", "验收阶段"];
const sw = 2.18, sx = M + 0.1;
stages.forEach((t, i) => {
  const x = sx + i * (sw + 0.3);
  box(s, t, x, 1.85, sw, 0.68, i === 2);
  if (i < 4) arrow(s, x + sw + 0.03, 1.85 + 0.34, x + sw + 0.27, 1.85 + 0.34);
});
s.addText("一次交付：直接交齐；五阶段·首件确认：先送首件，客户确认后再批量交付。", { x: M, y: 2.72, w: W - M*2, h: 0.3, fontFace: FONT, fontSize: 10.5, color: MUTED, margin: 0 });
table(s, [
  ["阶段", "谁负责", "职责", "留下什么"],
  ["需求阶段", "项目经理", "确认交付范围、交付方式、客户交期", "交付目标、交付方式、客户要求交期"],
  ["立项设计", "产品负责人、工程师", "方案设计与评审，锁定设计版本", "技术要求、设计版本、评审结论"],
  ["制作阶段", "项目经理排期，采购与工程师执行", "拆制作任务、排甘特、采购、制作、调试、标定", "任务清单与进度、样件"],
  ["交付阶段", "项目经理", "首件确认或一次交付、出货", "出货记录、客户确认"],
  ["验收阶段", "项目经理", "客户签收、验收结项", "验收结论、结项材料"]
], M, 3.15, W - M*2, [2.2, 3.0, 4.1, 2.79], { fontSize: 10.5, rowH: 0.6 });

/* ============ 8. 制作阶段任务拆解 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "制作阶段：任务拆解", 8);
lead(s, "从采购到交付之前的全部任务，作为制作阶段下的子任务或节点放进项目。");
box(s, "制作阶段", M + 4.9, 1.78, 2.9, 0.55, true, 13);
const mods = [
  ["采购", "采购 / 项目经理", "询价 · 下单 · 到料检验"],
  ["调试", "工程师", "固件调试 · 结构装配 · 参数标定"],
  ["测试", "测试 / 质量", "可靠性 · 型式测试 · 标定测试"],
  ["交付", "项目经理", "首件确认 · 出货 · 客户签收"]
];
mods.forEach(([m, leadWho, tasks], i) => {
  const x = M + i * 3.03;
  box(s, m, x, 2.75, 2.85, 0.52, false, 13);
  s.addText("主导：" + leadWho, { x, y: 3.35, w: 2.85, h: 0.3, fontFace: FONT, fontSize: 9.5, color: BLUE, align: "center", margin: 0 });
  s.addText(tasks, { x, y: 3.68, w: 2.85, h: 0.62, fontFace: FONT, fontSize: 10, color: INK, align: "center", margin: 0, lineSpacing: 13 });
});
// bracket connector: center spine down, horizontal bar, short drops into each module
const spineX = W / 2;
s.addShape(pres.ShapeType.line, { x: spineX, y: 2.33, w: 0, h: 0.18, line: { color: NAVY_2, width: 1.4 } });
s.addShape(pres.ShapeType.line, { x: M + 1.42, y: 2.51, w: 3.03 * 3, h: 0, line: { color: NAVY_2, width: 1.4 } });
mods.forEach((_, i) => {
  const cx = M + i * 3.03 + 1.42;
  s.addShape(pres.ShapeType.line, { x: cx, y: 2.51, w: 0, h: 0.2, line: { color: NAVY_2, width: 1.4, endArrowType: "triangle" } });
});
s.addShape(pres.ShapeType.rect, { x: M, y: 4.75, w: W - M*2, h: 1.55, fill: { color: ROW_ALT }, line: { color: TAB_BORDER, width: 0.75 } });
s.addText("两条派单规矩", { x: M + 0.25, y: 4.9, w: 5, h: 0.32, fontFace: FONT, fontSize: 12, bold: true, color: NAVY_2, margin: 0 });
s.addText("① 先沟通、再派单：跨模块、跨人的问题先谈出结论再落任务；很小的事不必进系统。", { x: M + 0.25, y: 5.28, w: W - M*2 - 0.5, h: 0.32, fontFace: FONT, fontSize: 11, color: INK, margin: 0 });
s.addText("② 探索性任务必须落单：时漂算法、标定方法、测试架调试一类，用于信息共享、经验沉淀和绩效依据。", { x: M + 0.25, y: 5.66, w: W - M*2 - 0.5, h: 0.32, fontFace: FONT, fontSize: 11, color: INK, margin: 0 });
note(s, "四个模块各有一位成员主导，主导人写在子任务负责人上；排期、分工、进度、延期都在制作阶段看得见。", 6.5, 9.5);

/* ============ 9. 测试与问题处理（泳道） ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "测试与问题处理", 9);
lead(s, "测试任务必须提交；问题任何人可提，由产品负责人单独审核并分派整改。");
const lanes = ["角色 / 步骤", "① 提交问题", "② 审核与分派", "③ 整改", "④ 测试验证", "⑤ 关闭"];
const laneW = [1.55, 2.35, 2.35, 2.35, 2.35, 2.35];
const laneData = [
  ["产品负责人", "可提交", "单独审核·指定责任人", "跟踪进度", "确认结论", "确认关闭"],
  ["质量", "主要提交", "提供质量数据", "跟踪质量风险", "参与验证", "归档记录"],
  ["测试", "主要提交", "提供复现信息", "待验证", "执行验证·出报告", "归档记录"],
  ["工程师", "可提交", "—", "实施整改", "配合复现", "—"],
  ["项目经理", "—", "协调资源", "处理阻塞", "—", "—"]
];
const laneX = M, laneY = 1.8, headRowH = 0.5, rowH = 0.62;
// header row
let cx = laneX;
lanes.forEach((t, i) => {
  s.addShape(pres.ShapeType.rect, { x: cx, y: laneY, w: laneW[i], h: headRowH, fill: { color: NAVY }, line: { color: NAVY, width: 0.75 } });
  s.addText(t, { x: cx, y: laneY, w: laneW[i], h: headRowH, fontFace: FONT, fontSize: 10.5, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0 });
  cx += laneW[i];
});
laneData.forEach((row, ri) => {
  let x = laneX;
  const y = laneY + headRowH + ri * rowH;
  row.forEach((cell, ci) => {
    const isRole = ci === 0;
    const main = cell.includes("单独审核") || cell.includes("主要提交") || cell.includes("执行验证") || cell === "实施整改" || cell.includes("确认关闭");
    s.addShape(pres.ShapeType.rect, {
      x, y, w: laneW[ci], h: rowH,
      fill: { color: isRole ? ROW_ALT : (main ? "D5E0F7" : WHITE) },
      line: { color: TAB_BORDER, width: 0.75 }
    });
    s.addText(cell, {
      x: x + 0.05, y: y, w: laneW[ci] - 0.1, h: rowH, fontFace: FONT,
      fontSize: isRole ? 10.5 : 9.5, bold: isRole || main,
      color: isRole ? NAVY_2 : (cell === "—" ? "B9BFCE" : INK),
      align: "center", valign: "middle", margin: 0
    });
    x += laneW[ci];
  });
});
s.addText("浅蓝＝主要动作　白底＝参与或提供信息　—＝不参与", { x: M, y: 5.35, w: 8, h: 0.3, fontFace: FONT, fontSize: 9.5, color: MUTED, margin: 0 });
s.addText("问题闭环：提交 → 产品负责人审核并指定责任人 → 整改 → 测试验证（出报告）→ 关闭；测试不通过退回整改。", { x: M, y: 5.75, w: W - M*2, h: 0.3, fontFace: FONT, fontSize: 10.5, color: INK, margin: 0 });

/* ============ 10. 模块总表 上 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "各模块：功能、流转、使用时机", 10);
lead(s, "先看前五个模块，按「什么时候用」来记，比背流程有用。");
table(s, [
  ["模块", "功能", "流转", "什么时候用", "输入 → 输出"],
  ["项目", "承载交付与研发项目", "研发按迭代；交付走五阶段", "立项时建，每周更新", "目标 → 台账与进度"],
  ["研发 Epic", "承接可验收的能力", "提出 → 评审 → 拆需求 → 验收", "定目标后", "标准 → 能力清单"],
  ["需求与迭代", "记录交付内容，按轮次承诺", "入池 → 评审 → 就绪 → 迭代 → 验收", "迭代开始前", "需求/人天 → 承诺清单"],
  ["行动", "跨部门的可交付任务", "提交 → 审核 → 执行 → 待确认 → 完成", "需定责任人与期限", "说明/周期 → 成果"],
  ["测试（行动类型）", "测试任务，强制出报告", "同行动，完成前交报告与结论", "需要验证时", "类别/版本 → 报告"]
], M, 1.8, W - M*2, [1.5, 2.8, 3.0, 1.9, 2.89], { fontSize: 9.5, rowH: 0.95 });

/* ============ 11. 模块总表 下 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "各模块：风险、进展与轻量对象", 11);
lead(s, "剩下的四个模块，解决「问题怎么闭环、进展怎么留、客户需求怎么进来」。");
table(s, [
  ["模块", "功能", "流转", "什么时候用", "输入 → 输出"],
  ["风险与问题", "风险与问题闭环", "发起 → 审核 → 处理 → 测试验证 → 关闭", "发现风险或问题", "现象/责任人 → 结论"],
  ["进展", "统一记录，历史可回看", "写一条 → 回写最近进展", "每周或状态变化", "内容 → 最近进展"],
  ["客户需求", "轻量登记客户需求", "登记 → 评估 → 转项目或需求", "客户提出但未立项", "客户/描述 → 需求池"],
  ["版本与变更", "受控项版本与变更", "预留，暂不启用", "暂不进日常流程", "变更在 OA，发布走邮件"]
], M, 1.8, W - M*2, [1.5, 2.8, 3.0, 1.9, 2.89], { fontSize: 9.5, rowH: 0.86 });
s.addShape(pres.ShapeType.rect, { x: M, y: 5.85, w: W - M*2, h: 0.72, fill: { color: ROW_ALT }, line: { color: TAB_BORDER, width: 0.75 } });
s.addText("版本与变更为什么暂不启用：变更审批仍在 OA，版本发布与确认走邮件；系统里的字段先预留，等流程收口再切换。", { x: M + 0.25, y: 5.85, w: W - M*2 - 0.5, h: 0.72, fontFace: FONT, fontSize: 10.5, color: INK, valign: "middle", margin: 0 });

/* ============ 12. 团队怎么用 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "团队怎么用", 12);
lead(s, "四个角色各有一件每天或每周固定要做的事。");
const roles = [
  ["项目经理", "建项目 · 定优先级 · 看计划", ["建项目、配角色", "定优先级与里程碑", "每周看延期与偏离"]],
  ["产品负责人", "技术把控 · 需求迭代", ["拆 Epic、评审需求", "排本轮迭代承诺", "审核问题、分派整改"]],
  ["质量", "录入问题 · 维护质量风险", ["提交问题并给数据", "跟踪风险持续时间", "归档验证记录"]],
  ["工程师", "接行动 · 每日更新", ["接行动与制作任务", "每天更新进展", "交测试报告与成果"]]
];
roles.forEach(([name, duty, items], i) => {
  const x = M + (i % 2) * 6.05;
  const y = 1.78 + Math.floor(i / 2) * 1.75;
  s.addShape(pres.ShapeType.rect, { x, y, w: 5.85, h: 1.55, fill: { color: WHITE }, line: { color: TAB_BORDER, width: 1 } });
  s.addShape(pres.ShapeType.rect, { x, y, w: 5.85, h: 0.06, fill: { color: NAVY }, line: { color: NAVY, width: 0 } });
  s.addText(name, { x: x + 0.25, y: y + 0.18, w: 2.4, h: 0.36, fontFace: FONT, fontSize: 14.5, bold: true, color: NAVY_2, margin: 0 });
  s.addText(duty, { x: x + 2.5, y: y + 0.2, w: 3.1, h: 0.3, fontFace: FONT, fontSize: 9.5, color: BLUE, align: "right", margin: 0 });
  items.forEach((it, j) => {
    s.addText("· " + it, { x: x + 0.28, y: y + 0.62 + j * 0.3, w: 5.2, h: 0.28, fontFace: FONT, fontSize: 10.5, color: INK, margin: 0 });
  });
});
s.addText("上手链路：立项 → 拆 Epic 与需求 → 排迭代承诺 → 执行与更新进展 → 测试验证 → 验收复盘", { x: M, y: 5.5, w: W - M*2, h: 0.35, fontFace: FONT, fontSize: 11.5, bold: true, color: NAVY_2, margin: 0 });

/* ============ 13. 现状边界 ============ */
s = pres.addSlide();
s.background = { color: WHITE };
header(s, "现状边界", 13);
lead(s, "已经跑通的、正在验证的、暂不启用的，讲清楚才不会误用。");
table(s, [
  ["事项", "当前状态", "下一步"],
  ["需求、Epic 与迭代规则", "修复规格已出，尚未上线；两套需求模板用途与存量待核对", "按规格发布并核对存量"],
  ["风险与问题新版流程", "已发布；执行人与测试人逐步落库、关单行为、风险进展历史仍在校验", "按角色继续校验"],
  ["行动列表的最新进展", "尚未可靠自动回写，现阶段从历史记录读最新一条", "等回写稳定后切换"],
  ["版本与变更", "字段已预留但不使用：变更走 OA，发布确认走邮件", "等流程收口再评估"]
], M, 1.85, W - M*2, [2.6, 6.2, 3.29], { fontSize: 10.5, rowH: 0.82 });

/* ============ 14. 结尾 ============ */
s = pres.addSlide();
s.background = { color: NAVY };
s.addText("下一步", { x: M + 0.6, y: 2.1, w: 8, h: 0.6, fontFace: FONT, fontSize: 30, bold: true, color: WHITE, margin: 0 });
const nexts = ["约定首个试点项目与上线范围", "用一至两轮迭代验证承诺、容量与验收口径", "按季度复盘三项指标，再决定扩展节奏"];
nexts.forEach((t, i) => {
  s.addText("0" + (i + 1), { x: M + 0.6, y: 3.25 + i * 0.62, w: 0.6, h: 0.4, fontFace: FONT, fontSize: 13, bold: true, color: "9AA0CF", margin: 0 });
  s.addText(t, { x: M + 1.25, y: 3.23 + i * 0.62, w: 9.6, h: 0.42, fontFace: FONT, fontSize: 14, color: "E6E8F7", margin: 0 });
});
s.addText("模量科技 · 研发项目管理体系建设", { x: M + 0.6, y: 6.35, w: 8, h: 0.32, fontFace: FONT, fontSize: 10, color: "9AA0CF", margin: 0 });

const out = "D:/AndyTian/Temp/report/研发项目管理体系建设_V1.0.pptx";
pres.writeFile({ fileName: out }).then(() => console.log("WROTE " + out));
