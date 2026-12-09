// 関節リウマチの2010年ACR/EULAR分類基準（共通ゲーム criteria）。症例は架空。
// 出典：Aletaha D et al. Arthritis Rheum 2010;62:2569（関節・血清・急性期反応・持続期間の4領域、10点中6点以上でRA）。
//   点数は二次資料と照合（2026-12）。朝のこわばり・リウマトイド結節・X線は2010年基準の点数に入らない
import type { CriteriaData } from "../../../engine/games/criteria.schema";

const M = { review: "draft" as const, sources: ["Aletaha D, et al. 2010 Rheumatoid arthritis classification criteria. Arthritis Rheum 2010;62:2569-81", "関節リウマチ診療ガイドライン2024（日本リウマチ学会）"] };
const it = (text: string, counts: boolean) => ({ text, counts });
const OPTS = ["関節リウマチと分類（6点以上）", "まだ分類できない（6点未満）"];

export const raContent: CriteriaData = {
  stampAt: 3,
  cases: [
    { ...M, id: "ra7", who: "45歳 女性 両手のこわばり", criteria: "2010年分類基準で点数がつく所見",
      items: [it("手指の小関節5か所が腫れている", true), it("抗CCP抗体 高値陽性（基準上限の3倍超）", true), it("CRP 上昇", true), it("症状が8週間続く", true), it("朝のこわばり 1時間", false)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "小関節4〜10か所 3点＋抗CCP抗体高値 3点＋CRP上昇 1点＋6週以上 1点＝8点で6点以上。朝のこわばりは1987年基準の項目で、2010年基準の点数には入らない。" },
    { ...M, id: "ra5", who: "38歳 女性 手首と指の痛み", criteria: "2010年分類基準で点数がつく所見",
      items: [it("小関節2か所が腫れている", true), it("リウマトイド因子 低値陽性（3倍以下）", true), it("症状が3週間", false), it("CRP・赤沈 正常", false)],
      question: "判断は？", options: OPTS, answer: 1,
      explanation: "小関節1〜3か所 2点＋RF低値陽性 2点＝4点。6週未満で急性期反応も正常なので6点に届かない。経過を見て再評価（その間に治療を始めることはある）。" },
    { ...M, id: "ra6", who: "60歳 男性 膝と指の腫れ", criteria: "2010年分類基準で点数がつく所見",
      items: [it("小関節を含む11か所以上が腫れている", true), it("RF・抗CCP抗体 ともに陰性", false), it("赤沈 亢進", true), it("症状が10週間続く", true), it("肘の皮下にリウマトイド結節", false)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "11か所以上（小関節を1つ以上含む）5点＋赤沈亢進 1点＋6週以上 1点＝7点。血清が陰性でも分類できる。リウマトイド結節は点数に入らない。" },
  ],
};
