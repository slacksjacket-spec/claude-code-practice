// 予防接種法のA類・B類（共通ゲーム grid）。症例は架空。
// 出典：予防接種法 第2・8・9条、予防接種法施行令 第1〜3条（e-Govの原文で照合、2026-12）。
//   A類に水痘・B型肝炎・ロタ・RSウイルス（妊娠28〜37週の妊婦）、B類にインフルエンザ・高齢者の肺炎球菌・新型コロナ・帯状疱疹（65歳）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["予防接種法・予防接種法施行令（e-Gov法令検索）https://laws.e-gov.go.jp/law/323AC0000000068"] };

export const vaccineLawContent: GridData = {
  rowLabels: ["区分"],
  colLabels: ["定期", "定期", "定期でない"],
  cells: [
    { id: "a", row: 0, col: 0, label: "A類", sub: "集団を守る" },
    { id: "b", row: 0, col: 1, label: "B類", sub: "個人を守る" },
    { id: "nini", row: 0, col: 2, label: "任意接種" },
  ],
  question: "予防接種法ではどれ？",
  treatQuestion: "受ける側の努力義務は？",
  treatments: ["努力義務あり（市町村長が勧奨する）", "努力義務なし（本人が希望して受ける）"],
  stampAt: 5,
  cases: [
    { ...M, id: "mr", who: "1歳の誕生日を迎えた子", signs: ["麻しん風しん混合（MR）ワクチン 1期"], cell: "a", treatment: 0,
      explanation: "麻しん・風しんはA類。1期は生後12〜24か月、2期は小学校入学前の1年間。A類は勧奨と努力義務（保護者に）がある。" },
    { ...M, id: "hpv", who: "中学1年生の女子", signs: ["HPVワクチン"], cell: "a", treatment: 0,
      explanation: "HPV感染症はA類。小学6年〜高校1年相当の女子が対象。" },
    { ...M, id: "rsv", who: "妊娠30週の妊婦", signs: ["RSウイルスワクチン（母子免疫）"], cell: "a", treatment: 0,
      explanation: "RSウイルス感染症はA類に加わった。対象は妊娠28〜37週の妊婦で、生まれてくる子を守る。" },
    { ...M, id: "flu", who: "70歳の男性", signs: ["インフルエンザワクチン"], cell: "b", treatment: 1,
      explanation: "高齢者のインフルエンザはB類。65歳以上（60〜64歳は心・腎・呼吸器の障害やHIVで免疫機能の障害がある人）。B類は個人の発病・重症化予防が目的で、努力義務も勧奨もない。" },
    { ...M, id: "zos", who: "65歳の女性", signs: ["帯状疱疹ワクチン"], cell: "b", treatment: 1,
      explanation: "帯状疱疹はB類に加わった。対象は65歳（と60〜64歳でHIVによる免疫機能の障害がある人）。" },
    { ...M, id: "ppsv", who: "65歳の男性", signs: ["肺炎球菌ワクチン（高齢者）"], cell: "b", treatment: 1,
      explanation: "高齢者の肺炎球菌感染症はB類。小児の肺炎球菌はA類なので混同しない。" },
    { ...M, id: "mumps", who: "1歳の子", signs: ["おたふくかぜ（ムンプス）ワクチン"], cell: "nini", treatment: 1,
      explanation: "おたふくかぜは予防接種法の対象疾病に入っていない任意接種。難聴を防ぐため学会は接種を勧めている。" },
  ],
};
