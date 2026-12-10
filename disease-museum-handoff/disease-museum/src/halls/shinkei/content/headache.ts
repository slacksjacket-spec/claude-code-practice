// 頭痛の見分けと急性期治療（共通ゲーム grid）。症例は架空。
// 出典：頭痛診療ガイドライン2021（日本神経学会・日本頭痛学会）の原文（学会公開PDF）で照合（2026-12）。
//   群発頭痛：15〜180分の一側性の激痛＋同側の自律神経症状、急性期はスマトリプタン3 mg皮下注・高濃度酸素7 L/分15分（CQIV-6）
//   薬物乱用頭痛：頭痛が月15日以上、治療は原因薬の中止・離脱頭痛への対処・予防薬（CQVI-3）。片頭痛の持続は4〜72時間
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["頭痛診療ガイドライン2021（日本神経学会・日本頭痛学会）https://www.neurology-jp.org/guidelinem/pdf/headache_medical_2021.pdf"] };

export const headacheContent: GridData = {
  rowLabels: ["一次性", "二次性"],
  colLabels: ["", "", ""],
  cells: [
    { id: "migraine", row: 0, col: 0, label: "片頭痛" },
    { id: "tth", row: 0, col: 1, label: "緊張型頭痛" },
    { id: "cluster", row: 0, col: 2, label: "群発頭痛" },
    { id: "moh", row: 1, col: 0, label: "薬物乱用頭痛" },
    { id: "sah", row: 1, col: 1, label: "くも膜下出血" },
  ],
  question: "どの頭痛？",
  treatQuestion: "まずやることは？",
  treatments: ["トリプタン（軽ければNSAIDs・アセトアミノフェン）", "NSAIDs・アセトアミノフェン、姿勢やストレスの見直し", "高濃度酸素の吸入かスマトリプタン皮下注", "使いすぎている鎮痛薬をやめ、予防薬", "すぐに頭部CT"],
  stampAt: 4,
  cases: [
    { ...M, id: "mig", who: "28歳 女性", signs: ["月に2〜3回、片側のズキズキする頭痛が半日〜1日", "吐き気、光と音がつらい", "階段で悪化し、寝込む"], cell: "migraine", treatment: 0,
      explanation: "4〜72時間続き、片側・拍動性・中等度以上・日常動作で悪化のうち2つ、悪心か光・音過敏を伴う。中等度以上ならトリプタン。" },
    { ...M, id: "tth", who: "45歳 男性 事務職", signs: ["夕方に頭全体が締めつけられる", "吐き気はない", "動いても悪化しない"], cell: "tth", treatment: 1,
      explanation: "両側性・圧迫感・軽〜中等度で、日常動作で悪化しない。悪心・嘔吐はない。" },
    { ...M, id: "cl", who: "32歳 男性 喫煙者", signs: ["毎晩同じ時刻に片目の奥をえぐられる痛みが1時間", "同じ側の流涙と鼻水", "じっとしていられず歩き回る"], cell: "cluster", treatment: 2,
      explanation: "15〜180分の一側性の激痛に同側の自律神経症状、落ち着きのなさ。発作にはスマトリプタン3 mg皮下注か高濃度酸素（7 L/分を15分）。" },
    { ...M, id: "moh", who: "40歳 女性 片頭痛もち", signs: ["市販の鎮痛薬をほぼ毎日飲んでいる", "頭痛が月に20日ある"], cell: "moh", treatment: 3,
      explanation: "もとの頭痛があり月15日以上の頭痛。原因薬の中止、離脱頭痛への対処、予防薬の3本柱。1年以内に約3割が再発。" },
    { ...M, id: "sah", who: "55歳 女性", signs: ["突然、今までで最悪の頭痛", "嘔吐", "項部硬直"], cell: "sah", treatment: 4,
      explanation: "突然発症・人生最悪の頭痛は二次性頭痛（くも膜下出血）を疑い、すぐに頭部CT。見えなければ腰椎穿刺も考える。" },
  ],
};
