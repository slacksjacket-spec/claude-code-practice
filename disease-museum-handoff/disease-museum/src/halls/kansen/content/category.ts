// 感染症法の類型（共通ゲーム grid）。
// 出典：厚生労働省「類型から探す（感染症法）」で一類〜五類の疾患名を照合（2026-12）。入院勧告などの措置は感染症法の条文から
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["厚生労働省 類型から探す（感染症法）https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou/sagasu_ruikei.html"] };
const c = (id: string, name: string, cell: string, explanation: string) => ({ ...M, id, who: "感染症", signs: [name], cell, explanation });

export const categoryContent: GridData = {
  rowLabels: ["類型"],
  colLabels: ["一類", "二類", "三類", "四類", "五類"],
  cells: [
    { id: "c1", row: 0, col: 0, label: "一類" },
    { id: "c2", row: 0, col: 1, label: "二類" },
    { id: "c3", row: 0, col: 2, label: "三類" },
    { id: "c4", row: 0, col: 3, label: "四類" },
    { id: "c5", row: 0, col: 4, label: "五類" },
  ],
  question: "感染症法の何類？",
  stampAt: 4,
  cases: [
    c("ebola", "エボラ出血熱", "c1", "一類。ほかにクリミア・コンゴ出血熱、痘そう、南米出血熱、ペスト、マールブルグ病、ラッサ熱。原則として第一種感染症指定医療機関に入院。"),
    c("plague", "ペスト", "c1", "一類。一類は7疾患（エボラ、クリミア・コンゴ、痘そう、南米出血熱、ペスト、マールブルグ、ラッサ）。"),
    c("tb", "結核", "c2", "二類。ほかにポリオ、ジフテリア、SARS、MERS、鳥インフルエンザ（H5N1・H7N9）。入院勧告の対象。"),
    c("diphtheria", "ジフテリア", "c2", "二類。ポリオも二類。"),
    c("mers", "中東呼吸器症候群（MERS）", "c2", "二類。SARSも二類。"),
    c("ehec", "腸管出血性大腸菌感染症", "c3", "三類。ほかにコレラ、細菌性赤痢、腸チフス、パラチフス。特定の職業（飲食業など）への就業制限がかかる。"),
    c("cholera", "コレラ", "c3", "三類。三類は5疾患（コレラ、細菌性赤痢、腸管出血性大腸菌感染症、腸チフス、パラチフス）。"),
    c("hepa", "A型肝炎", "c4", "四類。動物や飲食物を介してうつる感染症。E型肝炎も四類。B型・C型などのウイルス性肝炎は五類。"),
    c("malaria", "マラリア", "c4", "四類。デング熱、日本脳炎、つつが虫病、日本紅斑熱、SFTS、レジオネラ症、狂犬病、オウム病なども四類。"),
    c("legionella", "レジオネラ症", "c4", "四類。消毒など物件への措置の対象。"),
    c("hiv", "HIV感染症・エイズ", "c5", "五類（全数把握）。7日以内に届け出る。"),
    c("syphilis", "梅毒", "c5", "五類（全数把握）。7日以内に届け出る。近年増えている。"),
    c("measles", "麻しん", "c5", "五類（全数把握）。風しん、侵襲性髄膜炎菌感染症と同じく、診断したら直ちに届け出る。"),
    c("flu", "インフルエンザ", "c5", "五類（定点把握）。指定された医療機関だけが報告する。新型インフルエンザは別の類型（新型インフルエンザ等感染症）。"),
  ],
};
