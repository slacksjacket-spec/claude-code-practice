// 働く妊婦と母を守るきまり（共通ゲーム grid）。症例は架空。
// 出典：労働基準法 第65〜68条、男女雇用機会均等法 第17・18条（妊娠中及び出産後の健康管理）をe-Govの原文で照合（2026-12）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["労働基準法 第65〜68条（e-Gov法令検索）", "雇用の分野における男女の均等な機会及び待遇の確保等に関する法律 第17・18条"] };

export const workContent: GridData = {
  rowLabels: ["休む", "働き方"],
  colLabels: ["", "", ""],
  cells: [
    { id: "pre", row: 0, col: 0, label: "産前休業", sub: "6週（多胎14週）" },
    { id: "post", row: 0, col: 1, label: "産後休業", sub: "8週" },
    { id: "ikuji", row: 0, col: 2, label: "育児時間", sub: "1日2回・各30分" },
    { id: "light", row: 1, col: 0, label: "軽易な業務へ", sub: "転換" },
    { id: "night", row: 1, col: 1, label: "時間外・休日・深夜", sub: "させない" },
    { id: "kenshin", row: 1, col: 2, label: "健診の時間", sub: "と指導事項を守る措置" },
  ],
  question: "どのきまり？",
  treatQuestion: "本人の請求は必要？",
  treatments: ["本人が請求すれば認められる", "請求がなくても働かせてはならない", "事業主が措置を講じる義務"],
  stampAt: 5,
  cases: [
    { ...M, id: "pre", who: "妊娠34週・単胎の会社員", signs: ["出産予定日まで6週間", "休みたい"], cell: "pre", treatment: 0,
      explanation: "産前休業は予定日の6週間前（多胎は14週間前）から、本人が請求したら就業させてはならない（労基法65条1項）。請求しなければ働ける。" },
    { ...M, id: "twin", who: "双胎妊娠25週の看護師", signs: ["予定日まで14週間", "休みたい"], cell: "pre", treatment: 0,
      explanation: "多胎妊娠なら14週間前から産前休業を請求できる。" },
    { ...M, id: "post4", who: "産後4週の女性", signs: ["早く職場に戻りたいと言う"], cell: "post", treatment: 1,
      explanation: "産後8週間は請求がなくても就業させてはならない（強制休業）。ただし産後6週を過ぎ、本人が請求し医師が支障がないと認めた業務には就ける。産後4週ではだめ。" },
    { ...M, id: "nurse", who: "生後6か月の子を育てる女性", signs: ["授乳のため勤務中に時間がほしい"], cell: "ikuji", treatment: 0,
      explanation: "生後満1年に達しない子を育てる女性は、休憩とは別に1日2回・各30分以上の育児時間を請求できる（労基法67条）。" },
    { ...M, id: "lift", who: "妊娠16週の倉庫作業員", signs: ["重い荷物の運搬がつらい"], cell: "light", treatment: 0,
      explanation: "妊娠中の女性が請求すれば、ほかの軽易な業務に転換させなければならない（労基法65条3項）。" },
    { ...M, id: "night", who: "妊娠20週の看護師", signs: ["夜勤を外してほしい"], cell: "night", treatment: 0,
      explanation: "妊産婦（妊娠中と産後1年以内）が請求すれば、時間外・休日労働と深夜業をさせてはならない（労基法66条）。" },
    { ...M, id: "check", who: "妊娠24週の事務職", signs: ["妊婦健診に行く時間がほしい", "医師から通勤緩和を指導された"], cell: "kenshin", treatment: 2,
      explanation: "事業主は、母子保健法の健診・保健指導を受ける時間を確保し、その指導事項（時差通勤・勤務の軽減など）を守れるよう措置を講じる義務がある（男女雇用機会均等法17・18条）。母性健康管理指導事項連絡カードで伝える。" },
  ],
};
