// 妊娠中の糖代謝異常（共通ゲーム criteria）。症例は架空。
// 出典：日本糖尿病・妊娠学会と日本糖尿病学会の統一基準（2015）。妊娠糖尿病は75gOGTTで空腹時92・1時間180・2時間153のうち1点以上。数値は二次資料で照合（2026-12）
import type { CriteriaData } from "../../../engine/games/criteria.schema";

const M = { review: "draft" as const, sources: ["妊娠中の糖代謝異常と診断基準の統一化について（日本糖尿病・妊娠学会、2015）", "糖尿病診療ガイドライン2024 第17章 妊婦の糖代謝異常（日本糖尿病学会）"] };
const it = (text: string, counts: boolean) => ({ text, counts });
const OPTS = ["妊娠糖尿病", "妊娠中の明らかな糖尿病", "正常"];

export const gdmContent: CriteriaData = {
  stampAt: 3,
  cases: [
    { ...M, id: "gdm1", who: "妊娠26週 32歳", criteria: "75gOGTTで基準を超えた値",
      items: [it("空腹時 88 mg/dL", false), it("1時間値 192 mg/dL", true), it("2時間値 148 mg/dL", false)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "1点以上（1時間値180以上）で妊娠糖尿病。3点とも基準未満なら正常。妊娠24〜28週に全妊婦をスクリーニングする。まず食事療法、足りなければインスリン（経口薬は原則使わない）。" },
    { ...M, id: "gdm2", who: "妊娠25週 36歳", criteria: "75gOGTTで基準を超えた値",
      items: [it("空腹時 95 mg/dL", true), it("1時間値 170 mg/dL", false), it("2時間値 156 mg/dL", true)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "空腹時92以上と2時間値153以上の2点。1点でもあれば妊娠糖尿病。" },
    { ...M, id: "overt", who: "妊娠12週 38歳", criteria: "明らかな糖尿病の基準に当てはまる所見",
      items: [it("空腹時血糖 132 mg/dL", true), it("HbA1c 6.8%", true), it("尿糖 陽性", false)],
      question: "判断は？", options: OPTS, answer: 1,
      explanation: "空腹時126以上またはHbA1c 6.5%以上（どちらか1つで足りる）なら妊娠中の明らかな糖尿病（妊娠前から見逃されていた糖尿病）。尿糖は妊娠中は出やすいので診断に使わない。" },
  ],
};
