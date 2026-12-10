// 神経ホール（NO.08）。医学内容はすべて未レビュー（review: "draft"）。
import type { Hall } from "../../engine/schema";
import { face } from "../../engine/face";
import { localizeContent } from "./content/localize";
import { visualContent } from "./content/visual";
import { gcsContent } from "./content/gcs";
import { strokeContent } from "./content/stroke";
import { weaknessContent } from "./content/weakness";
import { memoryContent } from "./content/memory";
import { versusContent } from "./content/versus";
import { dementiaContent } from "./content/dementia";
import { scenarioContent } from "./content/scenario";
import { epilepsyContent } from "./content/epilepsy";
import { brainDeathContent } from "./content/brainDeath";
import { parkinsonContent } from "./content/parkinson";
import { headacheContent } from "./content/headache";

const D = { review: "draft" as const, sources: [] as string[] };

export const hall: Hall = {
  id: "shinkei", no: 8, title: "神経ホール",
  catch: "症状から、病変の場所を当てる。局在診断の探偵になろう。展示をクリアしてスタンプを13つ集めよう。",
  ticketNote: "どこが壊れると、何が起こる？ まちがいは収蔵庫へ",
  map: {
    viewBox: "0 0 600 400", ariaLabel: "神経ホールの館内図", hint: "タップすると、その展示室へ移動します",
    organs: [
      { go: "w-loc", label: "局在診断のウィングへ",
        svg: `<path d="M60 150 C50 80 110 40 170 44 C230 48 260 90 250 150 C246 180 210 186 190 180 C160 196 100 196 80 180 C64 172 60 162 60 150Z" fill="#F7D3D0" stroke="#1C1537" stroke-width="4"/>
        <path d="M120 60 C116 90 130 110 120 140 M180 60 C176 100 190 120 180 160" stroke="#B85A50" stroke-width="3" fill="none"/>
        <circle class="eye" cx="120" cy="120" r="7" fill="#1C1537"/><circle class="eye" cx="180" cy="120" r="7" fill="#1C1537"/><path d="M138 146 Q150 156 162 146" stroke="#1C1537" stroke-width="4" fill="none"/>
        <circle cx="104" cy="140" r="8" fill="var(--pink)" opacity=".8"/><circle cx="196" cy="140" r="8" fill="var(--pink)" opacity=".8"/>
        <text x="155" y="226" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">局在診断</text>` },
      { go: "w-stroke", label: "脳卒中と意識のウィングへ",
        svg: `<path d="M360 60 L340 120 L370 120 L350 190" stroke="var(--sun)" stroke-width="12" fill="none" stroke-linejoin="round"/><path d="M360 60 L340 120 L370 120 L350 190" stroke="#1C1537" stroke-width="3" fill="none" stroke-linejoin="round"/>
        <text x="360" y="226" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">脳卒中と意識</text>${face(355, 118, 0.45)}` },
      { go: "w-dz", label: "神経の病気のウィングへ",
        svg: `<circle cx="500" cy="110" r="20" fill="#C8D8F4" stroke="#1C1537" stroke-width="4"/><path d="M520 110 L570 110 M480 110 L440 90 M480 110 L440 130 M500 90 L500 60" stroke="#1C1537" stroke-width="4"/>
        <circle cx="574" cy="110" r="6" fill="var(--mint)" stroke="#1C1537" stroke-width="3"/>
        <text x="505" y="176" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">神経の病気</text>${face(500, 108, 0.55)}` },
      { go: "w-er", label: "神経ERへ",
        svg: `<circle cx="300" cy="310" r="40" fill="var(--tomato)" stroke="#1C1537" stroke-width="4"/>
        <text x="300" y="305" text-anchor="middle" font-family="Dela Gothic One" font-size="20" fill="#fff">ER</text>${face(300, 322, 0.7)}
        <text x="300" y="374" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">神経ER</text>` },
    ],
  },
  wings: [
    { id: "w-loc", label: "局在診断", color: "pink", headline: "症状から場所を当てる",
      exhibits: [
        { id: "localize", no: 1, type: "Custom", kind: "tapMap", title: "病変はどこだ？", stampLabel: "局在",
          how: "失語、失調、感覚の解離。症状から大脳・脳幹・小脳・脊髄のどこが壊れたかをタップしよう。通算4回正解でスタンプ。",
          cheatSheet: { ...D, title: "脊髄の通り道",
            html: `<table><tr><th>後索</th><td>振動覚・位置覚。延髄で交叉</td></tr><tr><th>脊髄視床路</th><td>温痛覚。入ってすぐ反対側へ交叉</td></tr><tr><th>外側皮質脊髄路</th><td>運動。延髄の錐体で交叉</td></tr><tr><th>前角</th><td>下位運動ニューロン</td></tr></table>` },
          data: localizeContent },
        { id: "vf", no: 2, type: "Custom", kind: "visualField", title: "視野と病変", stampLabel: "視野",
          how: "視野の欠け方を見て、視覚路のどこに病変があるかをタップしよう。正解を通算4回でスタンプ。", data: visualContent },
      ] },
    { id: "w-stroke", label: "脳卒中と意識", color: "sun", headline: "時間が脳を救う",
      exhibits: [
        { id: "gcs", no: 3, type: "Custom", kind: "gcs", title: "GCSを付けろ", stampLabel: "GCS",
          how: "患者の様子を読んで、開眼・言葉・運動を採点しよう。E・V・Mすべて正解を通算4人でスタンプ。",
          // TODO(review) カンペの内容は記憶から書いた
          cheatSheet: { ...D, title: "Glasgow Coma Scale",
            html: `<table><tr><th>E 開眼</th><td>4 自発的に／3 呼びかけで／2 痛みで／1 開けない</td></tr><tr><th>V 言葉</th><td>5 見当識あり／4 混乱した会話／3 不適当な単語／2 うめき声／1 なし</td></tr><tr><th>M 運動</th><td>6 指示に従う／5 痛みの場所へ手をもっていく／4 逃避／3 異常屈曲（除皮質）／2 伸展（除脳）／1 なし</td></tr></table><p>合計3〜15点。8点以下は重症で、気道確保を考える。</p>` },
          data: gcsContent },
        { id: "stroke", no: 4, type: "Custom", kind: "grid", title: "脳梗塞の3病型", stampLabel: "脳梗塞",
          how: "経過と背景から病型を決め、再発予防を選ぼう。両方正解を通算4人でスタンプ。", data: strokeContent },
      ] },
    { id: "w-dz", label: "神経の病気", color: "mint", headline: "神経と筋肉のあいだ",
      exhibits: [
        { id: "weak", no: 5, type: "DiagnosisLab", title: "力が入らないラボ", stampLabel: "脱力",
          how: "脱力の患者が次々やってくる。予算内で検査を選んで診断しよう。4人正解でスタンプ。", data: weaknessContent },
        { id: "parkinson", no: 6, type: "Custom", kind: "grid", title: "パーキンソン病の薬", stampLabel: "パーキンソン", how: "年齢や症状の変動から、治療の一手を選ぼう。通算4人正解でスタンプ。", cheatSheet: { review: "draft", sources: ["パーキンソン病診療ガイドライン2018（日本神経学会）"], title: "パーキンソン病の治療", html: `<table><tr><th>開始</th><td>診断したら原則早めに治療。生活に支障があればL-ドパで開始。概ね65歳以下発症など運動合併症のリスクが高ければドパミンアゴニストかMAOB阻害薬</td></tr><tr><th>ウェアリングオフ</th><td>服薬の回数・時刻の調整、COMT阻害薬・MAOB阻害薬・アゴニスト・ゾニサミド・イストラデフィリンの追加</td></tr><tr><th>peak-doseジスキネジア</th><td>L-ドパ1回量を減らして回数を増やす、併用薬を減らす、アマンタジン</td></tr><tr><th>調整困難</th><td>DBS（視床下核・淡蒼球内節）、L-ドパ持続経腸療法</td></tr></table><p>急な中止は悪性症候群に似た状態を起こす。抗コリン薬は高齢者で認知機能を悪化させうる。</p>` }, data: parkinsonContent },
        { id: "headache", no: 7, type: "Custom", kind: "grid", title: "頭痛の見分け", stampLabel: "頭痛", how: "頭痛の様子から種類を選び、まずやることを決めよう。両方正解を通算4人でスタンプ。", cheatSheet: { review: "draft", sources: ["頭痛診療ガイドライン2021"], title: "頭痛の見分けと急性期治療", html: `<table><tr><th>片頭痛</th><td>4〜72時間。片側・拍動性・中等度以上・動くと悪化のうち2つ＋悪心か光・音過敏。トリプタン（軽ければNSAIDs）</td></tr><tr><th>緊張型</th><td>両側・圧迫感・軽〜中等度・動いても悪化しない。NSAIDs・アセトアミノフェン</td></tr><tr><th>群発</th><td>一側の眼窩周囲の激痛15〜180分＋同側の流涙・鼻漏・縮瞳など、落ち着きがない。スマトリプタン3 mg皮下注、高濃度酸素7 L/分15分</td></tr><tr><th>薬物乱用頭痛</th><td>もとの頭痛＋月15日以上の頭痛と鎮痛薬の使いすぎ。原因薬の中止と予防薬</td></tr><tr><th>危険な頭痛</th><td>突然発症・人生最悪・神経症状・発熱と項部硬直などは二次性を疑って画像</td></tr></table>` }, data: headacheContent },
        { id: "epilepsy", no: 8, type: "Custom", kind: "grid", title: "てんかんと第一選択薬", stampLabel: "てんかん", how: "発作の様子と脳波から発作の型を選び、第一選択薬を決めよう。両方正解を通算4人でスタンプ。", cheatSheet: { review: "draft", sources: ["てんかん診療ガイドライン2018（日本神経学会）"], title: "抗てんかん薬の選び方", html: `<table><tr><th>焦点てんかん</th><td>カルバマゼピン、ラモトリギン、レベチラセタム、ゾニサミド、トピラマート</td></tr><tr><th>全般てんかん</th><td>バルプロ酸（妊娠可能年齢の女性はラモトリギン、レベチラセタムなど）</td></tr><tr><th>欠神発作</th><td>バルプロ酸、エトスクシミド、次いでラモトリギン</td></tr><tr><th>注意</th><td>カルバマゼピンは欠神・ミオクロニー発作を悪化させうる。SJS（HLA-B*31:01）</td></tr></table><p>治療は単剤から。2剤の単剤治療で発作が止まらなければ難治てんかんとして専門施設（外科治療も）。</p>` }, data: epilepsyContent },
        { id: "memory", no: 9, type: "MemoryMatch", title: "自己抗体 神経衰弱", stampLabel: "抗体",
          how: "自己抗体と病気のカードをペアにしよう。全部そろえるとスタンプ。", data: memoryContent },
        { id: "versus", no: 10, type: "VersusQuiz", title: "ヒントはどっちの味方？", stampLabel: "対決",
          how: "ヒントがどちらの病気のものか左右で答えよう。6問中5問以上でスタンプ。", data: versusContent },
        { id: "dementia", no: 11, type: "Custom", kind: "grid", title: "認知症を見分けろ", stampLabel: "認知症",
          how: "経過と症状から認知症の種類をマスで選び、対応を決めよう。治る認知症を見逃すな。両方正解を通算4人でスタンプ。",
          cheatSheet: { ...D, title: "認知症の見分け方",
            html: `<table><tr><th>Alzheimer型</th><td>近時記憶障害、物盗られ妄想、取り繕い。海馬の萎縮</td></tr><tr><th>Lewy小体型</th><td>幻視、変動、パーキンソニズム、レム睡眠行動異常症。MIBG低下</td></tr><tr><th>前頭側頭型</th><td>脱抑制、常同行動。若年</td></tr><tr><th>血管性</th><td>階段状、まだら、感情失禁</td></tr><tr><th>正常圧水頭症</th><td>歩行障害・認知障害・尿失禁。シャントで治る</td></tr></table><p>まず除く「治る認知症」：慢性硬膜下血腫、甲状腺機能低下症、ビタミンB₁₂欠乏、神経梅毒、うつ病、せん妄。</p>` },
          data: dementiaContent },
        { id: "braindeath", no: 12, type: "Custom", kind: "criteria", title: "法的脳死判定", stampLabel: "脳死判定", how: "所見から法的脳死判定の項目に当たるものを全部チェックし、判定を進めてよいか判断しよう。両方正解を通算3回でスタンプ。", cheatSheet: { review: "draft", sources: ["臓器の移植に関する法律施行規則 第2条"], title: "法的脳死判定", html: `<table><tr><th>前提</th><td>器質的脳障害で深昏睡と無呼吸。原疾患が確実で、できる治療をしても回復の見込みがない</td></tr><tr><th>除外</th><td>生後12週未満、急性薬物中毒、深部体温32℃未満（6歳未満は35℃未満）、代謝・内分泌障害</td></tr><tr><th>項目</th><td>①深昏睡（JCS 300、GCS 3）②瞳孔固定・左右4 mm以上 ③脳幹反射の消失（対光・角膜・毛様脊髄・眼球頭・前庭・咽頭・咳）④平坦脳波 ⑤自発呼吸の消失（無呼吸テストは最後）</td></tr><tr><th>2回目</th><td>6時間以上あけて再確認（6歳未満は24時間以上）</td></tr><tr><th>判定しない</th><td>自発運動、除脳硬直、除皮質硬直、けいれん</td></tr></table><p>判定は移植に関わらない2人以上の医師。本人が拒否を表示していなければ、家族の書面承諾で判定・提供できる（15歳未満も）。脊髄反射は残ってよい。</p>` }, data: brainDeathContent },
      ] },
    { id: "w-er", label: "神経ER", color: "tomato", labelText: "light", headline: "Time is brain",
      exhibits: [
        { id: "er", no: 13, type: "Custom", kind: "scenario", title: "神経ER", stampLabel: "ER",
          how: "急性期脳梗塞、てんかん重積、くも膜下出血。次の一手を選ぼう。ミス1回までならクリア、通算2シナリオでスタンプ。", data: scenarioContent },
      ] },
  ],
  gacha: {
    wing: "w-loc", title: "脳神経ガチャ", machineLabel: "脳神経", intro: "脳から直接出る12対の神経。誰が出るかな？",
    cost: 30, dupRefund: 10, pityAfterDups: 4,
    // TODO(review) 解説文
    items: [
      { ...D, id: "cn7", name: "顔面神経（VII）", rarity: 1, weight: 22, color: "#FFC933", text: "表情筋、味覚（舌の前2/3）、涙。Bell麻痺では額のしわも寄らない。" },
      { ...D, id: "cn3", name: "動眼神経（III）", rarity: 2, weight: 14, color: "#FF7AB6", text: "麻痺で眼瞼下垂と外下方への偏位、散瞳。動脈瘤に注意。" },
      { ...D, id: "cn5", name: "三叉神経（V）", rarity: 2, weight: 14, color: "#22C1A0", text: "顔の感覚と咀嚼筋。三叉神経痛。" },
      { ...D, id: "cn2", name: "視神経（II）", rarity: 1, weight: 12, color: "#3D5AFE", text: "実は中枢神経。視神経炎は多発性硬化症の初発のことも。" },
      { ...D, id: "cn10", name: "迷走神経（X）", rarity: 2, weight: 10, color: "#C8453B", text: "のど、心臓、お腹まで。反回神経は声帯を動かす。" },
      { ...D, id: "cn6", name: "外転神経（VI）", rarity: 3, weight: 8, color: "#8BD450", text: "頭蓋内の長い道のり。頭蓋内圧亢進で麻痺しやすい。" },
      { ...D, id: "cn4", name: "滑車神経（IV）", rarity: 3, weight: 7, color: "#FF5A36", text: "いちばん細い。麻痺すると頭を傾けて代償する。" },
      { ...D, id: "cn12", name: "舌下神経（XII）", rarity: 3, weight: 7, color: "#9EC8FF", text: "麻痺すると、舌を出したとき麻痺側へ曲がる。" },
      { ...D, id: "cn1", name: "嗅神経（I）", rarity: 4, weight: 6, color: "#F3EEDF", text: "においを運ぶ。Kallmann症候群やParkinson病で早くから低下。" },
    ],
  },
  stampOrder: ["localize", "vf", "gcs", "stroke", "weak", "parkinson", "headache", "epilepsy", "memory", "versus", "dementia", "braindeath", "er"],
};
