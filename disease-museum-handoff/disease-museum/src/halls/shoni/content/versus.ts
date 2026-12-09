// VS対決。TODO(review)
import type { ExhibitOf } from "../../../engine/schema";

const M = { review: "draft" as const, sources: [] as string[] };

export const versusContent: ExhibitOf<"VersusQuiz">["data"] = {
  passScore: 5,
  matches: [
    { ...M, id: "hps-intus", title: "肥厚性幽門狭窄症 vs 腸重積症",
      a: { name: "肥厚性幽門狭窄症", color: "sun", traits: ["生後2〜8週", "噴水状嘔吐", "オリーブ様腫瘤"] },
      b: { name: "腸重積症", color: "pink", traits: ["6か月〜2歳", "いちごゼリー状便", "間欠的な啼泣"] },
      clues: [
        { text: "胆汁を含まない噴水のような嘔吐", side: "a" },
        { text: "急に泣いては静かになるをくり返す", side: "b" },
        { text: "低Cl性代謝性アルカローシス", side: "a" },
        { text: "エコーで標的のような像（target sign）", side: "b" },
        { text: "治療は粘膜外幽門筋切開術", side: "a" },
        { text: "高圧浣腸で戻す", side: "b" },
      ] },
    { ...M, id: "croup-epiglottitis", title: "クループ vs 急性喉頭蓋炎",
      a: { name: "クループ", color: "mint", traits: ["犬吠様咳嗽", "ウイルス", "steeple sign"] },
      b: { name: "急性喉頭蓋炎", color: "tomato", traits: ["流涎", "細菌", "thumb sign"] },
      clues: [
        { text: "オットセイが鳴くような咳", side: "a" },
        { text: "よだれを垂らし、前かがみに座る", side: "b" },
        { text: "パラインフルエンザウイルス", side: "a" },
        { text: "診察でのどを無理に見てはいけない", side: "b" },
        { text: "アドレナリン吸入とデキサメタゾン", side: "a" },
        { text: "Hibワクチンで激減した", side: "b" },
      ] },
    { ...M, id: "ttn-rds", title: "新生児一過性多呼吸 vs 呼吸窮迫症候群",
      a: { name: "新生児一過性多呼吸", color: "mint", traits: ["正期産・帝王切開", "肺水の吸収遅れ", "数日で治る"] },
      b: { name: "呼吸窮迫症候群", color: "cobalt", traits: ["早産児", "サーファクタント不足", "すりガラス影"] },
      clues: [
        { text: "選択的帝王切開で生まれた正期産児", side: "a" },
        { text: "在胎28週の早産児", side: "b" },
        { text: "X線で葉間の胸水と肺門からの線状影", side: "a" },
        { text: "X線ですりガラス影と気管支透亮像", side: "b" },
        { text: "酸素投与だけで2〜3日でよくなる", side: "a" },
        { text: "サーファクタントを気管内に投与する", side: "b" },
        { text: "母体へのステロイド投与で予防できる", side: "b" },
      ] },
    { ...M, id: "nb-wilms", title: "神経芽腫 vs Wilms腫瘍",
      a: { name: "神経芽腫", color: "sun", traits: ["副腎・交感神経節", "尿中VMA・HVA", "石灰化"] },
      b: { name: "Wilms腫瘍", color: "pink", traits: ["腎臓", "正中を越えない", "WT1"] },
      clues: [
        { text: "尿中のVMAとHVAが高い", side: "a" },
        { text: "腹部の腫瘤が正中を越えることが多い", side: "a" },
        { text: "CTで腫瘍の中に石灰化", side: "a" },
        { text: "腎臓から発生し、無虹彩症や片側肥大を合併することがある", side: "b" },
        { text: "眼窩への転移で目のまわりにあざ（パンダの目）", side: "a" },
        { text: "化学療法・手術・放射線で治りやすい", side: "b" },
        { text: "腫瘤は表面が平滑で、正中を越えにくい", side: "b" },
      ] },
  ],
};
