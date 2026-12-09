// 誰がどこへ届け出る？（共通ゲーム grid）。症例は架空。
// 出典：e-Govの法令原文で照合（2026-12）。母子保健法15・18条、母体保護法14・25条、戸籍法49・86・87条、
//   医師法21条、食品衛生法63条、感染症法12条（最寄りの保健所長を経由して都道府県知事）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["e-Gov法令検索（母子保健法、母体保護法、戸籍法、医師法、食品衛生法、感染症法）https://laws.e-gov.go.jp/"] };

export const reportContent: GridData = {
  rowLabels: ["届け先"],
  colLabels: ["市町村", "保健所", "都道府県", "警察"],
  cells: [
    { id: "city", row: 0, col: 0, label: "市町村" },
    { id: "hc", row: 0, col: 1, label: "保健所", sub: "所長" },
    { id: "pref", row: 0, col: 2, label: "都道府県", sub: "知事" },
    { id: "police", row: 0, col: 3, label: "警察署", sub: "所轄" },
  ],
  question: "届け先は？",
  treatQuestion: "届け出るのは誰？",
  treatments: ["本人・家族（保護者）", "診断した医師", "母体保護法の指定医師"],
  stampAt: 5,
  cases: [
    { ...M, id: "preg", who: "妊娠9週と分かった28歳", signs: ["妊婦健診を受けたい", "母子健康手帳がほしい"], cell: "city", treatment: 0,
      explanation: "妊娠した本人が、速やかに市町村長へ妊娠の届出（母子保健法15条）。届け出た人に市町村が母子健康手帳を渡す。" },
    { ...M, id: "lbw", who: "出生体重 2,280gの赤ちゃん", signs: ["在胎37週で出生", "経過は順調"], cell: "city", treatment: 0,
      explanation: "2,500g未満の乳児が生まれたら、保護者が速やかに市町村へ届け出る（母子保健法18条）。未熟児の訪問指導につながる。" },
    { ...M, id: "birth", who: "元気に生まれた赤ちゃん", signs: ["出生体重 3,100g", "出生証明書は医師が書いた"], cell: "city", treatment: 0,
      explanation: "出生届は父母などが14日以内に市町村へ（戸籍法49条）。医師は出生証明書を書いて添える。" },
    { ...M, id: "abort", who: "人工妊娠中絶を行った", signs: ["妊娠10週", "本人と配偶者が同意"], cell: "pref", treatment: 2,
      explanation: "指定医師が、その月の分をまとめて翌月10日までに都道府県知事へ（母体保護法25条）。中絶できるのは指定医師だけ（14条）。" },
    { ...M, id: "food", who: "同じ弁当を食べた5人が嘔吐・下痢", signs: ["医師が食中毒と診断"], cell: "hc", treatment: 1,
      explanation: "食中毒を診断した医師は、直ちに最寄りの保健所長へ（食品衛生法63条。施行規則72条で24時間以内）。保健所長が都道府県知事に報告して調査する。" },
    { ...M, id: "tb", who: "喀痰の抗酸菌塗抹が陽性、PCRで結核菌", signs: ["二類感染症"], cell: "hc", treatment: 1,
      explanation: "結核は二類。診断した医師が直ちに、最寄りの保健所長を経由して都道府県知事へ（感染症法12条）。窓口は保健所。" },
    { ...M, id: "dead", who: "路上で倒れていた身元不明の男性", signs: ["医師が検案", "外傷あり"], cell: "police", treatment: 1,
      explanation: "検案して異状を認めた医師は24時間以内に所轄警察署へ（医師法21条）。死亡届そのものは親族などが7日以内に市町村へ（戸籍法86・87条）。" },
  ],
};
