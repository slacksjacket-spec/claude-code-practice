// 血圧の分類（共通ゲーム grid）。症例は架空。
// 出典：高血圧管理・治療ガイドライン2025（日本高血圧学会）。分類の境界と降圧目標（年齢によらず診察室130/80未満、家庭125/75未満）は二次資料（ケアネット、自治体資料）で照合（2026-12）。
// TODO(review) I〜III度の拡張期の境界（90・100・110）は原文で未照合
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["高血圧管理・治療ガイドライン2025（日本高血圧学会）"] };

export const bpContent: GridData = {
  rowLabels: ["高血圧の手前", "高血圧"],
  colLabels: ["", "", ""],
  cells: [
    { id: "n", row: 0, col: 0, label: "正常血圧", sub: "120/80未満" },
    { id: "hn", row: 0, col: 1, label: "正常高値", sub: "120〜129/80未満" },
    { id: "el", row: 0, col: 2, label: "高値血圧", sub: "130〜139/80〜89" },
    { id: "g1", row: 1, col: 0, label: "I度", sub: "140〜159/90〜99" },
    { id: "g2", row: 1, col: 1, label: "II度", sub: "160〜179/100〜109" },
    { id: "g3", row: 1, col: 2, label: "III度", sub: "180/110以上" },
  ],
  question: "診察室血圧の分類は？",
  stampAt: 4,
  cases: [
    { ...M, id: "c1", who: "35歳 女性", signs: ["診察室血圧 116/74 mmHg"], cell: "n",
      explanation: "収縮期120未満かつ拡張期80未満で正常血圧。" },
    { ...M, id: "c2", who: "48歳 男性", signs: ["診察室血圧 126/78 mmHg"], cell: "hn",
      explanation: "収縮期120〜129かつ拡張期80未満は正常高値血圧。生活習慣の修正を始める。" },
    { ...M, id: "c3", who: "55歳 男性", signs: ["診察室血圧 128/86 mmHg"], cell: "el",
      explanation: "収縮期と拡張期で区分が違うときは高いほうで分類する。拡張期86で高値血圧。" },
    { ...M, id: "c4", who: "62歳 女性", signs: ["診察室血圧 148/88 mmHg", "家庭血圧 142/86 mmHg"], cell: "g1",
      explanation: "I度高血圧。家庭血圧でも135/85以上なので高血圧。降圧目標は年齢によらず診察室130/80未満、家庭125/75未満（2025年版）。" },
    { ...M, id: "c5", who: "70歳 男性", signs: ["診察室血圧 166/96 mmHg"], cell: "g2",
      explanation: "収縮期160〜179でII度高血圧。" },
    { ...M, id: "c6", who: "58歳 男性", signs: ["診察室血圧 172/112 mmHg", "頭痛はない"], cell: "g3",
      explanation: "拡張期110以上でIII度高血圧。臓器障害が急に進んでいれば高血圧緊急症。" },
    { ...M, id: "c7", who: "66歳 女性", signs: ["診察室血圧 148/86 mmHg", "家庭血圧 122/74 mmHg"], cell: "g1",
      explanation: "診察室ではI度だが、家庭血圧は正常。白衣高血圧を考える。家庭血圧を診察室より優先する。" },
  ],
};
