// ナノプラスチック研究会（仮称）サイト開設のご提案 — 16:9 画面共有用
const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");
const OUT = process.argv[2] || "deck2.pptx";
const IMG = (n) => path.join(__dirname, "mockup", n);

const MINCHO = "游明朝", GOTHIC = "游ゴシック";
const INK = "1F1F1F", SUB = "595959", RULE = "C8C8C8", NAVY = "1E3256", TINT = "EEF1F6";
const THEME = {
  name: "Editorial Navy", headFontFace: MINCHO, bodyFontFace: GOTHIC,
  colors: { dk1: INK, lt1: "FFFFFF", dk2: NAVY, lt2: "F2F2F2", accent1: NAVY, accent2: "595959",
    accent3: "8C8C8C", accent4: "C8C8C8", accent5: "3D5A80", accent6: "A6A6A6", hlink: NAVY, folHlink: "595959" },
};
const W = 13.333, H = 7.5, ML = 0.6, CW = W - 2 * ML;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: MINCHO, bodyFontFace: GOTHIC };
pres.title = "ナノプラスチック研究会（仮称）サイト開設のご提案";

pres.defineSlideMaster({
  title: "PAGE",
  background: { color: "FFFFFF" },
  objects: [
    { line: { x: ML, y: 1.12, w: CW, h: 0, line: { color: RULE, width: 0.75 } } },
    { text: { text: "関係者会議用｜企画検討資料", options: { x: ML, y: 7.02, w: 5, h: 0.28, margin: 0, fontFace: GOTHIC, fontSize: 11, color: SUB, valign: "middle" } } },
    { placeholder: { options: { name: "title", type: "title", x: ML, y: 0.38, w: CW, h: 0.62, margin: 0,
      fontFace: MINCHO, fontSize: 30, bold: true, color: INK, align: "left", valign: "bottom" }, text: "" } },
  ],
  slideNumber: { x: W - ML - 1, y: 7.02, w: 1, h: 0.28, fontFace: GOTHIC, fontSize: 11, color: SUB, align: "right", margin: 0 },
});

const T = (o) => Object.assign({ isTextBox: true, margin: 0, fontFace: GOTHIC, color: INK, fontSize: 18, valign: "top" }, o);
const lines = (arr, extra = {}) => arr.map((t, i) => ({ text: t, options: Object.assign({ breakLine: i < arr.length - 1 }, extra) }));
const arrow = (s, x, y, w, name) => s.addShape(pres.shapes.LINE, { x, y, w, h: 0, line: { color: NAVY, width: 2, endArrowType: "triangle" }, objectName: name });

// ブラウザ枠つきのサイト画像
function browser(s, file, x, y, w, pxW, pxH, name) {
  const h = w * pxH / pxW, bar = 0.26;
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: h + bar, fill: { color: "FFFFFF" }, line: { color: "A6A6A6", width: 0.75 }, objectName: name + "：枠" });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: bar, fill: { color: "F0F0F0" }, line: { color: "A6A6A6", width: 0.75 }, objectName: name + "：バー" });
  [0, 1, 2].forEach((i) => s.addShape(pres.shapes.OVAL, { x: x + 0.12 + i * 0.16, y: y + 0.08, w: 0.1, h: 0.1, fill: { color: "C8C8C8" }, line: { color: "C8C8C8", width: 0.5 } }));
  s.addImage({ path: IMG(file), x, y: y + bar, w, h, altText: name, objectName: name });
  return { imgY: y + bar, h };
}
function marker(s, n, cx, cy) {
  s.addText(String(n), { shape: pres.shapes.OVAL, x: cx - 0.2, y: cy - 0.2, w: 0.4, h: 0.4, fill: { color: NAVY }, line: { color: "FFFFFF", width: 1.5 },
    fontFace: GOTHIC, fontSize: 15, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, objectName: "番号" + n });
}

// ---------------------------------------------------------------- 1
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("ナノプラスチック研究会（仮称）サイト開設のご提案", { placeholder: "title" });
  const items = [
    ["つくるもの", "ナノプラスチックの研究を、\nわかりやすく伝える専門サイト"],
    ["中心に置く研究", "明治の乳酸菌研究をはじめ、\n国内外の研究と公的機関の評価"],
    ["届ける相手", "テレビ・新聞・ウェブの記者と、\n食と健康に関心のある生活者"],
  ];
  let y = 1.5;
  items.forEach(([k, v], i) => {
    if (i) s.addShape(pres.shapes.LINE, { x: ML, y: y - 0.22, w: 4.5, h: 0, line: { color: RULE, width: 0.75 } });
    s.addText(k, T({ x: ML, y, w: 4.5, h: 0.32, fontSize: 15, bold: true, color: NAVY }));
    s.addText(v, T({ x: ML, y: y + 0.38, w: 4.5, h: 1.0, fontSize: 20, bold: true, lineSpacing: 30 }));
    y += 1.78;
  });
  const b = browser(s, "top.png", 5.5, 1.45, CW - 4.9, 1280, 805, "トップページのイメージ");
  s.addText("トップページのイメージ（デザイン・記事は仮）", T({ x: 5.5, y: b.imgY + b.h + 0.08, w: 6, h: 0.3, fontSize: 12, color: SUB }));
}

// ---------------------------------------------------------------- 2
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("記事ページのイメージ：明治の研究を紹介する記事", { placeholder: "title" });
  const iw = 7.9, ix = ML;
  const b = browser(s, "article.png", ix, 1.5, iw, 1280, 620, "記事ページのイメージ");
  const k = iw / 2000; // 表示座標(2000px幅)→インチ
  marker(s, 1, ix + 1368 * k, b.imgY + 478 * k);
  marker(s, 2, ix + 1368 * k, b.imgY + 690 * k);
  marker(s, 3, ix + 1425 * k, b.imgY + 215 * k);
  marker(s, 4, ix + 1425 * k, b.imgY + 553 * k);
  s.addText("記事ページのイメージ（デザインは仮）", T({ x: ix, y: b.imgY + b.h + 0.08, w: 6, h: 0.3, fontSize: 12, color: SUB }));

  const pts = [
    "わかったことと、\nまだわからないことを並記",
    "菌株・粒子・実験条件を\n明記する",
    "原著論文と研究者の\n取材窓口へ直接つながる",
    "研究元（明治）と\n運営・協賛関係を明記",
  ];
  const px = 8.95, pw = W - ML - px;
  pts.forEach((t, i) => {
    const y = 1.6 + i * 1.2;
    marker(s, i + 1, px + 0.2, y + 0.22);
    s.addText(t, T({ x: px + 0.55, y, w: pw - 0.55, h: 1.0, fontSize: 18, lineSpacing: 27, objectName: "ポイント" + (i + 1) }));
  });
}

// ---------------------------------------------------------------- 3
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("研究が記事になり、報道・取材につながるまで", { placeholder: "title" });
  const steps = [
    { h: "研究", l: ["明治の研究", "国内外の論文", "公的機関の評価"] },
    { h: "研究会 編集部", l: ["対象・結果・限界を", "読み解き、図解する"], emph: true },
    { h: "サイト", l: ["研究解説", "出典付きの図版", "研究者の取材窓口"] },
    { h: "記者・生活者", l: ["原著を確認し、", "研究元に直接取材"] },
  ];
  const bw = 2.6, gap = (CW - bw * 4) / 3, by = 2.0, bh = 2.2;
  steps.forEach((st, i) => {
    const x = ML + i * (bw + gap);
    s.addText(st.h, T({ x, y: 1.5, w: bw, h: 0.4, fontSize: 18, bold: true, color: NAVY, valign: "bottom", objectName: "工程見出し：" + st.h }));
    s.addText(lines(st.l), { shape: pres.shapes.RECTANGLE, x, y: by, w: bw, h: bh,
      fill: { color: st.emph ? TINT : "FFFFFF" }, line: { color: st.emph ? NAVY : "8C8C8C", width: st.emph ? 1.5 : 0.75 },
      fontFace: GOTHIC, fontSize: 17, color: INK, lineSpacingMultiple: 1.35, valign: "middle", inset: 0.18, objectName: "工程：" + st.h });
    if (i < 3) arrow(s, x + bw + 0.08, by + bh / 2, gap - 0.16, "矢印" + (i + 1));
  });

  // 各記事で示すこと
  const y = 4.75;
  s.addShape(pres.shapes.LINE, { x: ML, y, w: CW, h: 0, line: { color: RULE, width: 0.75 } });
  s.addText("各記事で必ず示すこと", T({ x: ML, y: y + 0.3, w: 5, h: 0.4, fontSize: 18, bold: true, color: NAVY }));
  const must = ["出典（原著・発表日・更新日）", "わかったこと／わからないこと", "研究者の所属・利益相反"];
  const mw = (CW - 0.6) / 3;
  must.forEach((m, i) => s.addText(m, T({ x: ML + i * (mw + 0.3), y: y + 0.9, w: mw, h: 0.8, fontSize: 18, lineSpacing: 27, objectName: "必須項目" + (i + 1) })));
}

// ---------------------------------------------------------------- 4
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("運営体制（案）", { placeholder: "title" });
  const none = { type: "none" }, thin = { type: "solid", pt: 0.75, color: RULE }, strong = { type: "solid", pt: 1.25, color: NAVY };
  const head = ["役割", "担い手（案）", "担当すること"];
  const rows = [
    ["編集の判断", "研究会 編集部\n（外部の科学編集者・既存媒体に依頼）", "記事の採否・表現、\n更新・訂正の最終判断"],
    ["制作・運営", "制作事務局（alma）", "文献収集、原稿・図版制作、\n取材調整、問い合わせ対応"],
    ["専門的な確認", "テーマごとに協力を依頼する研究者", "担当分野の事実確認と取材協力"],
    ["研究元", "株式会社 明治の研究者", "自社研究についての取材対応"],
  ];
  const tbl = [head.map((h) => ({ text: h, options: { bold: true, color: NAVY, fontSize: 15, border: [strong, none, { type: "solid", pt: 0.75, color: "8C8C8C" }, none] } }))];
  rows.forEach((r, i) => {
    const bd = [none, none, i === rows.length - 1 ? strong : thin, none];
    tbl.push([{ text: r[0], options: { bold: true, border: bd } }, { text: r[1], options: { border: bd } }, { text: r[2], options: { border: bd } }]);
  });
  s.addTable(tbl, { x: ML, y: 1.45, w: CW, colW: [2.3, 5.4, CW - 7.7], rowH: [0.45, 0.95, 0.95, 0.7, 0.7],
    fontFace: GOTHIC, fontSize: 18, color: INK, valign: "middle", lineSpacing: 26, margin: [0.04, 0.2, 0.04, 0.04], objectName: "運営体制表" });

  s.addText(lines([
    "体制は提案段階です。編集責任者・協力研究者は、今後ご相談のうえ依頼します。",
    "運営・協賛関係は、サイトの「運営・協賛について」で明示します。示し方は開設前に合意します。",
  ]), T({ x: ML, y: 5.45, w: CW, h: 0.9, fontSize: 16, color: SUB, lineSpacing: 26, objectName: "体制の注記" }));
}

// ---------------------------------------------------------------- 5
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("明治の研究とサイトの関わり", { placeholder: "title" });
  const st = [
    { h: "これまで", t: "明治グループの研究者らが、\nヨーグルトに用いる乳酸菌\n2株の細胞実験の成果を発表", src: "Scientific Reports (2026)" },
    { h: "サイトで", t: "研究者自身が、成果と限界を\n記者・生活者に説明できる場に。\n記者は原著と研究元に\n直接たどり着ける" },
    { h: "これから", t: "記者からの質問を\n研究広報に生かし、\nヒトでの検証が進んだ段階で、\n次の研究発表を検討" },
  ];
  const bw = 3.6, gap = (CW - bw * 3) / 2;
  st.forEach((c, i) => {
    const x = ML + i * (bw + gap);
    s.addText(c.h, T({ x, y: 1.5, w: bw, h: 0.4, fontSize: 20, bold: true, color: NAVY, valign: "bottom" }));
    s.addShape(pres.shapes.LINE, { x, y: 2.0, w: bw, h: 0, line: { color: NAVY, width: 1.25 } });
    const runs = [{ text: c.t, options: c.src ? { breakLine: true } : {} }];
    if (c.src) runs.push({ text: c.src, options: { fontSize: 13, color: SUB } });
    s.addText(runs, T({ x, y: 2.18, w: bw, h: 2.2, fontSize: 17, lineSpacing: 28, objectName: "段階：" + c.h }));
    if (i < 2) arrow(s, x + bw + 0.1, 1.72, gap - 0.2, "矢印" + (i + 1));
  });
  s.addText([
    { text: "サイトでも必ず併記すること", options: { bold: true, color: NAVY, fontSize: 15, breakLine: true } },
    { text: "この研究は、ヒト由来の腸上皮細胞モデルでの結果です。人がヨーグルトを摂取したときの吸収抑制は、この研究では検証していません。", options: { fontSize: 19 } },
  ], { shape: pres.shapes.RECTANGLE, x: ML, y: 4.7, w: CW, h: 1.55, fill: { color: TINT }, line: { color: NAVY, width: 1 },
    fontFace: GOTHIC, color: INK, lineSpacing: 30, valign: "middle", inset: 0.3, objectName: "研究の範囲" });
}

// ---------------------------------------------------------------- 6
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("開設までの進め方と、本日ご相談したいこと", { placeholder: "title" });
  const tl = [
    ["開設準備（初月）", "編集体制と協力研究者を確定。\n創刊記事（基礎解説・研究解説・取材用図版）を準備"],
    ["公開", "創刊特集（体に入る経路と、ヒトで確認されている範囲）\n以降は月2本を目安に更新"],
    ["公開後3か月", "取材・引用の状況を確認し、次の特集を決める"],
  ];
  const lx = ML, lw = 6.9;
  tl.forEach(([k, v], i) => {
    const y = 1.5 + i * 1.6;
    s.addShape(pres.shapes.OVAL, { x: lx, y: y + 0.06, w: 0.26, h: 0.26, fill: { color: i === 0 ? NAVY : "FFFFFF" }, line: { color: NAVY, width: 1.5 } });
    if (i < 2) s.addShape(pres.shapes.LINE, { x: lx + 0.13, y: y + 0.36, w: 0, h: 1.3, line: { color: "8C8C8C", width: 1 } });
    s.addText(k, T({ x: lx + 0.5, y, w: lw - 0.5, h: 0.38, fontSize: 18, bold: true, color: NAVY, valign: "middle" }));
    s.addText(v, T({ x: lx + 0.5, y: y + 0.45, w: lw - 0.5, h: 0.95, fontSize: 17, lineSpacing: 26 }));
  });
  const rx = 8.1, rw = W - ML - rx;
  s.addShape(pres.shapes.RECTANGLE, { x: rx, y: 1.45, w: rw, h: 4.95, fill: { color: TINT }, line: { color: TINT, width: 0.5 }, objectName: "相談事項：地" });
  s.addText("本日ご相談したいこと", T({ x: rx + 0.3, y: 1.7, w: rw - 0.6, h: 0.4, fontSize: 19, bold: true, color: NAVY }));
  const qs = ["サイト名称\n例：ナノプラスチック研究会", "明治の研究の紹介範囲と、\n研究者の取材対応", "運営・協賛関係の\nサイト上での示し方"];
  qs.forEach((q, i) => {
    const y = 2.4 + i * 1.25;
    s.addText(String(i + 1), T({ x: rx + 0.3, y, w: 0.4, h: 0.4, fontSize: 20, bold: true, color: NAVY }));
    s.addText(q, T({ x: rx + 0.75, y, w: rw - 1.05, h: 1.0, fontSize: 18, lineSpacing: 27 }));
  });
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
