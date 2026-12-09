// 乳癌のサブタイプ（共通ゲーム grid）。症例は架空。
// 出典：乳癌診療ガイドライン2022年版（日本乳癌学会）の考え方。サブタイプと治療の対応は二次資料で照合（2026-12）。
// TODO(review) Luminal A と B の分け方（Ki-67、PgR）と化学療法の追加は単純化した
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["乳癌診療ガイドライン①治療編 2022年版（日本乳癌学会）"] };

export const breastContent: GridData = {
  rowLabels: ["ホルモン受容体＋", "ホルモン受容体−"],
  colLabels: ["HER2−", "HER2＋"],
  cells: [
    { id: "lum", row: 0, col: 0, label: "ルミナール型" },
    { id: "lumher2", row: 0, col: 1, label: "ルミナールHER2型" },
    { id: "tn", row: 1, col: 0, label: "トリプルネガティブ" },
    { id: "her2", row: 1, col: 1, label: "HER2型" },
  ],
  question: "ER・PgR と HER2 から、どのサブタイプ？",
  treatQuestion: "薬物療法の中心は？",
  treatments: ["内分泌療法（増殖が速ければ化学療法を加える）", "抗HER2薬（トラスツズマブなど）＋化学療法、さらに内分泌療法", "抗HER2薬（トラスツズマブなど）＋化学療法", "化学療法（内分泌療法も抗HER2薬も効かない）"],
  stampAt: 4,
  cases: [
    { ...M, id: "lumA", who: "62歳 女性", signs: ["乳房のしこり、針生検で浸潤性乳管癌", "ER 90%・PgR 80% 陽性", "HER2 陰性", "Ki-67 低い"], cell: "lum", treatment: 0,
      explanation: "ルミナールA型。最も多い。内分泌療法（閉経後はアロマターゼ阻害薬、閉経前はタモキシフェン±LH-RHアゴニスト）が中心。" },
    { ...M, id: "lumB", who: "48歳 女性", signs: ["ER 陽性・PgR 弱陽性", "HER2 陰性", "Ki-67 高い、リンパ節転移あり"], cell: "lum", treatment: 0,
      explanation: "ルミナールB型（HER2陰性）。増殖が速いので内分泌療法に化学療法を加えることが多い。" },
    { ...M, id: "lumher2", who: "55歳 女性", signs: ["ER 陽性", "HER2 陽性（免疫染色3＋）"], cell: "lumher2", treatment: 1,
      explanation: "ルミナールHER2型。抗HER2薬と化学療法に、内分泌療法も加える。" },
    { ...M, id: "her2", who: "52歳 女性", signs: ["ER・PgR 陰性", "HER2 陽性（FISHで増幅）"], cell: "her2", treatment: 2,
      explanation: "HER2型。トラスツズマブ（＋ペルツズマブ）と化学療法。心毒性（心機能低下）に注意。" },
    { ...M, id: "tn", who: "38歳 女性", signs: ["ER・PgR・HER2 すべて陰性", "母と姉も乳癌", "BRCA1 変異"], cell: "tn", treatment: 3,
      explanation: "トリプルネガティブ。化学療法が中心（免疫チェックポイント阻害薬、BRCA変異ならPARP阻害薬も）。若年・BRCA1変異に多い。" },
    { ...M, id: "tn2", who: "60歳 女性", signs: ["ER 陰性（1%未満）・PgR 陰性", "HER2 免疫染色1＋（陰性）"], cell: "tn", treatment: 3,
      explanation: "HER2は免疫染色0〜1＋が陰性、3＋が陽性、2＋はFISHで判定。ホルモン受容体も陰性ならトリプルネガティブ。" },
  ],
};
