// 学校はいつから？（共通ゲーム grid）。症例は架空。
// 出典：学校保健安全法施行規則 第18条（感染症の種類）・第19条（出席停止の期間の基準）をe-Govの原文で照合（2026-12）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["学校保健安全法施行規則 第18・19条（e-Gov法令検索）https://laws.e-gov.go.jp/"] };

export const schoolContent: GridData = {
  rowLabels: ["熱", "発疹・腫れ", "そのほか"],
  colLabels: ["", "", ""],
  cells: [
    { id: "flu", row: 0, col: 0, label: "発症後5日", sub: "かつ解熱後2日（幼児3日）" },
    { id: "measles", row: 0, col: 1, label: "解熱後3日" },
    { id: "pcf", row: 0, col: 2, label: "主要症状が消えて2日" },
    { id: "mumps", row: 1, col: 0, label: "腫れて5日", sub: "かつ全身状態が良好" },
    { id: "rubella", row: 1, col: 1, label: "発疹が消える" },
    { id: "vzv", row: 1, col: 2, label: "全部かさぶた" },
    { id: "pert", row: 2, col: 0, label: "特有の咳が消える", sub: "か抗菌薬5日" },
    { id: "covid", row: 2, col: 1, label: "発症後5日", sub: "かつ軽快後1日" },
    { id: "doctor", row: 2, col: 2, label: "医師が認めるまで" },
  ],
  question: "いつから登校できる？",
  treatQuestion: "学校感染症の何種？",
  treatments: ["第一種", "第二種", "第三種"],
  stampAt: 6,
  cases: [
    { ...M, id: "flu", who: "小学3年生", signs: ["インフルエンザA型", "月曜に発症", "水曜に解熱"], cell: "flu", treatment: 1,
      explanation: "第二種。発症後5日を経過し、かつ解熱後2日（幼稚園などの幼児は3日）。発症日・解熱日は0日目と数える。発症後5日＝土曜まで、解熱後2日＝金曜まで。両方を満たした翌週の月曜から登校できる。" },
    { ...M, id: "fluK", who: "4歳 保育園児", signs: ["インフルエンザB型", "解熱した"], cell: "flu", treatment: 1,
      explanation: "幼児は解熱後3日。発症後5日の条件も満たす必要がある。（保育所は学校保健安全法の対象ではないが、ガイドラインで同じ基準を使う）" },
    { ...M, id: "measles", who: "小学1年生", signs: ["高熱・咳・結膜充血のあと発疹", "Koplik斑"], cell: "measles", treatment: 1,
      explanation: "麻しんは第二種。解熱後3日を経過するまで。" },
    { ...M, id: "mumps", who: "小学2年生", signs: ["両側の耳下腺が腫れた", "発熱"], cell: "mumps", treatment: 1,
      explanation: "流行性耳下腺炎は第二種。腫れが出てから5日を経過し、かつ全身状態が良好になるまで。" },
    { ...M, id: "rubella", who: "中学1年生", signs: ["発熱と同時に細かい発疹", "耳介後部のリンパ節腫脹"], cell: "rubella", treatment: 1,
      explanation: "風しんは第二種。発疹が消えるまで。" },
    { ...M, id: "vzv", who: "小学1年生", signs: ["紅斑・水疱・かさぶたが混在", "かゆい"], cell: "vzv", treatment: 1,
      explanation: "水痘は第二種。すべての発疹がかさぶたになるまで。" },
    { ...M, id: "pcf", who: "小学4年生（夏、プールのあと）", signs: ["発熱・咽頭炎・結膜炎", "アデノウイルス"], cell: "pcf", treatment: 1,
      explanation: "咽頭結膜熱は第二種。主要な症状が消えてから2日を経過するまで。" },
    { ...M, id: "pert", who: "中学2年生", signs: ["2週間以上続く発作性の咳", "吸気時の笛声"], cell: "pert", treatment: 1,
      explanation: "百日咳は第二種。特有の咳が消えるか、5日間の適切な抗菌薬治療が終わるまで。" },
    { ...M, id: "covid", who: "高校1年生", signs: ["新型コロナウイルス感染症", "発熱・咽頭痛"], cell: "covid", treatment: 1,
      explanation: "新型コロナは第二種。発症後5日を経過し、かつ症状が軽快してから1日を経過するまで。" },
    { ...M, id: "ekc", who: "小学5年生", signs: ["流行性角結膜炎", "目の充血と目やに"], cell: "doctor", treatment: 2,
      explanation: "流行性角結膜炎は第三種。学校医などの医師が感染のおそれがないと認めるまで。腸管出血性大腸菌感染症も第三種。" },
    { ...M, id: "tb", who: "高校2年生", signs: ["肺結核（喀痰塗抹陽性）"], cell: "doctor", treatment: 1,
      explanation: "結核と髄膜炎菌性髄膜炎は第二種だが、期間は日数で決まっておらず、医師が感染のおそれがないと認めるまで。" },
  ],
};
