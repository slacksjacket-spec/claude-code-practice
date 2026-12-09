// ヒントはどっちの味方？（VersusQuiz）。TODO(review) 教科書的な鑑別点として記憶から書いた
import type { ExhibitOf } from "../../../engine/schema";

const M = { review: "draft" as const, sources: [] as string[] };

export const versusContent: ExhibitOf<"VersusQuiz">["data"] = {
  passScore: 5,
  matches: [
    { ...M, id: "as-ar", title: "大動脈弁狭窄症 vs 大動脈弁閉鎖不全症",
      a: { name: "大動脈弁狭窄症", color: "tomato", traits: ["収縮期駆出性雑音", "失神・狭心痛・心不全", "TAVI"] },
      b: { name: "大動脈弁閉鎖不全症", color: "cobalt", traits: ["拡張期雑音", "脈圧が大きい", "左室の拡大"] },
      clues: [
        { text: "胸骨右縁第2肋間の収縮期駆出性雑音、頸部に放散", side: "a" },
        { text: "胸骨左縁の拡張期灌水様雑音", side: "b" },
        { text: "遅脈・小脈", side: "a" },
        { text: "速脈・大脈、拡張期血圧が低い", side: "b" },
        { text: "高齢者の加齢性の石灰化が原因で最も多い", side: "a" },
        { text: "Marfan症候群や大動脈炎症候群で起こる", side: "b" },
        { text: "症状が出たら予後が悪く、弁置換（TAVIも）", side: "a" },
      ] },
    { ...M, id: "hcm-dcm", title: "肥大型心筋症 vs 拡張型心筋症",
      a: { name: "肥大型心筋症", color: "pink", traits: ["心室壁の肥厚", "拡張障害", "突然死"] },
      b: { name: "拡張型心筋症", color: "sun", traits: ["左室の拡大", "収縮力の低下", "心不全"] },
      clues: [
        { text: "非対称性の中隔肥厚", side: "a" },
        { text: "左室駆出率 25%", side: "b" },
        { text: "若い運動選手の突然死の原因", side: "a" },
        { text: "サルコメア遺伝子の変異（常染色体顕性）", side: "a" },
        { text: "左室流出路の狭窄があれば硝酸薬やジギタリスは避ける", side: "a" },
        { text: "心臓移植の原因として多い", side: "b" },
        { text: "β遮断薬・ACE阻害薬（ARNI）・MRA・SGLT2阻害薬で治療", side: "b" },
      ] },
    { ...M, id: "stanford", title: "Stanford A型 vs B型 大動脈解離",
      a: { name: "Stanford A型", color: "tomato", traits: ["上行大動脈", "緊急手術", "タンポナーデ"] },
      b: { name: "Stanford B型", color: "mint", traits: ["上行大動脈は無事", "降圧と安静", "合併症があれば治療"] },
      clues: [
        { text: "解離が上行大動脈に及ぶ", side: "a" },
        { text: "左鎖骨下動脈より先の下行大動脈だけ", side: "b" },
        { text: "心タンポナーデ、大動脈弁閉鎖不全、右冠動脈の閉塞", side: "a" },
        { text: "合併症がなければ降圧と鎮痛で保存的に", side: "b" },
        { text: "原則として緊急手術（人工血管置換）", side: "a" },
        { text: "腸管や下肢の虚血、破裂があればステントグラフト（TEVAR）", side: "b" },
      ] },
  ],
};
