// 熱中症の重症度（共通ゲーム grid）。症例は架空。
// 出典：熱中症診療ガイドライン2024（日本救急医学会、厚生労働省掲載のPDF）の原文で照合（2026-12）。
//   III度(2015)＝意識障害・肝障害・腎障害・DIC、IV度＝深部体温40.0℃以上かつGCS≦8、qIV度＝表面体温40.0℃以上（または明らかな熱感）かつGCS≦8（JCS≧100）。
//   重症（III〜IV度）は Active Cooling を含む集学的治療。個別の冷却方法は推奨していない
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["熱中症診療ガイドライン2024（日本救急医学会）", "厚生労働省 熱中症診療ガイドライン2024 https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/kenkou/nettyuu/nettyuu_taisaku/pdf/heatstroke2024.pdf"] };

export const heatContent: GridData = {
  rowLabels: ["重症度"],
  colLabels: ["I度", "II度", "III度", "IV度"],
  cells: [
    { id: "d1", row: 0, col: 0, label: "I度" },
    { id: "d2", row: 0, col: 1, label: "II度" },
    { id: "d3", row: 0, col: 2, label: "III度" },
    { id: "d4", row: 0, col: 3, label: "IV度" },
  ],
  question: "熱中症の重症度は？",
  treatQuestion: "対応は？",
  treatments: ["涼しい場所で冷やし、水分と塩分をとらせる（現場で様子を見る）", "医療機関で輸液と冷却", "入院して集中的に冷却と臓器の管理", "ただちに積極的な冷却（深部体温を下げる）と集中治療"],
  stampAt: 4,
  cases: [
    { ...M, id: "i", who: "20歳 男性（部活動）", signs: ["立ちくらみとこむら返り", "大量の汗", "意識ははっきり"], cell: "d1", treatment: 0,
      explanation: "I度。意識障害はない。涼しい場所で体を冷やし、水分と塩分（経口補水液）を。よくならなければ病院へ。" },
    { ...M, id: "ii", who: "45歳 男性（屋外作業）", signs: ["頭痛と吐き気", "だるくて動けない", "JCS 1"], cell: "d2", treatment: 1,
      explanation: "II度。頭痛・嘔吐・倦怠感、軽い意識障害（JCS 1以下）。自分で飲めなければ医療機関で輸液。" },
    { ...M, id: "iii", who: "75歳 女性（冷房のない部屋）", signs: ["呼びかけにやっと目を開ける（JCS 20）", "深部体温 39.2℃", "Cr 2.5、AST上昇"], cell: "d3", treatment: 2,
      explanation: "III度。中枢神経症状、肝・腎障害、凝固障害のどれかがある。IV度の条件（深部体温40.0℃以上かつGCS 8以下）は満たさない。入院して治療。" },
    { ...M, id: "iv", who: "18歳 男性（マラソン大会）", signs: ["倒れて反応がない（GCS 6）", "直腸温 41.2℃", "汗をかいていない"], cell: "d4", treatment: 3,
      explanation: "IV度（2024年版で追加された最重症群）。深部体温40.0℃以上かつGCS 8以下。ただちに Active Cooling を含む集学的治療（ガイドラインは特定の冷却方法を推奨していない）。" },
    { ...M, id: "qiv", who: "80歳 男性（救急隊からの連絡）", signs: ["皮膚がとても熱い", "JCS 200", "深部体温はまだ測っていない"], cell: "d4", treatment: 3,
      explanation: "現場では、表面体温40.0℃以上（または皮膚の明らかな熱感）かつGCS 8以下（JCS 100以上）でqIV度と判断し、深部体温を測らずに冷却と搬送を急ぐ。" },
  ],
};
