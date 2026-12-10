// 化学療法・免疫抑制の前のHBV対策（共通ゲーム grid）。症例は架空。
// 出典：日本肝臓学会 B型肝炎治療ガイドライン 資料3「免疫抑制・化学療法により発症するB型肝炎対策ガイドライン」の原文（学会公開PDF）で照合（2026-12）。
//   HBs抗原・HBc抗体・HBs抗体でスクリーニング。HBs抗原陽性→専門医に相談し、治療前にできるだけ早く核酸アナログ（ETV・TDF・TAF）
//   既往感染→HBV DNAをモニタリングし、20 IU/mL（1.3 LogIU/mL）以上で直ちに核酸アナログ。リツキシマブなどは月1回・終了後少なくとも12か月
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["日本肝臓学会 B型肝炎治療ガイドライン 資料3 免疫抑制・化学療法により発症するB型肝炎対策ガイドライン https://www.jsh.or.jp/medical/guidelines/jsh_guidlines/hepatitis_b.html"] };

export const hbvReactContent: GridData = {
  rowLabels: ["区分"],
  colLabels: ["", "", ""],
  cells: [
    { id: "carrier", row: 0, col: 0, label: "キャリア", sub: "HBs抗原陽性" },
    { id: "past", row: 0, col: 1, label: "既往感染", sub: "HBs抗原陰性・抗体陽性" },
    { id: "none", row: 0, col: 2, label: "感染なし" },
  ],
  question: "スクリーニングの結果は？",
  treatQuestion: "対応は？",
  treatments: ["治療の前にできるだけ早く核酸アナログ（肝臓専門医に相談）", "HBV DNAを定期的に測り、20 IU/mL以上で直ちに核酸アナログ", "HBVの対策は不要"],
  stampAt: 4,
  cases: [
    { ...M, id: "carrier", who: "悪性リンパ腫でR-CHOPを始める65歳", signs: ["HBs抗原 陽性", "HBV DNA 4.2 LogIU/mL"], cell: "carrier", treatment: 0,
      explanation: "化学療法の前にできるだけ早く核酸アナログ（エンテカビル・テノホビル）を始める。ウイルス量が多い例では、予防投与中でも劇症化の報告があり、治療前に下げておく。" },
    { ...M, id: "ritux", who: "悪性リンパ腫でリツキシマブを使う70歳", signs: ["HBs抗原 陰性", "HBc抗体 陽性", "HBV DNA 検出せず"], cell: "past", treatment: 1,
      explanation: "既往感染でも、リツキシマブ・フルダラビン・造血幹細胞移植は再活性化の高リスク。治療中と終了後少なくとも12か月はHBV DNAを月1回測る。20 IU/mL（1.3 LogIU/mL）以上で直ちに核酸アナログ（de novo肝炎の予防）。" },
    { ...M, id: "ra", who: "関節リウマチでメトトレキサートと生物学的製剤を始める55歳", signs: ["HBs抗原 陰性", "HBs抗体 陽性・HBc抗体 陽性"], cell: "past", treatment: 1,
      explanation: "免疫抑制療法でも再活性化のリスクがある。開始後と変更後少なくとも6か月は月1回HBV DNAを測る。免疫抑制薬は急に中止せず、肝臓専門医と相談。" },
    { ...M, id: "vac", who: "看護師（ワクチン接種歴あり）", signs: ["HBs抗原 陰性", "HBs抗体 陽性", "HBc抗体 陰性"], cell: "none", treatment: 2,
      explanation: "ワクチンでできるのはHBs抗体だけ。接種歴が明らかなら感染なしとして扱う。接種歴が不明なHBs抗体単独陽性は、再活性化の報告があるので既往感染に準じて対応する。" },
    { ...M, id: "neg", who: "乳癌の術後化学療法を始める48歳", signs: ["HBs抗原・HBc抗体・HBs抗体 すべて陰性"], cell: "none", treatment: 2,
      explanation: "感染なし。治療前のスクリーニングで3つを測っておくことが大切。" },
  ],
};
