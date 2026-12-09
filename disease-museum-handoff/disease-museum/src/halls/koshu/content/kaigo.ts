// 介護保険を使える？（共通ゲーム grid）。症例は架空。
// 出典：介護保険法 第7・9条、介護保険法施行令 第2条（特定疾病16）をe-Govの原文で照合（2026-12）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["介護保険法施行令 第2条（e-Gov法令検索）https://laws.e-gov.go.jp/law/410CO0000000412"] };

export const kaigoContent: GridData = {
  rowLabels: ["介護保険"],
  colLabels: ["65歳以上", "40〜64歳", "使えない"],
  cells: [
    { id: "no1", row: 0, col: 0, label: "第1号被保険者", sub: "原因を問わない" },
    { id: "no2", row: 0, col: 1, label: "第2号被保険者", sub: "特定疾病のとき" },
    { id: "none", row: 0, col: 2, label: "対象外", sub: "他の制度へ" },
  ],
  question: "介護保険でどう扱う？",
  stampAt: 5,
  cases: [
    { ...M, id: "fx70", who: "78歳 女性", signs: ["転倒して大腿骨を骨折", "退院後、入浴に介助が必要"], cell: "no1",
      explanation: "65歳以上は第1号被保険者。介護が必要になった原因は問わない。市町村に申請して要介護認定を受ける。" },
    { ...M, id: "pd", who: "58歳 男性（会社員）", signs: ["パーキンソン病", "歩行と着替えに介助が必要"], cell: "no2",
      explanation: "40〜64歳の医療保険加入者は第2号被保険者。パーキンソン病（進行性核上性麻痺・大脳皮質基底核変性症も）は特定疾病なので使える。" },
    { ...M, id: "cva", who: "52歳 女性", signs: ["脳梗塞後の右片麻痺"], cell: "no2",
      explanation: "脳血管疾患は特定疾病。40歳以上なら第2号被保険者として申請できる。" },
    { ...M, id: "cancer", who: "60歳 男性", signs: ["膵癌", "医師が回復の見込みがないと判断（末期）"], cell: "no2",
      explanation: "がんは「回復の見込みがない状態」と医師が判断したものに限って特定疾病。在宅療養で介護サービスを使える。" },
    { ...M, id: "sci", who: "50歳 男性", signs: ["交通事故による頸髄損傷", "車いすで生活"], cell: "none",
      explanation: "外傷による脊髄損傷は特定疾病に入らない（脊柱管狭窄症や後縦靱帯骨化症は入る）。40〜64歳では介護保険を使えず、障害者総合支援法のサービスを使う。" },
    { ...M, id: "als38", who: "38歳 女性", signs: ["筋萎縮性側索硬化症（ALS）"], cell: "none",
      explanation: "ALSは特定疾病だが、40歳未満は介護保険の被保険者ではない。障害者総合支援法や難病の制度を使う。" },
    { ...M, id: "dm", who: "62歳 男性", signs: ["糖尿病性網膜症で視力が低下", "家事に介助が必要"], cell: "no2",
      explanation: "糖尿病性の神経障害・腎症・網膜症は特定疾病。" },
  ],
};
