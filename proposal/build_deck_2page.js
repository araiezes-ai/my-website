// ナノプラスチック研究会（仮称）企画 — 16:9 2ページ（GPT版の構成をもとに修正）
const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");
const OUT = process.argv[2] || "deck3.pptx";
const IMG = (n) => path.join(__dirname, "mockup_teal", n);

const GOTHIC = "游ゴシック";
const INK = "1F2A27", SUB = "5C6663", RULE = "D3DAD7", TEAL = "2E6B5E", TINT = "EAF3EF";
const THEME = { name: "Research Teal", headFontFace: GOTHIC, bodyFontFace: GOTHIC,
  colors: { dk1: INK, lt1: "FFFFFF", dk2: TEAL, lt2: "F2F5F4", accent1: TEAL, accent2: "5C6663", accent3: "8FA39D",
    accent4: "D3DAD7", accent5: "4E8C7D", accent6: "A9B8B3", hlink: TEAL, folHlink: "5C6663" } };
const W = 13.333, ML = 0.6, CW = W - 2 * ML;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.theme = { headFontFace: GOTHIC, bodyFontFace: GOTHIC };
pres.title = "ナノプラスチック研究会（仮称）企画";

pres.defineSlideMaster({
  title: "PAGE",
  background: { color: "FFFFFF" },
  objects: [
    { line: { x: ML, y: 6.98, w: CW, h: 0, line: { color: RULE, width: 1.5 } } },
    { text: { text: "ナノプラスチック研究会（仮称）企画　｜　関係者会議用", options: { x: ML, y: 7.06, w: 7, h: 0.26, margin: 0, fontFace: GOTHIC, fontSize: 11, color: SUB, valign: "middle" } } },
    { placeholder: { options: { name: "kicker", type: "body", x: ML, y: 0.42, w: 8, h: 0.3, margin: 0, fontFace: GOTHIC, fontSize: 14, bold: true, color: TEAL, valign: "middle" }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: ML, y: 0.78, w: CW, h: 0.62, margin: 0, fontFace: GOTHIC, fontSize: 30, bold: true, color: INK, align: "left", valign: "middle" }, text: "" } },
  ],
  slideNumber: { x: W - ML - 1, y: 7.06, w: 1, h: 0.26, fontFace: GOTHIC, fontSize: 11, bold: true, color: TEAL, align: "right", margin: 0 },
});

const T = (o) => Object.assign({ isTextBox: true, margin: 0, fontFace: GOTHIC, color: INK, fontSize: 17, valign: "top" }, o);

function browser(s, file, x, y, w, pxW, pxH, name) {
  const h = w * pxH / pxW, bar = 0.24;
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: h + bar, fill: { color: "FFFFFF" }, line: { color: "A9B8B3", width: 0.75 }, objectName: name + "：枠" });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: bar, fill: { color: "F0F2F1" }, line: { color: "A9B8B3", width: 0.75 }, objectName: name + "：バー" });
  [0, 1, 2].forEach((i) => s.addShape(pres.shapes.OVAL, { x: x + 0.12 + i * 0.16, y: y + 0.07, w: 0.1, h: 0.1, fill: { color: "C5CFCB" }, line: { color: "C5CFCB", width: 0.5 } }));
  s.addImage({ path: IMG(file), x, y: y + bar, w, h, altText: name, objectName: name });
  return y + bar + h;
}

// ---------------------------------------------------------------- 1
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("専用サイトの役割", { placeholder: "kicker" });
  s.addText("報道のあとも、研究と取材先にたどり着ける", { placeholder: "title" });
  s.addText("明治の研究をはじめ、国内外の研究と専門家の解説、原著へのリンクを継続して更新します。",
    T({ x: ML, y: 1.5, w: CW, h: 0.4, fontSize: 18, color: SUB, valign: "middle" }));

  const bottom = browser(s, "top.png", ML, 2.15, 6.9, 1280, 805, "トップページのイメージ");
  s.addText("トップページのイメージ（デザイン・記事は仮）", T({ x: ML, y: bottom + 0.06, w: 6, h: 0.26, fontSize: 11, color: SUB }));

  const rx = 7.95, rw = W - ML - rx;
  const items = [
    ["暮らしの疑問から入る", "身近な疑問を入口に、研究を紹介", "参考：プラなし生活（lessplasticlife.com）"],
    ["最新研究をひと目で選ぶ", "明治と国内外の新しい研究を一覧に", "参考：Science Portal（科学技術振興機構）"],
    ["健康の話を身近な言葉で伝える", "専門家が分かったことと限界を解説", ""],
  ];
  items.forEach(([h, d, r], i) => {
    const y = 2.2 + i * 1.15;
    s.addText(h, T({ x: rx, y, w: rw, h: 0.36, fontSize: 19, bold: true, color: TEAL, valign: "middle", objectName: "特徴" + (i + 1) }));
    s.addText(d, T({ x: rx, y: y + 0.42, w: rw, h: 0.32, fontSize: 16, valign: "middle" }));
    if (r) s.addText(r, T({ x: rx, y: y + 0.8, w: rw, h: 0.22, fontSize: 11, color: SUB }));
  });
  s.addText([
    { text: "サイト名案　", options: { bold: true, color: TEAL } },
    { text: "ナノプラスチック研究会（仮称）", options: { bold: true, breakLine: true } },
    { text: "創刊特集案", options: { bold: true, color: TEAL, breakLine: true } },
    { text: "体に入る経路と、ヒトで確認されている範囲", options: { bold: true } },
  ], { shape: pres.shapes.RECTANGLE, x: rx, y: 5.6, w: rw, h: 1.15, fill: { color: TINT }, line: { color: TINT, width: 0.5 },
    fontFace: GOTHIC, fontSize: 15, color: INK, lineSpacing: 23, valign: "middle", inset: 0.2, objectName: "サイト名案" });
}

// ---------------------------------------------------------------- 2
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("発信主体と運営のかたち", { placeholder: "kicker" });
  s.addText("「ナノプラスチック研究会」（仮称）が発信主体に", { placeholder: "title" });
  s.addText("研究者や医師に参画を依頼する想定。研究会がテーマを選び、専門家が自分の言葉で解説します。",
    T({ x: ML, y: 1.5, w: CW, h: 0.4, fontSize: 18, color: SUB, valign: "middle" }));

  // 左：研究会が担うこと
  const lx = ML, lw = 5.95, ly = 2.2, lh = 3.75;
  s.addShape(pres.shapes.RECTANGLE, { x: lx, y: ly, w: lw, h: lh, fill: { color: TINT }, line: { color: TINT, width: 0.5 }, objectName: "研究会が担うこと：地" });
  s.addText("研究会が担うこと", T({ x: lx + 0.3, y: ly + 0.22, w: lw - 0.6, h: 0.4, fontSize: 20, bold: true, color: TEAL, valign: "middle" }));
  const roles = [
    ["研究者・医師（参画を依頼）", "原著を読み、分かったことと限界を署名で解説"],
    ["研究会（編集責任者）", "記事の採否・更新を判断。所属と利益相反を明示"],
    ["運営事務局", "文献収集、制作、研究者への取材調整"],
  ];
  roles.forEach(([k, v], i) => {
    const y = ly + 0.85 + i * 0.95;
    s.addText(k, T({ x: lx + 0.3, y, w: lw - 0.6, h: 0.34, fontSize: 17, bold: true, valign: "middle" }));
    s.addText(v, T({ x: lx + 0.3, y: y + 0.38, w: lw - 0.6, h: 0.34, fontSize: 15.5, color: SUB, valign: "middle" }));
  });

  // 右：公開を続けることで残るもの
  const rx = 6.95, rw = W - ML - rx;
  s.addText("公開を続けることで残るもの", T({ x: rx, y: ly + 0.22, w: rw, h: 0.4, fontSize: 20, bold: true, valign: "middle" }));
  const gains = [
    ["報道のための資料", "記者が原著を確かめ、専門家に取材できる"],
    ["AI検索（AIO）との接点", "署名・出典・更新日を備えた解説を公開し、\n検索やAIの回答で参照される機会をつくる"],
    ["明治の研究を知る機会", "乳酸菌と腸の細胞モデルを扱った公表論文を、\n研究の到達点とともに紹介できる"],
  ];
  gains.forEach(([k, v], i) => {
    const y = [3.0, 3.85, 4.95][i];
    s.addText(k, T({ x: rx, y, w: rw, h: 0.34, fontSize: 17, bold: true, color: TEAL, valign: "middle" }));
    s.addText(v, T({ x: rx, y: y + 0.38, w: rw, h: 0.56, fontSize: 15, color: SUB, lineSpacing: 21 }));
  });

  s.addText("設立時に、委員・編集責任者の役割と、委託・資金関係の開示方法を合意。",
    T({ x: ML, y: 6.2, w: CW, h: 0.36, fontSize: 17, bold: true, valign: "middle" }));
  s.addText("参考　Google 検索セントラル「AI 機能とウェブサイト」／乳酸菌研究：Scientific Reports (2026), doi:10.1038/s41598-026-39631-z",
    T({ x: ML, y: 6.62, w: CW, h: 0.26, fontSize: 11, color: SUB, valign: "middle" }));
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
