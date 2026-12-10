// てんかん発作と薬（共通ゲーム grid）。症例は架空。
// 出典：てんかん診療ガイドライン2018（日本神経学会）第3章 CQ3-2・3-3、第13章 CQ13-2 の原文（学会公開PDF）で照合（2026-12）。
//   部分発作の第一選択＝CBZ・LTG・LEV・ZNS・TPM、全般強直間代＝VPA（妊娠可能年齢の女性はVPA以外を優先）、欠神＝VPA・ESM、次いでLTG
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["てんかん診療ガイドライン2018（日本神経学会）https://www.neurology-jp.org/guidelinem/epgl/tenkan_2018_03.pdf", "同 第13章 てんかんと女性 https://www.neurology-jp.org/guidelinem/epgl/tenkan_2018_13.pdf"] };

export const epilepsyContent: GridData = {
  rowLabels: ["焦点", "全般"],
  colLabels: ["", ""],
  cells: [
    { id: "focal", row: 0, col: 0, label: "焦点発作", sub: "意識あり・なし" },
    { id: "f2b", row: 0, col: 1, label: "焦点起始両側強直間代" },
    { id: "gtc", row: 1, col: 0, label: "全般強直間代・ミオクロニー" },
    { id: "abs", row: 1, col: 1, label: "欠神発作" },
  ],
  question: "発作の型は？",
  treatQuestion: "第一選択薬は？",
  treatments: ["カルバマゼピン、ラモトリギン、レベチラセタム", "バルプロ酸", "エトスクシミドかバルプロ酸", "ラモトリギンやレベチラセタム（バルプロ酸は避ける）"],
  stampAt: 4,
  cases: [
    { ...M, id: "tle", who: "30歳 男性", signs: ["胃からこみ上げる感じのあと、口をもぐもぐさせて1分ほど反応がない", "MRIで左海馬の硬化"], cell: "focal", treatment: 0,
      explanation: "内側側頭葉てんかんの焦点意識減損発作。第一選択はカルバマゼピン、ラモトリギン、レベチラセタム、ゾニサミド、トピラマート。薬が効かなければ手術（側頭葉切除）も。" },
    { ...M, id: "f2b", who: "45歳 男性", signs: ["右手のぴくつきから始まり、全身のけいれんへ", "脳梗塞の既往"], cell: "f2b", treatment: 0,
      explanation: "焦点から始まって全身に広がる発作。焦点てんかんとして治療する。" },
    { ...M, id: "gtc", who: "19歳 男性", signs: ["突然意識を失い全身がつっぱり、がくがくする", "脳波で全般性の棘徐波"], cell: "gtc", treatment: 1,
      explanation: "全般てんかんの第一選択はバルプロ酸（男性）。" },
    { ...M, id: "jme", who: "16歳 男性", signs: ["朝起きてすぐ、手がぴくっとして物を落とす", "寝不足のあと全身のけいれん", "脳波で多棘徐波"], cell: "gtc", treatment: 1,
      explanation: "若年ミオクロニーてんかん。バルプロ酸がよく効く。カルバマゼピンはミオクロニー発作や欠神発作を悪化させることがある。" },
    { ...M, id: "abs", who: "7歳 女児", signs: ["授業中に数秒ぼんやりして、すぐ戻る（1日に何十回も）", "過呼吸で誘発され、脳波で3 Hz棘徐波"], cell: "abs", treatment: 2,
      explanation: "小児欠神てんかん。バルプロ酸かエトスクシミド、次いでラモトリギン。" },
    { ...M, id: "woman", who: "24歳 女性", signs: ["全身のけいれん発作をくり返す", "脳波で全般性の棘徐波", "近く妊娠を希望"], cell: "gtc", treatment: 3,
      explanation: "妊娠可能年齢の女性では、催奇形性（神経管閉鎖不全など）と子どものIQへの影響のためバルプロ酸を避け、ラモトリギンやレベチラセタムを考える。できるだけ単剤・最小量にし、妊娠前から葉酸（目安0.4 mg/日）を補う。" },
  ],
};
