// パーキンソン病の治療（共通ゲーム grid）。症例は架空。
// 出典：パーキンソン病診療ガイドライン2018（日本神経学会）CQ1-1・1-2（第II編第2章）、Q&A3-2・3-3（第III編第3章）、手術療法（第I編第10章）の原文（学会公開PDF）で照合（2026-12）。
//   運動障害で生活に支障→L-ドパで開始を提案（2C）。概ね65歳以下発症など運動合併症リスクが高ければドパミンアゴニストかMAOB阻害薬
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["パーキンソン病診療ガイドライン2018（日本神経学会）https://www.neurology-jp.org/guidelinem/parkinson_2018.html"] };

export const parkinsonContent: GridData = {
  rowLabels: ["はじめ", "進行期"],
  colLabels: ["", "", ""],
  cells: [
    { id: "ldopa", row: 0, col: 0, label: "L-ドパで開始" },
    { id: "da", row: 0, col: 1, label: "アゴニストか", sub: "MAOB阻害薬で開始" },
    { id: "wo", row: 1, col: 0, label: "服薬の回数・時刻", sub: "COMT阻害薬など追加" },
    { id: "dysk", row: 1, col: 1, label: "L-ドパ1回量を減らす", sub: "アマンタジン" },
    { id: "dbs", row: 1, col: 2, label: "脳深部刺激療法", sub: "DBS" },
  ],
  question: "治療は？",
  stampAt: 4,
  cases: [
    { ...M, id: "old", who: "74歳 男性 診断されたばかり", signs: ["歩きにくく、買い物に行けない", "軽い物忘れ"], cell: "ldopa",
      explanation: "運動障害で生活に支障があれば、L-ドパで開始することを提案（弱い推奨）。高齢・認知機能低下では、アゴニストの幻覚・眠気などの副作用が出やすい。" },
    { ...M, id: "young", who: "52歳 女性（50歳で発症）", signs: ["右手の安静時振戦", "仕事はなんとか続けられる"], cell: "da",
      explanation: "概ね65歳以下の発症など、運動合併症（ウェアリングオフ・ジスキネジア）が出やすいと考えられるときは、ドパミンアゴニストかMAOB阻害薬で始めることを考える。" },
    { ...M, id: "wo", who: "L-ドパを6年飲んでいる68歳", signs: ["次の服薬の前になると動けなくなる", "飲むとまた動ける"], cell: "wo",
      explanation: "ウェアリングオフ。服薬の時刻や回数を変え、COMT阻害薬（エンタカポン）、MAOB阻害薬、ドパミンアゴニストなどを追加する。" },
    { ...M, id: "dysk", who: "L-ドパを8年飲んでいる65歳", signs: ["飲んで1時間ほどすると、体がくねくね勝手に動く"], cell: "dysk",
      explanation: "peak-doseジスキネジア（血中濃度が高い時期）。L-ドパの1回量を減らして回数を増やす、併用薬を減らす、アマンタジンを使う（上限300 mg/日）。" },
    { ...M, id: "dbs", who: "58歳 男性 認知機能は正常", signs: ["薬を調整してもオフとジスキネジアがひどい", "L-ドパは今もよく効く時間がある"], cell: "dbs",
      explanation: "薬で調整できない運動合併症にはDBS（視床下核や淡蒼球内節の刺激）が有効。L-ドパが効くこと、認知機能が保たれていることが条件の目安。希望しない・適応外ならL-ドパ持続経腸療法も。" },
  ],
};
