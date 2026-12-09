// うつ病の診断基準（共通ゲーム criteria）。症例は架空。
// 出典：DSM-5（米国精神医学会）のうつ病（大うつ病性障害）。抑うつエピソードは9症状のうち5つ以上が2週間以上、うち1つは抑うつ気分か興味・喜びの喪失。TODO(review) DSM-5-TRの日本語訳の表現と照合
import type { CriteriaData } from "../../../engine/games/criteria.schema";

const M = { review: "draft" as const, sources: ["DSM-5 精神疾患の診断・統計マニュアル（米国精神医学会）"] };
const it = (text: string, counts: boolean) => ({ text, counts });

export const mddContent: CriteriaData = {
  stampAt: 3,
  cases: [
    { ...M, id: "mdd", who: "45歳 男性（3週間前から）", criteria: "抑うつエピソードの症状",
      items: [it("ほとんど毎日、気分が沈む", true), it("趣味のゴルフも楽しくない", true), it("朝早く目が覚める", true), it("集中できず仕事が進まない", true), it("自分はだめな人間だと思う", true), it("最近、昇進した", false)],
      question: "判断は？", options: ["うつ病（抑うつエピソード）の基準をみたす", "症状が足りない", "期間が足りない"], answer: 0,
      explanation: "抑うつ気分と興味の喪失を含む5症状が2週間以上。昇進などの出来事は症状ではない（よい出来事のあとにも起こりうる）。" },
    { ...M, id: "short", who: "30歳 女性（10日前から）", criteria: "抑うつエピソードの症状",
      items: [it("気分が落ち込む", true), it("食欲がなく体重が3 kg減った", true), it("眠れない", true), it("疲れやすい", true), it("死にたいと思うことがある", true)],
      question: "判断は？", options: ["うつ病（抑うつエピソード）の基準をみたす", "症状が足りない", "期間が足りない（2週間未満）"], answer: 2,
      explanation: "5症状あるが10日間なので期間が足りない。ただし希死念慮があるので、診断を待たずに安全の確認と支援が必要。" },
    { ...M, id: "few", who: "50歳 男性（1か月前から）", criteria: "抑うつエピソードの症状",
      items: [it("気分が落ち込む", true), it("眠れない", true), it("疲れやすい", true), it("飲酒量が増えた", false), it("腰痛がある", false)],
      question: "判断は？", options: ["うつ病（抑うつエピソード）の基準をみたす", "症状が足りない（5つ未満）", "期間が足りない"], answer: 1,
      explanation: "基準の症状は3つで、5つに届かない。飲酒量の増加や痛みは基準の症状ではないが、うつ病に伴うことが多いので経過を見る。" },
    { ...M, id: "bipolar", who: "28歳 女性（3週間前から）", criteria: "抑うつエピソードの症状",
      items: [it("ほとんど毎日、気分が沈む", true), it("何も楽しめない", true), it("寝すぎてしまう", true), it("人から断られることにとても敏感", false), it("自分を責める", true), it("集中できない", true), it("2年前に眠らずに買い物をくり返した1週間がある", false)],
      question: "判断は？", options: ["抑うつエピソードだが、双極性障害を考える", "うつ病と確定し抗うつ薬を単独で始める", "症状が足りない"], answer: 0,
      explanation: "抑うつエピソードの基準はみたすが、過去に躁病エピソードがあれば双極性障害。抗うつ薬の単独投与は躁転を招くことがあるので、気分安定薬を中心にする。" },
  ],
};
