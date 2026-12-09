// VS対決。TODO(review)
import type { ExhibitOf } from "../../../engine/schema";

const M = { review: "draft" as const, sources: [] as string[] };

export const versusContent: ExhibitOf<"VersusQuiz">["data"] = {
  passScore: 5,
  matches: [
    { ...M, id: "delirium-dementia", title: "せん妄 vs 認知症",
      a: { name: "せん妄", color: "sun", traits: ["急に", "意識の障害", "変動する"] },
      b: { name: "認知症", color: "cobalt", traits: ["ゆっくり", "意識は清明", "持続する"] },
      clues: [
        { text: "数時間〜数日で急に始まった", side: "a" },
        { text: "数年かけて少しずつ進んだ", side: "b" },
        { text: "夜になると悪くなり、昼はうとうと", side: "a" },
        { text: "注意は保たれ、意識ははっきりしている", side: "b" },
        { text: "原因（感染・薬・脱水）を治すとよくなる", side: "a" },
        { text: "コリンエステラーゼ阻害薬を使う", side: "b" },
      ] },
    { ...M, id: "an-bn", title: "神経性やせ症 vs 神経性過食症",
      a: { name: "神経性やせ症", color: "pink", traits: ["低体重", "やせ願望", "無月経"] },
      b: { name: "神経性過食症", color: "mint", traits: ["正常体重", "むちゃ食い", "代償行動"] },
      clues: [
        { text: "BMI 14でも「太っている」と感じる", side: "a" },
        { text: "体重はほぼ正常", side: "b" },
        { text: "むちゃ食いのあとに自分で吐く（手の甲に吐きだこ）", side: "b" },
        { text: "徐脈・低体温・うぶ毛", side: "a" },
        { text: "栄養を急に入れると再栄養症候群", side: "a" },
        { text: "SSRIが効くことがある", side: "b" },
      ] },
    { ...M, id: "asd-adhd", title: "自閉スペクトラム症 vs 注意欠如・多動症",
      a: { name: "自閉スペクトラム症", color: "cobalt", traits: ["対人関係の難しさ", "こだわり", "感覚の過敏"] },
      b: { name: "注意欠如・多動症", color: "sun", traits: ["不注意", "多動", "衝動性"] },
      clues: [
        { text: "目が合いにくく、ごっこ遊びをしない", side: "a" },
        { text: "忘れ物が多く、順番を待てない", side: "b" },
        { text: "いつもと同じ道順でないとパニックになる", side: "a" },
        { text: "授業中に席を立って歩き回る", side: "b" },
        { text: "特定の音や服の肌ざわりをひどく嫌がる", side: "a" },
        { text: "メチルフェニデートやアトモキセチンを使う", side: "b" },
        { text: "12歳になる前から複数の場面で症状がある", side: "b" },
      ] },
    { ...M, id: "narco-osa", title: "ナルコレプシー vs 閉塞性睡眠時無呼吸",
      a: { name: "ナルコレプシー", color: "pink", traits: ["若年", "情動脱力発作", "オレキシン"] },
      b: { name: "閉塞性睡眠時無呼吸", color: "cobalt", traits: ["肥満", "いびき", "CPAP"] },
      clues: [
        { text: "笑ったときに膝の力が抜ける", side: "a" },
        { text: "家族に大きないびきと呼吸の停止を指摘される", side: "b" },
        { text: "寝入りばなの幻覚と金縛り", side: "a" },
        { text: "AHI 35回/時", side: "b" },
        { text: "髄液のオレキシンが低い", side: "a" },
        { text: "高血圧や心房細動の原因になる", side: "b" },
        { text: "入眠してすぐにレム睡眠が出る", side: "a" },
      ] },
  ],
};
