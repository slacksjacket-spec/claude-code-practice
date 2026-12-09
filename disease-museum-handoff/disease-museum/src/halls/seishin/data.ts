// 精神ホール（NO.13）。医学内容はすべて未レビュー（review: "draft"）。
import type { Hall } from "../../engine/schema";
import { face } from "../../engine/face";
import { chatContent } from "./content/chat";
import { versusContent } from "./content/versus";
import { bodyContent } from "./content/body";
import { drugsContent } from "./content/drugs";
import { memoryContent } from "./content/memory";
import { admissionContent } from "./content/admission";
import { orderContent } from "./content/order";
import { scenarioContent } from "./content/scenario";
import { mddContent } from "./content/mdd";

const D = { review: "draft" as const, sources: [] as string[] };

export const hall: Hall = {
  id: "seishin", no: 13, title: "精神ホール",
  catch: "言葉に耳をすまし、体の病気を見逃さない。展示をクリアしてスタンプを9つ集めよう。",
  ticketNote: "その一言に、名前をつけよう。まちがいは収蔵庫へ",
  map: {
    viewBox: "0 0 600 400", ariaLabel: "精神ホールの館内図", hint: "タップすると、その展示室へ移動します",
    organs: [
      { go: "w-talk", label: "言葉を聞くウィングへ",
        svg: `<path d="M60 70 H220 A20 20 0 0 1 240 90 V160 A20 20 0 0 1 220 180 H110 L80 210 L86 180 H60 A20 20 0 0 1 40 160 V90 A20 20 0 0 1 60 70Z" fill="#fff" stroke="#1C1537" stroke-width="4"/>
        <circle cx="100" cy="125" r="9" fill="var(--pink)"/><circle cx="140" cy="125" r="9" fill="var(--sun)"/><circle cx="180" cy="125" r="9" fill="var(--mint)"/>
        <text x="140" y="240" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">言葉を聞く</text>${face(140, 150, 0.7)}` },
      { go: "w-body", label: "体と薬のウィングへ",
        svg: `<path d="M330 80 C300 80 290 120 304 140 C290 160 310 190 340 186 C350 200 380 200 390 186 C420 190 434 160 420 140 C434 120 424 80 394 80 C384 66 340 66 330 80Z" fill="var(--pink)" stroke="#1C1537" stroke-width="4"/>
        <circle class="eye" cx="346" cy="128" r="6" fill="#1C1537"/><circle class="eye" cx="378" cy="128" r="6" fill="#1C1537"/><path d="M352 152 Q362 160 372 152" stroke="#1C1537" stroke-width="4" fill="none"/>
        <text x="362" y="232" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">体と薬</text>` },
      { go: "w-law", label: "制度と経過のウィングへ",
        svg: `<rect x="460" y="80" width="90" height="110" rx="8" fill="#fff" stroke="#1C1537" stroke-width="4"/><path d="M474 104 H536 M474 124 H536 M474 144 H520" stroke="#9EC8FF" stroke-width="4"/><circle cx="530" cy="172" r="12" fill="var(--tomato)" stroke="#1C1537" stroke-width="3"/>
        <text x="505" y="226" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">制度と経過</text>${face(495, 166, 0.6)}` },
      { go: "w-er", label: "精神科ERへ",
        svg: `<circle cx="300" cy="320" r="40" fill="var(--tomato)" stroke="#1C1537" stroke-width="4"/>
        <text x="300" y="315" text-anchor="middle" font-family="Dela Gothic One" font-size="20" fill="#fff">ER</text>${face(300, 332, 0.7)}
        <text x="300" y="384" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">精神科ER</text>` },
    ],
  },
  wings: [
    { id: "w-talk", label: "言葉を聞く", color: "pink", headline: "その一言に名前を",
      exhibits: [
        { id: "chat", no: 1, type: "Custom", kind: "chat", title: "問診チャット", stampLabel: "症状用語",
          how: "患者の言葉が1つずつ届く。その症状の名前を選び、最後に診断を答えよう。用語のまちがい1つまでで診断も正解なら合格、通算3人でスタンプ。",
          // TODO(review) カンペの内容は記憶から書いた
          cheatSheet: { ...D, title: "精神症状のことば",
            html: `<table><tr><th>作為体験・考想伝播</th><td>自分と他人の境目があいまいになる（自我障害）。統合失調症</td></tr><tr><th>思考途絶・連合弛緩</th><td>考えが止まる／つながりがなくなる。統合失調症</td></tr><tr><th>観念奔逸・行為心迫</th><td>考えが次々にわく／じっとしていられない。躁状態</td></tr><tr><th>微小妄想</th><td>罪業・貧困・心気の3つ。うつ病</td></tr><tr><th>幻視・錯視</th><td>Lewy小体型認知症、せん妄</td></tr><tr><th>作話</th><td>記憶の穴を作り話で埋める。Korsakoff症候群</td></tr><tr><th>強迫観念</th><td>ばかばかしいと分かっていても浮かぶ考え</td></tr></table>` },
          data: chatContent },
        { id: "versus", no: 2, type: "VersusQuiz", title: "ヒントはどっちの味方？", stampLabel: "対決",
          how: "ヒントがどちらの病気のものか左右で答えよう。6問中5問以上でスタンプ。", data: versusContent },
      ] },
    { id: "w-body", label: "体と薬", color: "mint", headline: "体を疑い、薬を知る",
      exhibits: [
        { id: "body", no: 3, type: "DiagnosisLab", title: "まず体を疑えラボ", stampLabel: "器質因",
          how: "精神症状の患者が次々やってくる。予算内で検査を選んで、体の病気がかくれていないか確かめよう。4人正解でスタンプ。", data: bodyContent },
        { id: "drugs", no: 4, type: "Custom", kind: "grid", title: "薬の副作用の4マス", stampLabel: "副作用",
          how: "経過と症状から副作用の種類を選び、対応を決めよう。両方正解を通算4人でスタンプ。",
          // TODO(review) カンペの内容は記憶から書いた
          cheatSheet: { ...D, title: "悪性症候群とセロトニン症候群",
            html: `<table><tr><th>悪性症候群</th><td>抗精神病薬（ドパミン遮断）、抗パーキンソン病薬の中断。数日で。高熱、鉛管様の筋強剛、CK高値。ダントロレン</td></tr><tr><th>セロトニン症候群</th><td>SSRIなどの追加・併用。数時間で。ミオクローヌス、反射亢進、発汗、下痢、散瞳</td></tr><tr><th>リチウム中毒</th><td>脱水、NSAIDs、利尿薬、ACE阻害薬で上がる。粗いふるえ、意識障害。重ければ透析</td></tr><tr><th>錐体外路症状</th><td>急性ジストニア（数日）、アカシジア、パーキンソニズム（数週）、遅発性ジスキネジア（数か月〜）</td></tr></table>` },
          data: drugsContent },
        { id: "mdd", no: 5, type: "Custom", kind: "criteria", title: "うつ病の診断基準", stampLabel: "うつ病", how: "訴えの中からDSM-5の抑うつエピソードの症状を全部チェックし、判断しよう。両方正解を通算3回でスタンプ。", cheatSheet: { review: "draft", sources: ["DSM-5（米国精神医学会）"], title: "抑うつエピソード（DSM-5）", html: `<p>次の9症状のうち5つ以上がほとんど毎日2週間以上。1つは①か②。</p><ol><li>抑うつ気分</li><li>興味・喜びの喪失</li><li>体重・食欲の変化</li><li>不眠または過眠</li><li>精神運動の焦燥または制止</li><li>疲れやすさ・気力の低下</li><li>無価値感・罪責感</li><li>思考力・集中力の低下、決断困難</li><li>死について繰り返し考える・希死念慮</li></ol><p>身体疾患・物質の影響を除く。躁病エピソードの既往があれば双極性障害。</p>` }, data: mddContent },
        { id: "memory", no: 6, type: "MemoryMatch", title: "精神科の薬 神経衰弱", stampLabel: "薬",
          how: "薬と、その特徴・副作用のカードをペアにしよう。全部そろえるとスタンプ。", data: memoryContent },
      ] },
    { id: "w-law", label: "制度と経過", color: "sun", headline: "時間と法律",
      exhibits: [
        { id: "admission", no: 7, type: "AlgorithmBoard", title: "入院形態すごろく", stampLabel: "入院形態",
          how: "本人の同意 → 自傷他害 → 指定医・家族等。分かれ道を進んで入院形態を決めよう。4人ゴールでスタンプ。",
          cheatSheet: { ...D, title: "5つの入院形態",
            html: `<table><tr><th>任意入院</th><td>本人の同意</td></tr><tr><th>医療保護入院</th><td>指定医1名＋家族等の同意（家族等がいなければ市町村長の同意）。6か月以内で期間を定める</td></tr><tr><th>措置入院</th><td>自傷他害のおそれ。指定医2名＋知事</td></tr><tr><th>緊急措置入院</th><td>指定医1名、72時間まで</td></tr><tr><th>応急入院</th><td>家族等の同意が得られない急を要する場合、72時間まで</td></tr></table><p>任意入院の人が退院を求めても、指定医が必要と認めれば72時間（特定医師なら12時間）は退院させないことができる。</p>` },
          data: admissionContent },
        { id: "order", no: 8, type: "Custom", kind: "order", title: "順番に並べよ", stampLabel: "経過",
          how: "離脱症状、見当識、睡眠、薬の効き方。正しい順にタップしよう。ノーミスを通算3問でスタンプ。", data: orderContent },
      ] },
    { id: "w-er", label: "精神科ER", color: "cobalt", labelText: "light", headline: "安全をまもる",
      exhibits: [
        { id: "er", no: 9, type: "Custom", kind: "scenario", title: "精神科ER", stampLabel: "ER",
          how: "振戦せん妄、神経性やせ症の入院、自殺の危険。次の一手を選ぼう。ミス1回までならクリア、通算2シナリオでスタンプ。", data: scenarioContent },
      ] },
  ],
  gacha: {
    wing: "w-talk", title: "神経伝達物質ガチャ", machineLabel: "伝達物質", intro: "心を動かす、小さな化学のメッセンジャー。",
    cost: 30, dupRefund: 10, pityAfterDups: 4,
    // TODO(review) 解説文
    items: [
      { ...D, id: "da", name: "ドパミン", rarity: 1, weight: 22, color: "#FF5A36", text: "報酬と運動。多すぎると幻覚、少なすぎるとパーキンソン症状。" },
      { ...D, id: "5ht", name: "セロトニン", rarity: 2, weight: 14, color: "#FFC933", text: "気分と不安。SSRIで増やす。" },
      { ...D, id: "ne", name: "ノルアドレナリン", rarity: 2, weight: 14, color: "#C8453B", text: "覚醒と注意。青斑核から。" },
      { ...D, id: "gaba", name: "GABA", rarity: 1, weight: 12, color: "#3D5AFE", text: "脳のブレーキ。ベンゾジアゼピンとアルコールが効く場所。" },
      { ...D, id: "glu", name: "グルタミン酸", rarity: 2, weight: 10, color: "#22C1A0", text: "脳のアクセル。NMDA受容体。" },
      { ...D, id: "ach", name: "アセチルコリン", rarity: 3, weight: 8, color: "#8BD450", text: "記憶。Alzheimer型認知症で減る。" },
      { ...D, id: "hist", name: "ヒスタミン", rarity: 3, weight: 7, color: "#FF7AB6", text: "目を覚ます。抗ヒスタミン薬で眠くなる理由。" },
      { ...D, id: "orexin", name: "オレキシン", rarity: 3, weight: 7, color: "#9EC8FF", text: "覚醒を保つ。足りないとナルコレプシー。" },
      { ...D, id: "mel", name: "メラトニン", rarity: 4, weight: 6, color: "#F3EEDF", text: "夜をつげる松果体のホルモン。" },
    ],
  },
  stampOrder: ["chat", "versus", "body", "drugs", "mdd", "memory", "admission", "order", "er"],
};
