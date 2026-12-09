// 受動喫煙を防ぐきまり（共通ゲーム grid）。症例は架空。
// 出典：健康増進法 第28・29・33条、健康増進法施行令 第3条をe-Govの原文で照合（2026-12）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["健康増進法 第28・29・33条、健康増進法施行令 第3条（e-Gov法令検索）"] };

export const smokeContent: GridData = {
  rowLabels: ["施設"],
  colLabels: ["", "", ""],
  cells: [
    { id: "first", row: 0, col: 0, label: "第一種施設", sub: "敷地内禁煙" },
    { id: "second", row: 0, col: 1, label: "第二種施設", sub: "原則屋内禁煙" },
    { id: "purpose", row: 0, col: 2, label: "喫煙目的施設" },
  ],
  question: "健康増進法ではどの施設？",
  stampAt: 4,
  cases: [
    { ...M, id: "hosp", who: "総合病院", signs: ["患者がタバコを吸える場所を聞いてきた"], cell: "first",
      explanation: "病院・学校・児童福祉施設など、受動喫煙で健康を損なうおそれが高い人が使う施設は第一種施設。屋外に基準を満たす特定屋外喫煙場所を置く以外は禁煙。" },
    { ...M, id: "school", who: "中学校", signs: ["職員の喫煙場所"], cell: "first",
      explanation: "学校は第一種施設。" },
    { ...M, id: "nursery", who: "保育所", signs: ["園庭の隅で吸ってよい？"], cell: "first",
      explanation: "保育所は児童福祉施設で第一種施設。" },
    { ...M, id: "city", who: "市役所の庁舎", signs: ["窓口がある建物"], cell: "first",
      explanation: "国や地方公共団体の行政機関の庁舎も第一種施設。" },
    { ...M, id: "office", who: "会社のオフィスビル", signs: ["喫煙室を作りたい"], cell: "second",
      explanation: "第一種・喫煙目的施設以外の多数の人が使う施設は第二種施設。屋内は原則禁煙で、基準を満たす喫煙専用室の中だけで吸える。20歳未満は喫煙専用室に入れてはならない（従業員も）。" },
    { ...M, id: "rest", who: "レストラン", signs: ["家族連れの客が多い"], cell: "second",
      explanation: "飲食店は第二種施設（既存の小規模店には経過措置がある）。" },
    { ...M, id: "cigar", who: "シガーバー", signs: ["タバコを吸う場所を提供するのが主な目的"], cell: "purpose",
      explanation: "喫煙をする場所の提供が主な目的の施設は喫煙目的施設。喫煙目的室には20歳未満を入れてはならない。" },
  ],
};
