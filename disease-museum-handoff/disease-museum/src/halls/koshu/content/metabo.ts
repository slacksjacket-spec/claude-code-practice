// 特定保健指導の階層化（共通ゲーム criteria）。症例は架空。
// 出典：厚生労働省「標準的な健診・保健指導プログラム（令和6年度版）」第3章 ステップ1〜4 の原文で照合（2026-12）
import type { CriteriaData } from "../../../engine/games/criteria.schema";

const M = { review: "draft" as const, sources: ["厚生労働省 標準的な健診・保健指導プログラム（令和6年度版）https://www.mhlw.go.jp/content/10900000/001231390.pdf"] };
const it = (text: string, counts: boolean) => ({ text, counts });
const OPTS = ["積極的支援", "動機付け支援", "情報提供", "特定保健指導の対象外（服薬中）"];

export const metaboContent: CriteriaData = {
  stampAt: 3,
  cases: [
    { ...M, id: "m50", who: "50歳 男性 腹囲 92 cm", criteria: "追加リスクに数えるもの",
      items: [it("血圧 138/82 mmHg", true), it("空腹時中性脂肪 180 mg/dL", true), it("HbA1c 5.4%", false), it("喫煙あり", true)],
      question: "保健指導のレベルは？", options: OPTS, answer: 0,
      explanation: "腹囲 男85・女90以上は(1)。血圧（130/85以上）・脂質の2つに、ほかのリスクがあるので喫煙も数えて3。(1)で2以上は積極的支援。" },
    { ...M, id: "f55", who: "55歳 女性 腹囲 86 cm・BMI 26", criteria: "追加リスクに数えるもの",
      items: [it("血圧 132/80 mmHg", true), it("HDL 45 mg/dL", false), it("空腹時血糖 104 mg/dL", true), it("喫煙なし", false)],
      question: "保健指導のレベルは？", options: OPTS, answer: 1,
      explanation: "女性で腹囲90未満でもBMI 25以上なら(2)。(2)は基準が厳しく、3以上で積極的、1〜2で動機付け。ここは血圧と血糖の2つで動機付け支援。" },
    { ...M, id: "m68", who: "68歳 男性 腹囲 95 cm", criteria: "追加リスクに数えるもの",
      items: [it("血圧 142/88 mmHg", true), it("HbA1c 5.8%", true), it("中性脂肪 120 mg/dL", false), it("喫煙なし", false)],
      question: "保健指導のレベルは？", options: OPTS, answer: 1,
      explanation: "(1)で2つなら本来は積極的支援。だが65〜74歳は積極的支援に当たっても動機付け支援にする（ステップ4）。" },
    { ...M, id: "med", who: "58歳 男性 腹囲 90 cm", criteria: "追加リスクに数えるもの",
      items: [it("血圧 128/78 mmHg（降圧薬を服用中）", false), it("空腹時中性脂肪 170 mg/dL", true), it("空腹時血糖 98 mg/dL", false), it("喫煙あり", true)],
      question: "保健指導のレベルは？", options: OPTS, answer: 3,
      explanation: "降圧薬・脂質異常症薬・糖尿病薬を服用中の人は特定保健指導の対象にならない（医療機関で管理）。リスクの数え方だけ見れば、脂質と喫煙の2つ。" },
  ],
};
