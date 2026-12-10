// CKDの重症度（共通ゲーム grid）。症例は架空。
// 出典：エビデンスに基づくCKD診療ガイドライン2023（日本腎臓学会、学会公開PDF）で照合（2026-12）：重症度分類はKDIGO 2012を日本人用に改変したもので、
//   G区分（G3a 45〜59、G3b 30〜44、G4 15〜29、G5 15未満）と、緑を基準に黄・オレンジ・赤の順にリスクが上がること。
//   色の配置は KDIGO と同じ（G1〜2×A1 緑、G1〜2×A2・G3a×A1 黄、G1〜2×A3・G3a×A2・G3b×A1 オレンジ、それ以外 赤）。表は画像のためマスごとの色は目視で未照合
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["CKD診療ガイド2024（日本腎臓学会）"] };

export const ckdContent: GridData = {
  rowLabels: ["リスク"],
  colLabels: ["緑", "黄", "オレンジ", "赤"],
  cells: [
    { id: "g", row: 0, col: 0, label: "緑", sub: "基準" },
    { id: "y", row: 0, col: 1, label: "黄" },
    { id: "o", row: 0, col: 2, label: "オレンジ" },
    { id: "r", row: 0, col: 3, label: "赤", sub: "最もリスクが高い" },
  ],
  question: "G区分とA区分から、ヒートマップの色は？",
  treatQuestion: "対応は？",
  treatments: ["かかりつけ医で生活習慣と危険因子を管理", "腎臓専門医に紹介（または連携）"],
  stampAt: 4,
  cases: [
    { ...M, id: "g2a1", who: "62歳 男性・高血圧", signs: ["eGFR 72（G2）", "尿アルブミン/Cr比 18 mg/gCr（A1）"], cell: "g", treatment: 0,
      explanation: "G2×A1は緑（リスクの基準）。eGFR 60以上で蛋白尿がなければ、CKDとはいわない（ほかの腎障害がなければ）。" },
    { ...M, id: "g3aa1", who: "70歳 女性", signs: ["eGFR 52（G3a）", "尿蛋白/Cr比 0.08 g/gCr（A1）"], cell: "y", treatment: 0,
      explanation: "G3a×A1は黄。eGFR 60未満が3か月以上続けばCKD。" },
    { ...M, id: "g2a2", who: "58歳 男性・糖尿病", signs: ["eGFR 80（G2）", "尿アルブミン/Cr比 120 mg/gCr（A2）"], cell: "y", treatment: 0,
      explanation: "G2×A2は黄。糖尿病では尿アルブミンで区分する（30〜299がA2）。血糖・血圧の管理、SGLT2阻害薬など。" },
    { ...M, id: "g3ba1", who: "75歳 男性", signs: ["eGFR 38（G3b）", "尿蛋白/Cr比 0.10 g/gCr（A1）"], cell: "o", treatment: 1,
      explanation: "G3b×A1はオレンジ。腎臓専門医への紹介の目安は年齢で変わり、40歳未満はeGFR 60未満、40〜69歳は45未満、70歳以上は40未満。" },
    { ...M, id: "g1a3", who: "35歳 女性・IgA腎症", signs: ["eGFR 95（G1）", "尿蛋白/Cr比 0.8 g/gCr（A3）"], cell: "o", treatment: 1,
      explanation: "G1×A3はオレンジ。腎機能が保たれていても高度の蛋白尿（0.50 g/gCr以上）は専門医へ。" },
    { ...M, id: "g4", who: "80歳 女性", signs: ["eGFR 22（G4）", "尿蛋白/Cr比 0.3 g/gCr（A2）"], cell: "r", treatment: 1,
      explanation: "G4は蛋白尿の程度にかかわらず赤。腎代替療法（透析・移植）の説明を始める時期。" },
    { ...M, id: "g3aa3", who: "66歳 男性・糖尿病", signs: ["eGFR 48（G3a）", "尿アルブミン/Cr比 650 mg/gCr（A3）"], cell: "r", treatment: 1,
      explanation: "G3a×A3は赤。" },
  ],
};
