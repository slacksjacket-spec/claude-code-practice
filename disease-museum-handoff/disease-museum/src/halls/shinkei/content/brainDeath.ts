// 法的脳死判定（共通ゲーム criteria）。症例は架空。
// 出典：臓器の移植に関する法律施行規則 第2条（e-Govの原文で照合、2026-12）、臓器の移植に関する法律 第6条
import type { CriteriaData } from "../../../engine/games/criteria.schema";

const M = { review: "draft" as const, sources: ["臓器の移植に関する法律施行規則 第2条 https://laws.e-gov.go.jp/law/409M50000100078", "臓器の移植に関する法律 第6条"] };
const it = (text: string, counts: boolean) => ({ text, counts });
const OPTS = ["判定の項目を満たす（6時間以上あけて2回目）", "判定の対象から除く（除外例）", "判定を行ってはならない／項目を満たさない"];

export const brainDeathContent: CriteriaData = {
  stampAt: 3,
  cases: [
    { ...M, id: "ok", who: "45歳 男性 くも膜下出血", criteria: "法的脳死判定の項目",
      items: [it("JCS 300・GCS 3（深昏睡）", true), it("瞳孔 左右とも5 mmで固定", true), it("対光・角膜・咳反射など脳幹反射がすべてない", true), it("平坦脳波", true), it("足の裏をこすると下肢が曲がる（脊髄反射）", false)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "深昏睡、瞳孔固定（左右4 mm以上）、脳幹反射7つの消失、平坦脳波、自発呼吸の消失（無呼吸テストは最後）。脊髄反射は残っていてよい。6時間以上（6歳未満は24時間以上）あけてもう一度確認する。" },
    { ...M, id: "drug", who: "30歳 女性 睡眠薬を大量に服用", criteria: "法的脳死判定の項目",
      items: [it("JCS 300・GCS 3", true), it("自発呼吸がない", true), it("平坦脳波", true), it("血中から睡眠薬が検出された", false)],
      question: "判断は？", options: OPTS, answer: 1,
      explanation: "急性薬物中毒による深昏睡は判定の対象外。ほかに、深部体温32℃未満（6歳未満は35℃未満）、代謝・内分泌障害、生後12週未満も除く。" },
    { ...M, id: "rigid", who: "52歳 男性 頭部外傷", criteria: "法的脳死判定の項目",
      items: [it("JCS 300・GCS 3", true), it("瞳孔 左右とも6 mmで固定", true), it("首のあたりを刺激すると四肢が伸展・内旋する（除脳硬直）", false), it("自発呼吸がない", true)],
      question: "判断は？", options: OPTS, answer: 2,
      explanation: "自発運動、除脳硬直、除皮質硬直、けいれんがあれば判定を行ってはならない。脳幹の機能が残っている。" },
    { ...M, id: "pupil", who: "60歳 女性 脳出血", criteria: "法的脳死判定の項目",
      items: [it("JCS 300・GCS 3", true), it("瞳孔 左右とも3 mm", false), it("平坦脳波", true), it("深部体温 36.2℃", false)],
      question: "判断は？", options: OPTS, answer: 2,
      explanation: "瞳孔は左右とも4 mm以上で固定していることが必要。3 mmでは項目を満たさない。深部体温36℃台は除外の条件（32℃未満）に当たらない。" },
  ],
};
