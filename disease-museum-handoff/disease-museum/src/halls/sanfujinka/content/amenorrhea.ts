// 無月経の部位（共通ゲーム grid）。症例は架空。
// 出典：教科書的な部位診断（ゲスターゲンテスト、エストロゲン・ゲスターゲンテスト、LH・FSH、GnRH負荷試験）。二次資料（MSDマニュアル、日本産科婦人科学会の講演資料）で照合。TODO(review)
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["MSDマニュアル プロフェッショナル版 無月経"] };

export const amenorrheaContent: GridData = {
  rowLabels: ["障害部位"],
  colLabels: ["視床下部", "下垂体", "卵巣", "子宮"],
  cells: [
    { id: "hypo", row: 0, col: 0, label: "視床下部性" },
    { id: "pit", row: 0, col: 1, label: "下垂体性" },
    { id: "ov", row: 0, col: 2, label: "卵巣性", sub: "LH・FSH高い" },
    { id: "ut", row: 0, col: 3, label: "子宮性" },
  ],
  question: "障害されている場所は？",
  stampAt: 4,
  cases: [
    { ...M, id: "an", who: "17歳 女性", signs: ["体重が3か月で10 kg減った", "LH・FSH 低値", "GnRH負荷でLH・FSHが上がる"], cell: "hypo",
      explanation: "体重減少性（神経性やせ症）の視床下部性無月経。GnRHを入れれば下垂体は反応する。ストレス、過度の運動でも起こる。" },
    { ...M, id: "kallmann", who: "18歳 女性", signs: ["初経がない", "においがわからない", "LH・FSH 低値、GnRH負荷で反応あり"], cell: "hypo",
      explanation: "Kallmann症候群。GnRHを出す神経と嗅神経の発生の異常。原発性無月経。" },
    { ...M, id: "sheehan", who: "30歳 女性", signs: ["分娩時に大量出血", "その後、月経が来ず乳汁も出ない", "GnRH負荷でもLH・FSHが上がらない"], cell: "pit",
      explanation: "Sheehan症候群（下垂体の壊死）。GnRHに反応しないのは下垂体性。" },
    { ...M, id: "poi", who: "36歳 女性", signs: ["1年前から月経がない", "ほてりと発汗", "FSH 80 mIU/mL、E2 低値"], cell: "ov",
      explanation: "早発卵巣不全（40歳未満の卵巣機能の停止）。卵巣がホルモンを出さないのでLH・FSHが高い。" },
    { ...M, id: "turner", who: "16歳 女性", signs: ["初経がない、低身長", "翼状頸", "LH・FSH 高値"], cell: "ov",
      explanation: "Turner症候群（45,X）。索状性腺で卵巣性の原発性無月経。" },
    { ...M, id: "asherman", who: "32歳 女性", signs: ["流産の子宮内容除去術のあとから月経がない", "LH・FSH・E2 正常", "エストロゲン・ゲスターゲンテストでも出血しない"], cell: "ut",
      explanation: "Asherman症候群（子宮内腔の癒着）。ホルモンは正常なのに内膜が反応しない子宮性。" },
    { ...M, id: "mrkh", who: "17歳 女性", signs: ["初経がない", "二次性徴は正常", "腟が短く子宮がない、染色体 46,XX"], cell: "ut",
      explanation: "Mayer-Rokitansky-Küster-Hauser症候群（ミュラー管の形成不全）。卵巣は正常。" },
  ],
};
