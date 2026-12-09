// 骨粗鬆症の診断基準（共通ゲーム criteria）。症例は架空。
// 出典：原発性骨粗鬆症の診断基準（2012年度改訂版、日本骨代謝学会・日本骨粗鬆症学会）。数値は二次資料で照合（2026-12）
import type { CriteriaData } from "../../../engine/games/criteria.schema";

const M = { review: "draft" as const, sources: ["原発性骨粗鬆症の診断基準（2012年度改訂版）J Bone Miner Metab 2013 https://pubmed.ncbi.nlm.nih.gov/23553500/"] };
const it = (text: string, counts: boolean) => ({ text, counts });

export const osteoContent: CriteriaData = {
  stampAt: 3,
  cases: [
    { ...M, id: "vert", who: "78歳 女性", criteria: "原発性骨粗鬆症の診断に使う所見",
      items: [it("尻もちのあとの椎体骨折（X線で楔状変形）", true), it("腰椎の骨密度 YAMの74%", false), it("身長が4 cm縮んだ", false), it("血清Ca・P・ALPは正常", false)],
      question: "判断は？", options: ["骨密度にかかわらず原発性骨粗鬆症と診断", "YAMが70%以下でないので診断できない", "骨量減少として経過観察"], answer: 0,
      explanation: "椎体骨折か大腿骨近位部骨折という脆弱性骨折があれば、骨密度にかかわらず骨粗鬆症と診断する。血液検査が正常なことは続発性や他の病気を除くのに使う。" },
    { ...M, id: "radius", who: "66歳 女性", criteria: "原発性骨粗鬆症の診断に使う所見",
      items: [it("立った高さから転んで橈骨遠位端骨折", true), it("腰椎の骨密度 YAMの76%", true), it("母も骨粗鬆症", false), it("やせ型（BMI 18）", false)],
      question: "判断は？", options: ["原発性骨粗鬆症と診断", "骨折が椎体ではないので診断できない", "YAMが70%以下でないので診断できない"], answer: 0,
      explanation: "椎体・大腿骨近位部以外の脆弱性骨折があれば、骨密度がYAMの80%未満で骨粗鬆症と診断する。" },
    { ...M, id: "nofx", who: "60歳 女性", criteria: "原発性骨粗鬆症の診断に使う所見",
      items: [it("骨折の既往はない", false), it("大腿骨近位部の骨密度 YAMの68%", true), it("閉経は50歳", false), it("喫煙者", false)],
      question: "判断は？", options: ["原発性骨粗鬆症と診断", "骨折がないので診断できない", "骨量減少"], answer: 0,
      explanation: "脆弱性骨折がなければ、骨密度がYAMの70%以下または−2.5SD以下で骨粗鬆症。閉経や喫煙は危険因子で、診断基準そのものではない。" },
    { ...M, id: "osteopenia", who: "58歳 女性", criteria: "原発性骨粗鬆症の診断に使う所見",
      items: [it("骨折の既往はない", false), it("腰椎の骨密度 YAMの75%", true), it("ステロイドの内服はない", false)],
      question: "判断は？", options: ["骨粗鬆症ではない（骨量減少）", "原発性骨粗鬆症と診断", "続発性骨粗鬆症と診断"], answer: 0,
      explanation: "骨折がなくYAMが70%を超えていれば骨粗鬆症の基準に入らない。骨量減少として危険因子を見ながら経過をみる（FRAXなどで治療を考えることもある）。" },
    { ...M, id: "steroid", who: "55歳 女性", criteria: "原発性骨粗鬆症の診断に使う所見",
      items: [it("関節リウマチでプレドニゾロンを1年内服", false), it("椎体骨折", true), it("腰椎の骨密度 YAMの82%", false)],
      question: "判断は？", options: ["ステロイドによる続発性骨粗鬆症として治療", "骨密度が80%以上なので治療しない", "原発性骨粗鬆症と診断"], answer: 0,
      explanation: "ステロイドは骨密度が高めでも骨折しやすい。原発性の診断の前に続発性（ステロイド、甲状腺・副甲状腺、性腺機能低下など）を除く。ステロイドを3か月以上使うなら予防と治療を考える。" },
  ],
};
