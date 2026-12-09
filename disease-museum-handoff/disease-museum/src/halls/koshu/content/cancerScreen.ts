// 市町村のがん検診（共通ゲーム grid）。症例は架空。
// 出典：厚生労働省「がん予防重点健康教育及びがん検診実施のための指針」令和8年10月7日一部改正の原文で照合（2026-12）。
//   改正で大腸がん検診の便潜血は免疫法2日法→1日法。肺がん検診の項目は質問と胸部X線
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["厚生労働省 がん予防重点健康教育及びがん検診実施のための指針（令和8年10月7日一部改正）https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000059490.html"] };

export const cancerScreenContent: GridData = {
  rowLabels: ["画像", "検体"],
  colLabels: ["A", "B", "C"],
  cells: [
    { id: "gastric", row: 0, col: 0, label: "胃X線か胃内視鏡" },
    { id: "cxr", row: 0, col: 1, label: "胸部X線" },
    { id: "mmg", row: 0, col: 2, label: "マンモグラフィ" },
    { id: "fit", row: 1, col: 0, label: "便潜血", sub: "免疫法1日法" },
    { id: "cyto", row: 1, col: 1, label: "子宮頸部細胞診" },
    { id: "hpv", row: 1, col: 2, label: "HPV検査単独法" },
  ],
  question: "検診の方法は？",
  treatQuestion: "対象と間隔は？",
  treatments: ["40歳以上・毎年", "40歳以上・2年に1回", "50歳以上・2年に1回", "20歳以上・2年に1回", "30歳以上・5年に1回"],
  stampAt: 5,
  cases: [
    { ...M, id: "st", who: "胃がん検診", signs: ["市町村の検診", "受けるのは52歳の男性"], cell: "gastric", treatment: 2,
      explanation: "50歳以上、2年に1回。胃X線か胃内視鏡のどちらかを選ぶ。胃X線は当分の間、40歳以上・年1回でもよい。" },
    { ...M, id: "co", who: "大腸がん検診", signs: ["市町村の検診", "受けるのは45歳の女性"], cell: "fit", treatment: 0,
      explanation: "40歳以上、毎年。便潜血は2026年10月の改正で免疫法1日法になった（それまでは2日法）。陽性なら全大腸内視鏡で精密検査。" },
    { ...M, id: "lu", who: "肺がん検診", signs: ["市町村の検診", "受けるのは60歳の男性"], cell: "cxr", treatment: 0,
      explanation: "40歳以上、毎年。質問（喫煙歴・職歴・血痰）と胸部X線。" },
    { ...M, id: "br", who: "乳がん検診", signs: ["市町村の検診", "受けるのは48歳の女性"], cell: "mmg", treatment: 1,
      explanation: "40歳以上の女性、2年に1回、マンモグラフィ。視触診は推奨しない（やるならマンモと併せて）。" },
    { ...M, id: "cx", who: "子宮頸がん検診", signs: ["市町村の検診", "受けるのは23歳の女性"], cell: "cyto", treatment: 3,
      explanation: "細胞診なら20歳以上の女性、2年に1回。問診・視診・細胞診・内診。" },
    { ...M, id: "hpv", who: "子宮頸がん検診（新しい方式）", signs: ["市町村がHPV検査単独法を導入", "受けるのは35歳の女性"], cell: "hpv", treatment: 4,
      explanation: "HPV検査単独法は30歳以上、原則5年に1回。陽性なら同じ検体で細胞診（トリアージ）、それも陰性なら翌年度に追跡検査。" },
  ],
};
