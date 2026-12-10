// 市中肺炎の重症度 A-DROP（ScoreAttack）。値は毎回生成。
// 出典：成人肺炎診療ガイドライン2024（日本呼吸器学会、学会公開PDF）の原文で照合（2026-12）。年齢 男70/女75、BUN 21以上か脱水、SpO₂ 90%以下、意識変容、収縮期90以下。
//   軽症0・中等症1〜2・重症3・超重症4〜5（敗血症性ショックなら1項目でも超重症）。治療の場は2024年版で、重症〜超重症はICUに準じた管理を考慮
import type { ExhibitOf } from "../../../engine/schema";

const g = (min: number, max: number, digits = 0) => ({ min, max, digits });

export const adropContent: ExhibitOf<"ScoreAttack">["data"] = {
  scoreName: "A-DROP",
  instructions: "当てはまる項目をタップ → 重症度を判定",
  timeLimitSec: 30,
  stampAt: 2,
  positiveRate: 0.35,
  severeAt: 3,
  items: [
    { name: "Age（年齢）", positive: { gen: g(76, 92), display: "男性 {v}歳" }, negative: { gen: g(35, 68), display: "男性 {v}歳" } },
    { name: "Dehydration（BUN）", positive: { gen: g(21, 45), display: "BUN {v} mg/dL" }, negative: { gen: g(8, 19), display: "BUN {v} mg/dL" } },
    { name: "Respiration（SpO₂）", positive: { gen: g(82, 90), display: "SpO₂ {v}%" }, negative: { gen: g(93, 99), display: "SpO₂ {v}%" } },
    { name: "Orientation（意識）", positive: { gen: g(1, 3), display: "意識障害（JCS {v}）" }, negative: { gen: g(0, 0), display: "意識清明" } },
    { name: "Pressure（収縮期血圧）", positive: { gen: g(70, 90), display: "{v}/50 mmHg" }, negative: { gen: g(108, 150), display: "{v}/70 mmHg" } },
  ],
  explanation: "A-DROPは5項目で各1点。0点は軽症、1〜2点は中等症、3点は重症、4〜5点は超重症（敗血症性ショックがあれば1項目でも超重症）。成人肺炎診療ガイドライン2024では、軽症〜中等症は外来も選択肢、中等症〜重症は一般病棟、重症〜超重症はICUかそれに準じる病室での管理を考える。このゲームでは3点以上を「重症」とする。",
  missQuestion: { q: "A-DROPで「重症」とするのは何点以上？", opts: ["2点以上", "3点以上", "4点以上"], ans: "3点以上" },
};
