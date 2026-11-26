// ナノプラスチック情報サイト開設案 — A4横 2ページ
const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const OUT = process.argv[2] || "deck.pptx";

// ---- tokens -------------------------------------------------------------
const MINCHO = "游明朝";
const GOTHIC = "游ゴシック";
const INK = "1F1F1F";     // 本文
const SUB = "5A5A5A";     // 補足
const RULE = "C8C8C8";    // 細罫
const NAVY = "1E3256";    // 差し色（濃紺）
const TINT = "EEF1F6";    // 濃紺のごく薄い地（編集部ボックスのみ）

const THEME = {
  name: "Editorial Navy",
  headFontFace: MINCHO,
  bodyFontFace: GOTHIC,
  colors: {
    dk1: INK, lt1: "FFFFFF", dk2: NAVY, lt2: "F2F2F2",
    accent1: NAVY, accent2: "5A5A5A", accent3: "8C8C8C", accent4: "C8C8C8",
    accent5: "3D5A80", accent6: "A6A6A6", hlink: NAVY, folHlink: "5A5A5A",
  },
};

const W = 11.693, H = 8.268;   // A4 landscape
const ML = 0.6, CW = W - ML * 2;

const pres = new pptxgen();
pres.defineLayout({ name: "A4_LANDSCAPE", width: W, height: H });
pres.layout = "A4_LANDSCAPE";
pres.theme = { headFontFace: MINCHO, bodyFontFace: GOTHIC };
pres.title = "ナノプラスチック情報サイト 開設案";
pres.subject = "企画検討資料";
pres.author = "制作事務局";

// ---- layout (frame) -----------------------------------------------------
pres.defineSlideMaster({
  title: "PAGE",
  background: { color: "FFFFFF" },
  objects: [
    { line: { x: ML, y: 1.06, w: CW, h: 0, line: { color: RULE, width: 0.75 } } },
    { text: { text: "関係者会議用｜企画検討資料", options: {
      x: ML, y: 7.86, w: 5, h: 0.24, margin: 0, fontFace: GOTHIC, fontSize: 9, color: SUB, valign: "middle" } } },
    { text: { text: "2026年11月26日", options: {
      x: W - ML - 3, y: 0.62, w: 3, h: 0.3, margin: 0, fontFace: GOTHIC, fontSize: 10, color: SUB, align: "right", valign: "bottom" } } },
    { placeholder: { options: {
      name: "title", type: "title", x: ML, y: 0.44, w: 8.0, h: 0.5, margin: 0,
      fontFace: MINCHO, fontSize: 24, bold: true, color: INK, align: "left", valign: "bottom" },
      text: "" } },
  ],
  slideNumber: { x: W - ML - 1, y: 7.86, w: 1, h: 0.24, fontFace: GOTHIC, fontSize: 9, color: SUB, align: "right", margin: 0 },
});

// ---- helpers ------------------------------------------------------------
const txt = (o) => Object.assign({ isTextBox: true, margin: 0, fontFace: GOTHIC, color: INK, fontSize: 12, valign: "top" }, o);

function sectionLabel(slide, text, y, w = 6) {
  slide.addText(text, txt({ x: ML, y, w, h: 0.28, fontSize: 13, bold: true, color: NAVY, valign: "middle", objectName: "見出し：" + text }));
}

const none = { type: "none" };
const thin = { type: "solid", pt: 0.5, color: RULE };
const strong = { type: "solid", pt: 1, color: NAVY };
// [top, right, bottom, left]
const cellBorder = (first, last) => [first ? strong : none, none, last ? strong : thin, none];

// =========================================================================
// PAGE 1
// =========================================================================
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("ナノプラスチック情報サイト 開設案", { placeholder: "title" });

  // 企画趣旨（2行）
  s.addText([
    { text: "海外で公表されるナノプラスチック研究を、日本の記者や生活者が継続して読める専門サイトを開設する。", options: { breakLine: true } },
    { text: "各記事から原著と専門家にたどり着けるようにし、報道や取材の入口をつくる。" },
  ], txt({ x: ML, y: 1.24, w: CW, h: 0.62, fontSize: 13.5, lineSpacing: 23, objectName: "企画趣旨" }));

  // サイトの概要
  sectionLabel(s, "サイトの概要", 2.06);
  const rows = [
    ["サイト名（仮称）", "ナノプラスチック・リポート"],
    ["発信名義（仮称）", "ナノプラスチック・リポート編集部"],
    ["主な読者", "テレビ・新聞・ウェブ媒体の記者、食と健康に関心のある生活者"],
    ["創刊特集案", "「体に入ったナノプラスチックは、どこまで届くのか」"],
    ["更新案", "既存の報道資料を創刊特集に再編集し、以降は月2本を目安に更新"],
  ];
  s.addTable(rows.map((r, i) => {
    const b = cellBorder(i === 0, i === rows.length - 1);
    return [
      { text: r[0], options: { bold: true, color: SUB, border: b } },
      { text: r[1], options: { color: INK, border: b, bold: i === 0 } },
    ];
  }), {
    x: ML, y: 2.4, w: CW, colW: [2.1, CW - 2.1], rowH: 0.34,
    fontFace: GOTHIC, fontSize: 12, valign: "middle", margin: [0, 0.08, 0, 0.02],
    objectName: "サイトの概要表",
  });

  // 図：情報が記事になり、取材に使われるまで
  sectionLabel(s, "情報が記事になり、取材に使われるまで", 4.34, 7);
  const bw = 3.05, gap = (CW - bw * 3) / 2;
  const by = 5.0, bh = 1.08;
  const cols = [
    { head: "情報源", lines: ["海外の原著論文", "WHOなどの公的資料", "国内専門家への取材"], emph: false },
    { head: "編集部", lines: ["研究対象・結果・限界を読み解き、", "日本語で要約・図解する"], emph: true },
    { head: "サイトで読めるもの", lines: ["研究解説", "出典付き図版", "専門家への取材窓口"], emph: false },
  ];
  cols.forEach((c, i) => {
    const x = ML + i * (bw + gap);
    s.addText(c.head, txt({ x, y: 4.7, w: bw, h: 0.26, fontSize: 12, bold: true, color: NAVY, valign: "bottom", objectName: "図見出し：" + c.head }));
    s.addText(c.lines.map((t, k) => ({ text: t, options: { breakLine: k < c.lines.length - 1 } })), {
      shape: pres.shapes.RECTANGLE, x, y: by, w: bw, h: bh,
      fill: { color: c.emph ? TINT : "FFFFFF" },
      line: { color: c.emph ? NAVY : "9A9A9A", width: c.emph ? 1.25 : 0.75 },
      fontFace: GOTHIC, fontSize: 12, color: INK, lineSpacingMultiple: 1.3, valign: "middle",
      inset: 0.16, objectName: "図ボックス：" + c.head,
    });
    if (i < 2) {
      s.addShape(pres.shapes.LINE, {
        x: x + bw + 0.12, y: by + bh / 2, w: gap - 0.24, h: 0,
        line: { color: NAVY, width: 1.5, endArrowType: "triangle" }, objectName: "矢印" + (i + 1),
      });
    }
  });

  // 記事見出しの例（記事ページの体裁で）
  const hy = 6.32;
  s.addShape(pres.shapes.LINE, { x: ML, y: hy, w: CW, h: 0, line: { color: RULE, width: 0.75 }, objectName: "罫線：見出し例" });
  s.addText("記事見出しの例", txt({ x: ML, y: hy + 0.14, w: 1.6, h: 0.26, fontSize: 11, bold: true, color: SUB, objectName: "ラベル：見出し例" }));
  const ax = 2.3, aw = 5.95;
  s.addText("初めての方へ　｜　研究を読む", txt({ x: ax, y: hy + 0.14, w: aw, h: 0.24, fontSize: 10.5, bold: true, color: NAVY, objectName: "見出し例：カテゴリ" }));
  s.addText("「血液から検出」とは、何を測ったということか", txt({ x: ax, y: hy + 0.42, w: aw, h: 0.42, fontFace: MINCHO, fontSize: 19, bold: true, valign: "middle", objectName: "見出し例：見出し" }));
  s.addText("どの検体を、どの方法で調べたのか。原著に戻り、\nわかったことと、まだわからないことを分けて整理する。",
    txt({ x: ax, y: hy + 0.9, w: aw, h: 0.48, fontSize: 11, color: SUB, lineSpacing: 17, objectName: "見出し例：リード" }));
  s.addText([
    { text: "見出しが示す編集方針", options: { bold: true, color: INK, breakLine: true } },
    { text: "検出と健康への影響を分けて書く。", options: { breakLine: true } },
    { text: "各記事に原著・発表日・更新日と、", options: { breakLine: true } },
    { text: "協力研究者の所属・利益相反を明記。" },
  ], txt({ x: 8.4, y: hy + 0.14, w: W - ML - 8.4, h: 1.24, fontSize: 10.5, color: SUB, lineSpacing: 16.5, objectName: "見出し例：編集方針" }));
}

// =========================================================================
// PAGE 2
// =========================================================================
{
  const s = pres.addSlide({ masterName: "PAGE" });
  s.addText("編集体制と明治にとっての意義", { placeholder: "title" });

  sectionLabel(s, "編集体制（案）", 1.24);
  const head = ["役割", "担い手（案）", "担当すること"];
  const body = [
    ["発信・編集判断", "外部の科学編集者または既存媒体を\n責任者候補とする編集部", "記事の採否、表現、更新・訂正の最終判断"],
    ["制作・運営", "制作事務局（alma）", "文献収集、原稿・図版制作、\n専門家への取材調整、問い合わせ対応"],
    ["専門的な確認", "テーマごとに協力を依頼する研究者", "担当分野の事実確認と取材協力"],
  ];
  const colW = [2.1, 3.9, CW - 6.0];
  const hb = [strong, none, { type: "solid", pt: 0.75, color: "8C8C8C" }, none];
  const tbl = [head.map((h) => ({ text: h, options: { bold: true, color: NAVY, fontSize: 11, border: hb, valign: "bottom" } }))];
  body.forEach((r, i) => {
    const b = [none, none, i === body.length - 1 ? strong : thin, none];
    tbl.push([
      { text: r[0], options: { bold: true, border: b } },
      { text: r[1], options: { border: b } },
      { text: r[2], options: { border: b } },
    ]);
  });
  s.addTable(tbl, {
    x: ML, y: 1.58, w: CW, colW, rowH: [0.32, 0.58, 0.58, 0.58],
    fontFace: GOTHIC, fontSize: 12, color: INK, valign: "middle", lineSpacing: 18,
    margin: [0.04, 0.16, 0.04, 0.02], objectName: "編集体制表",
  });

  s.addText([
    { text: "・体制は提案段階であり、編集責任者・協力研究者はいずれも未確定。今後、候補に打診する。", options: { breakLine: true } },
    { text: "・明治・almaはいずれもサイトの発信名義に置かない。協力研究者の所属と利益相反は各記事に明記する。", options: { breakLine: true } },
    { text: "・サイトの委託・資金関係を、運営概要や該当記事でどう説明するかは、開設前の合意事項とする。" },
  ], txt({ x: ML, y: 3.78, w: CW, h: 0.78, fontSize: 11, color: SUB, lineSpacing: 17, objectName: "体制の注記" }));

  // 明治にとっての意義
  const my = 4.78;
  sectionLabel(s, "明治にとっての意義", my, 2.4);
  s.addText("社内で想定する事業上の位置づけ。公開サイトの記事は編集部が選定し、明治の研究を優先して扱うことを前提としない。",
    txt({ x: 2.75, y: my, w: W - ML - 2.75, h: 0.28, fontSize: 10.5, color: SUB, valign: "middle", objectName: "意義の位置づけ" }));

  const sig = [
    ["現在の接点", [
      { text: "明治グループの研究者らは、ヨーグルト製造に用いる乳酸菌2株について、ヒト由来の腸上皮細胞モデルで、ポリスチレン製ナノ粒子の取り込みと透過が抑えられたと報告している。", options: { breakLine: true } },
      { text: "人がヨーグルトを摂取したときの吸収抑制は、この研究では検証していない。", options: { bold: true, breakLine: true } },
      { text: "出典：Scientific Reports (2026)　DOI: 10.1038/s41598-026-39631-z", options: { fontSize: 10, color: SUB } },
    ]],
    ["期待される取材機会", [
      { text: "「腸で何が起きるのか」に関心を持った記者が、公開論文を読み、研究元に直接取材できる。\n明治の研究者が、成果と限界を自ら説明する機会につながる。" },
    ]],
    ["今後の検討", [
      { text: "記者からの質問を研究広報に生かし、将来、食品を用いたヒトでの検証が進んだ段階で、\n次の研究発表や商品開発を検討する。" },
    ]],
  ];
  s.addTable(sig.map((r, i) => {
    const b = [i === 0 ? strong : none, none, i === sig.length - 1 ? strong : thin, none];
    return [
      { text: r[0], options: { bold: true, color: INK, border: b, valign: "top" } },
      { text: r[1], options: { border: b, valign: "top" } },
    ];
  }), {
    x: ML, y: my + 0.38, w: CW, colW: [2.1, CW - 2.1], rowH: [1.18, 0.66, 0.66],
    fontFace: GOTHIC, fontSize: 12, color: INK, lineSpacing: 19,
    margin: [0.09, 0.08, 0.06, 0.02], objectName: "明治にとっての意義表",
  });
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
