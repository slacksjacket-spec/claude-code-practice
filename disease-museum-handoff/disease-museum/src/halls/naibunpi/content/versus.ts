// VS対決。TODO(review)
import type { ExhibitOf } from "../../../engine/schema";

const M = { review: "draft" as const, sources: [] as string[] };

export const versusContent: ExhibitOf<"VersusQuiz">["data"] = {
  passScore: 5,
  matches: [
    { ...M, id: "dka-hhs", title: "DKA vs HHS",
      a: { name: "糖尿病ケトアシドーシス", color: "tomato", traits: ["1型", "ケトン", "アシドーシス"] },
      b: { name: "高浸透圧高血糖状態", color: "cobalt", traits: ["高齢の2型", "高い血糖", "高い浸透圧"] },
      clues: [
        { text: "若い人がインスリンを自己中断", side: "a" },
        { text: "血糖 900 mg/dL、血漿浸透圧 350", side: "b" },
        { text: "Kussmaul呼吸、アセトン臭", side: "a" },
        { text: "高齢者が感染や利尿薬をきっかけに意識障害", side: "b" },
        { text: "pH 7.1、アニオンギャップ増加", side: "a" },
        { text: "ケトンはほとんどなく、高度の脱水", side: "b" },
      ] },
    { ...M, id: "pa-pheo", title: "原発性アルドステロン症 vs 褐色細胞腫",
      a: { name: "原発性アルドステロン症", color: "mint", traits: ["低K", "レニン低値", "副腎皮質"] },
      b: { name: "褐色細胞腫", color: "pink", traits: ["発作性", "カテコラミン", "副腎髄質"] },
      clues: [
        { text: "アルドステロン/レニン比が高い", side: "a" },
        { text: "頭痛・動悸・発汗の発作", side: "b" },
        { text: "低K血症で脱力", side: "a" },
        { text: "尿中メタネフリンが高い", side: "b" },
        { text: "手術の前にα遮断薬を十分に", side: "b" },
        { text: "副腎静脈サンプリングで左右を決める", side: "a" },
      ] },
    { ...M, id: "di-siadh", title: "中枢性尿崩症 vs SIADH",
      a: { name: "中枢性尿崩症", color: "cobalt", traits: ["ADHが足りない", "多尿・高Na", "デスモプレシン"] },
      b: { name: "SIADH", color: "mint", traits: ["ADHが出すぎる", "低Na", "水制限"] },
      clues: [
        { text: "1日に5 L以上の薄い尿", side: "a" },
        { text: "尿浸透圧が高く、尿Naが出ている低Na血症", side: "b" },
        { text: "水制限試験でも尿が濃くならず、デスモプレシンで濃くなる", side: "a" },
        { text: "小細胞肺癌や頭蓋内疾患、薬（カルバマゼピンなど）が原因", side: "b" },
        { text: "下垂体の手術や胚細胞腫、頭部外傷のあと", side: "a" },
        { text: "体液量は正常で浮腫はない", side: "b" },
        { text: "口渇が強く冷たい水を好む", side: "a" },
      ] },
    { ...M, id: "prl-acro", title: "プロラクチノーマ vs 先端巨大症",
      a: { name: "プロラクチノーマ", color: "pink", traits: ["無月経・乳汁漏出", "ドパミン作動薬", "最も多い下垂体腺腫"] },
      b: { name: "先端巨大症", color: "sun", traits: ["GH・IGF-1", "手足と顔", "経蝶形骨洞手術"] },
      clues: [
        { text: "無月経と乳汁が出る", side: "a" },
        { text: "靴や指輪のサイズが合わなくなった", side: "b" },
        { text: "カベルゴリンで腫瘍が小さくなる", side: "a" },
        { text: "ブドウ糖を飲んでもGHが下がらない", side: "b" },
        { text: "IGF-1が高い", side: "b" },
        { text: "抗精神病薬（ドパミン遮断）でも似た状態になる", side: "a" },
        { text: "睡眠時無呼吸、高血圧、糖尿病、大腸ポリープ", side: "b" },
      ] },
  ],
};
