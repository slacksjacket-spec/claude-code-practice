// 医療用麻薬のきまり（共通ゲーム grid）。症例は架空。
// 出典：麻薬及び向精神薬取締法 第3・27・29・33・34・35・41・58条の2をe-Govの原文で照合（2026-12）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["麻薬及び向精神薬取締法（e-Gov法令検索）https://laws.e-gov.go.jp/"] };

export const narcoticContent: GridData = {
  rowLabels: ["使う", "しまう", "届ける"],
  colLabels: ["", ""],
  cells: [
    { id: "license", row: 0, col: 0, label: "麻薬施用者の免許", sub: "都道府県知事" },
    { id: "chart", row: 0, col: 1, label: "診療録に記載", sub: "品名・数量・年月日" },
    { id: "safe", row: 1, col: 0, label: "鍵をかけた堅固な設備", sub: "ほかの薬と区別" },
    { id: "haiki", row: 1, col: 1, label: "知事に届け出て", sub: "職員の立会いで廃棄" },
    { id: "jiko", row: 2, col: 0, label: "事故の届出", sub: "速やかに知事へ" },
    { id: "chudoku", row: 2, col: 1, label: "中毒者の届出", sub: "速やかに知事へ" },
  ],
  question: "どのきまり？",
  stampAt: 4,
  cases: [
    { ...M, id: "rookie", who: "4月に着任した研修医", signs: ["がん性疼痛の患者にオキシコドンを処方したい"], cell: "license",
      explanation: "麻薬を施用・交付したり麻薬処方箋を出したりできるのは麻薬施用者だけ。免許は都道府県知事が麻薬業務所ごとに出す（3・27条）。処方箋には患者氏名・品名・分量・用法用量・免許証の番号などを書く。" },
    { ...M, id: "record", who: "モルヒネを注射した", signs: ["カルテに何を書く？"], cell: "chart",
      explanation: "患者の氏名・住所、病名、主要症状、麻薬の品名と数量、施用の年月日を診療録に記載する（41条）。" },
    { ...M, id: "store", who: "病棟の麻薬", signs: ["どこにしまう？"], cell: "safe",
      explanation: "麻薬業務所の中で、麻薬以外の医薬品（覚醒剤を除く）と区別し、鍵をかけた堅固な設備に保管する（34条）。" },
    { ...M, id: "drop", who: "看護師がフェンタニルのアンプルを落として割った", signs: ["中身がこぼれた"], cell: "jiko",
      explanation: "滅失・盗取・所在不明などの事故は、速やかに品名・数量などを都道府県知事に届け出る（35条1項）。" },
    { ...M, id: "expire", who: "使用期限が切れた未使用のモルヒネ注", signs: ["捨てたい"], cell: "haiki",
      explanation: "麻薬を廃棄するときは、品名・数量・方法を都道府県知事に届け出て、職員の立会いの下で行う（29条）。ただし患者に調剤した麻薬が返ってきたものは例外で、病院が廃棄して30日以内に届け出る（35条2項）。" },
    { ...M, id: "addict", who: "外来の患者", signs: ["診察で麻薬中毒者と診断した"], cell: "chudoku",
      explanation: "医師は麻薬中毒者と診断したら、すみやかに氏名・住所などを居住地の都道府県知事に届け出る（58条の2）。" },
  ],
};
