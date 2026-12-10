// アナフィラキシーの診断基準（共通ゲーム criteria）。症例は架空。
// 出典：日本アレルギー学会 アナフィラキシーガイドライン2022（2026年改訂版）の原文で照合（2026-12）。
//   基準1＝急速な皮膚・粘膜症状＋（A 重度の呼吸器症状、B 血圧低下・臓器不全、C 重度の消化器症状）の少なくとも1つ
//   基準2＝既知・ほぼ確実なアレルゲンへの曝露後、皮膚症状がなくても血圧低下・気管支攣縮・喉頭症状が急速に
//   血圧低下：成人は収縮期90未満、乳児〜10歳は 70＋2×年齢 未満、またはベースから30%超の低下
import type { CriteriaData } from "../../../engine/games/criteria.schema";

const M = { review: "draft" as const, sources: ["日本アレルギー学会 アナフィラキシーガイドライン2022（2026年改訂版）https://www.jsaweb.jp/uploads/files/Web_AnGL20261030.pdf"] };
const it = (text: string, counts: boolean) => ({ text, counts });
const OPTS = ["アナフィラキシー（基準1：皮膚症状＋もう1つ）", "アナフィラキシー（基準2：既知のアレルゲン＋血圧低下・気道症状）", "基準を満たさない（経過観察）"];

export const anaphylaxisContent: CriteriaData = {
  stampAt: 3,
  cases: [
    { ...M, id: "drug", who: "45歳 男性 抗菌薬の点滴開始10分後", criteria: "診断基準に入る所見",
      items: [it("全身に蕁麻疹が出てきた", true), it("呼気性喘鳴と息苦しさ", true), it("SpO2 90%", true), it("体温 37.2℃", false)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "急速な皮膚症状＋重度の呼吸器症状で基準1。点滴を止め、アドレナリン0.01 mg/kg（成人最大0.5 mg）を大腿中央の前外側に筋注。" },
    { ...M, id: "peanut", who: "8歳 ピーナッツアレルギーと分かっている子", criteria: "診断基準に入る所見",
      items: [it("誤ってピーナッツ入りの菓子を食べた", true), it("15分後に収縮期血圧 76 mmHg", true), it("皮膚症状はない", false)],
      question: "判断は？", options: OPTS, answer: 1,
      explanation: "既知のアレルゲンに曝露したあとの血圧低下は、皮膚症状がなくても基準2。10歳以下の血圧低下は収縮期 70＋2×年齢（8歳なら86）未満。" },
    { ...M, id: "bee", who: "60歳 女性 ハチに刺された", criteria: "診断基準に入る所見",
      items: [it("全身が赤く、かゆい", true), it("ふらついて座り込んだ。収縮期血圧 82 mmHg", true), it("刺された場所が腫れて痛い", false)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "急速な皮膚症状＋血圧低下（成人は収縮期90未満）で基準1。局所の腫れは診断基準に入らない。" },
    { ...M, id: "urt", who: "30歳 男性 エビを食べた後", criteria: "診断基準に入る所見",
      items: [it("体幹に蕁麻疹", true), it("血圧 124/72、呼吸音は清", false), it("腹痛・嘔吐なし", false)],
      question: "判断は？", options: OPTS, answer: 2,
      explanation: "皮膚症状だけで、呼吸器・循環器・重い消化器症状がなければ基準を満たさない。ただし急に悪化しうるので観察を続ける。二相性反応は最初の反応後6〜12時間以内に約半数が出る。" },
  ],
};
