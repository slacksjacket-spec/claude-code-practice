// 公衆衛生ホール（NO.20）。疫学と判断に絞る（統計の数値は pubhealth-stats）。医学内容はすべて未レビュー（review: "draft"）。
import type { Hall } from "../../engine/schema";
import { cutoffContent } from "./content/cutoff";
import { versusContent } from "./content/versus";
import { epiContent } from "./content/epi";
import { designContent } from "./content/design";
import { memoryContent } from "./content/memory";
import { preventionContent } from "./content/prevention";
import { occupationalContent } from "./content/occupational";
import { lawContent } from "./content/law";
import { insuranceContent } from "./content/insurance";
import { face } from "../../engine/face";
import { scenarioContent } from "./content/scenario";
import { vitalContent } from "./content/vital";
import { deathContent } from "./content/death";
import { reportContent } from "./content/report";
import { cancerScreenContent } from "./content/cancerScreen";
import { metaboContent } from "./content/metabo";
import { kaigoContent } from "./content/kaigo";

const D = { review: "draft" as const, sources: [] as string[] };

export const hall: Hall = {
  id: "koshu", no: 20, title: "公衆衛生ホール",
  catch: "1人ではなく、集団を診る。表とカットオフで考えよう。展示をクリアしてスタンプを16つ集めよう。",
  ticketNote: "a・b・c・dの4つのマスに、答えがある。まちがいは収蔵庫へ",
  map: {
    viewBox: "0 0 600 400", ariaLabel: "公衆衛生ホールの館内図", hint: "タップすると、その展示室へ移動します",
    organs: [
      { go: "w-test", label: "検査を読むウィングへ",
        svg: `<path d="M40 190 C80 190 90 80 130 80 C170 80 180 190 220 190" fill="var(--mint)" fill-opacity=".4" stroke="var(--mint)" stroke-width="4"/>
        <path d="M100 190 C140 190 150 70 190 70 C230 70 240 190 280 190" fill="var(--tomato)" fill-opacity=".35" stroke="var(--tomato)" stroke-width="4"/>
        <line x1="160" y1="50" x2="160" y2="200" stroke="var(--cobalt)" stroke-width="5"/>
        <text x="160" y="230" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">検査を読む</text>${face(200, 140, 0.7)}` },
      { go: "w-epi", label: "疫学のウィングへ",
        svg: `<rect x="350" y="60" width="160" height="120" rx="12" fill="#fff" stroke="#1C1537" stroke-width="4"/><path d="M430 60 V180 M350 120 H510" stroke="#1C1537" stroke-width="3"/>
        ${[["a", 390, 100], ["b", 470, 100], ["c", 390, 160]].map(([t, x, y]) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Dela Gothic One" font-size="24" fill="#1C1537">${t}</text>`).join("")}
        ${face(470, 146, 0.6)}
        <text x="430" y="210" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">疫学</text>` },
      { go: "w-prev", label: "予防と職場のウィングへ",
        svg: `<path d="M120 270 L180 250 L240 270 V320 C240 350 180 370 180 370 C180 370 120 350 120 320Z" fill="var(--sun)" stroke="#1C1537" stroke-width="4"/><path d="M164 328 L178 342 L200 314" stroke="#1C1537" stroke-width="5" fill="none"/>
        <text x="180" y="394" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">予防と職場</text>${face(180, 284, 0.7)}` },
      { go: "w-system", label: "制度と法律のウィングへ",
        svg: `<path d="M270 282 L310 252 L350 282Z" fill="var(--pink)" stroke="#1C1537" stroke-width="4" stroke-linejoin="round"/><rect x="276" y="282" width="68" height="62" rx="6" fill="#fff" stroke="#1C1537" stroke-width="4"/>
        ${face(310, 306, 0.8)}
        <text x="310" y="368" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">制度と法律</text>` },
      { go: "w-field", label: "公衆衛生の現場へ",
        svg: `<circle cx="430" cy="310" r="40" fill="var(--tomato)" stroke="#1C1537" stroke-width="4"/>
        <text x="430" y="305" text-anchor="middle" font-family="Dela Gothic One" font-size="16" fill="#fff">現場</text>${face(430, 322, 0.7)}
        <text x="430" y="374" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">公衆衛生の現場</text>` },
    ],
  },
  wings: [
    { id: "w-test", label: "検査を読む", color: "cobalt", labelText: "light", headline: "線をどこに引く？",
      exhibits: [
        { id: "cutoff", no: 1, type: "Custom", kind: "cutoff", title: "カットオフを動かせ", stampLabel: "カットオフ",
          how: "病気の人と病気でない人の分布を見ながら、カットオフを動かそう。2×2表と感度・特異度・的中率がその場で変わる。目標を満たして質問にも答えると1回、通算4回でスタンプ。分布は模式。",
          cheatSheet: { ...D, title: "4つの指標",
            html: `<table><tr><th>感度</th><td>a ÷ (a+c)　病気の人のうち陽性</td></tr><tr><th>特異度</th><td>d ÷ (b+d)　病気でない人のうち陰性</td></tr><tr><th>陽性的中率</th><td>a ÷ (a+b)　陽性のうち本当に病気</td></tr><tr><th>陰性的中率</th><td>d ÷ (c+d)　陰性のうち本当に病気でない</td></tr></table><p>的中率は有病率で変わる。</p>` },
          data: cutoffContent },
        { id: "versus", no: 2, type: "VersusQuiz", title: "ヒントはどっちの味方？", stampLabel: "対決",
          how: "ヒントがどちらのものか左右で答えよう。6問中5問以上でスタンプ。", data: versusContent },
      ] },
    { id: "w-epi", label: "疫学", color: "mint", headline: "表から因果を考える",
      exhibits: [
        { id: "epi", no: 3, type: "Custom", kind: "epiCalc", title: "2×2表を計算せよ", stampLabel: "2×2表",
          how: "研究の2×2表から、相対危険・オッズ比・リスク差・NNT・感度などを計算しよう。通算4問正解でスタンプ。", data: epiContent },
        { id: "design", no: 4, type: "Custom", kind: "grid", title: "研究デザインを見抜け", stampLabel: "研究デザイン",
          how: "論文の要旨から研究デザインを選ぼう。通算4本正解でスタンプ。",
          // TODO(review) カンペの内容は記憶から書いた
          cheatSheet: { ...D, title: "研究デザインの見分け方",
            html: `<table><tr><th>横断研究</th><td>ある一時点。有病率がわかる。因果の前後はわからない</td></tr><tr><th>症例対照研究</th><td>結果 → 過去の曝露。オッズ比。まれな病気向き。思い出しバイアス</td></tr><tr><th>コホート研究</th><td>曝露 → 将来の結果。罹患率、相対危険、寄与危険。まれな曝露向き</td></tr><tr><th>ランダム化比較試験</th><td>無作為に割り付けて介入。交絡をそろえる</td></tr><tr><th>メタアナリシス</th><td>複数の研究を統合。出版バイアスに注意</td></tr></table>` },
          data: designContent },
        { id: "memory", no: 5, type: "MemoryMatch", title: "バイアス 神経衰弱", stampLabel: "バイアス",
          how: "バイアスの名前と、その例のカードをペアにしよう。全部そろえるとスタンプ。", data: memoryContent },
      ] },
    { id: "w-prev", label: "予防と職場", color: "sun", headline: "病気になる前に",
      exhibits: [
        { id: "prevention", no: 6, type: "Custom", kind: "grid", title: "予防の3段階", stampLabel: "予防",
          how: "取り組みが一次・二次・三次予防のどれかを選ぼう。通算4つ正解でスタンプ。", data: preventionContent },
        { id: "screen", no: 7, type: "Custom", kind: "grid", title: "市町村のがん検診", stampLabel: "がん検診", how: "がん検診の種類を見て、検査の方法と対象・間隔を選ぼう。両方正解を通算5つでスタンプ。", cheatSheet: { review: "draft", sources: ["がん予防重点健康教育及びがん検診実施のための指針（令和8年10月7日一部改正）"], title: "国の指針のがん検診（2026年10月改正）", html: `<table><tr><th>胃</th><td>胃X線か胃内視鏡／50歳以上／2年に1回（胃X線は当分40歳以上・年1回も可）</td></tr><tr><th>大腸</th><td>便潜血（免疫法1日法）／40歳以上／毎年</td></tr><tr><th>肺</th><td>質問と胸部X線／40歳以上／毎年</td></tr><tr><th>乳</th><td>マンモグラフィ／40歳以上の女性／2年に1回（視触診は推奨しない）</td></tr><tr><th>子宮頸</th><td>細胞診／20歳以上の女性／2年に1回。HPV検査単独法なら30歳以上／5年に1回</td></tr></table><p>どれも市町村が行う。受診を特に勧めるのはおおむね69歳まで（HPV単独法は60歳まで）。</p>` }, data: cancerScreenContent },
        { id: "occupational", no: 8, type: "Custom", kind: "grid", title: "産業保健の3管理", stampLabel: "産業保健",
          how: "職場の対策が、作業環境管理・作業管理・健康管理のどれかを選ぼう。通算4つ正解でスタンプ。", data: occupationalContent },
        { id: "metabo", no: 9, type: "Custom", kind: "criteria", title: "特定保健指導のレベル", stampLabel: "特定健診", how: "健診結果から追加リスクに数えるものを全部チェックし、保健指導のレベルを決めよう。両方正解を通算3回でスタンプ。", cheatSheet: { review: "draft", sources: ["標準的な健診・保健指導プログラム（令和6年度版）"], title: "特定保健指導の階層化", html: `<table><tr><th>ステップ1</th><td>(1) 腹囲 男85・女90 cm以上／(2) それ以外でBMI 25以上</td></tr><tr><th>ステップ2</th><td>①血圧 130以上か85以上 ②中性脂肪 空腹時150（随時175）以上かHDL 40未満 ③空腹時血糖100以上かHbA1c 5.6%以上 ④喫煙（①〜③が1つ以上あるときだけ数える）</td></tr><tr><th>ステップ3</th><td>(1)：2以上 積極的、1 動機付け、0 情報提供／(2)：3以上 積極的、1〜2 動機付け、0 情報提供</td></tr><tr><th>ステップ4</th><td>65〜74歳は積極的でも動機付けに。服薬中は特定保健指導の対象外</td></tr></table><p>特定健診は40〜74歳、医療保険者が行う（高齢者医療確保法）。</p>` }, data: metaboContent },
      ] },
    { id: "w-system", label: "制度と法律", color: "pink", headline: "医療を支えるしくみ",
      exhibits: [
        { id: "law", no: 10, type: "Custom", kind: "grid", title: "どの法律？", stampLabel: "法律",
          how: "医師の義務、病院のきまり、届出、健診。どの法律のきまりかをマスで選ぼう。通算4つ正解でスタンプ。", data: lawContent },
        { id: "death", no: 11, type: "Custom", kind: "grid", title: "死亡診断書か死体検案書か", stampLabel: "死亡診断", how: "亡くなった状況を読んで、書く書類と警察署への届出を決めよう。両方正解を通算4人でスタンプ。", cheatSheet: { review: "draft", sources: ["厚生労働省 死亡診断書（死体検案書）記入マニュアル 令和8年度版"], title: "死亡診断書と死体検案書", html: `<table><tr><th>死亡診断書</th><td>診療管理下の患者が、生前に診療していた傷病に関連して死亡したとき</td></tr><tr><th>死体検案書</th><td>それ以外（診療していない人、外因死など）</td></tr><tr><th>24時間ルール</th><td>最終診察から24時間以内の関連死なら、死亡後に診察しなくても死亡診断書を書ける（医師法20条ただし書）。24時間を過ぎても、死亡後に診察して関連死と判定できれば死亡診断書</td></tr><tr><th>異状死</th><td>書類によらず、検案して異状を認めたら24時間以内に所轄警察署へ（医師法21条）</td></tr></table><p>死亡届は届出義務者（親族など）が7日以内に市区町村へ。死産（妊娠12週以後）は死産証書・死胎検案書。</p>` }, data: deathContent },
        { id: "report", no: 12, type: "Custom", kind: "grid", title: "誰がどこへ届け出る？", stampLabel: "届出", how: "出来事を読んで、届け先と届け出る人を選ぼう。両方正解を通算5つでスタンプ。", cheatSheet: { review: "draft", sources: ["e-Gov法令検索"], title: "届出の早見表", html: `<table><tr><th>妊娠</th><td>本人→市町村長（速やかに）。母子健康手帳</td></tr><tr><th>出生</th><td>父母など→市町村（14日以内）。医師は出生証明書</td></tr><tr><th>2,500g未満</th><td>保護者→市町村（速やかに）</td></tr><tr><th>死亡</th><td>同居の親族など→市町村（7日以内）。死亡診断書か検案書を添える</td></tr><tr><th>人工妊娠中絶</th><td>指定医師→都道府県知事（翌月10日まで）</td></tr><tr><th>食中毒</th><td>医師→最寄りの保健所長（直ちに。施行規則で24時間以内）</td></tr><tr><th>感染症</th><td>医師→保健所長経由で都道府県知事（一〜四類は直ちに）</td></tr><tr><th>異状死</th><td>医師→所轄警察署（24時間以内）</td></tr></table>` }, data: reportContent },
        { id: "insurance", no: 13, type: "AlgorithmBoard", title: "窓口負担すごろく", stampLabel: "医療保険",
          how: "年齢と所得から、窓口で払う割合を決めよう。まちがえるとコマが戻る。4人ゴールでスタンプ。",
          cheatSheet: { ...D, title: "医療保険と介護保険",
            html: `<table><tr><th>被用者保険</th><td>会社員・公務員とその家族（協会けんぽ、健保組合、共済）</td></tr><tr><th>国民健康保険</th><td>自営業・無職など。都道府県と市町村</td></tr><tr><th>後期高齢者医療制度</th><td>75歳以上の全員。広域連合</td></tr></table><p>窓口負担：就学前2割、〜69歳3割、70〜74歳2割、75歳以上1割（所得により2〜3割）。高額療養費制度で上限あり。</p><table><tr><th>介護保険</th><td>保険者は市町村。第1号＝65歳以上、第2号＝40〜64歳（特定疾病のみ）。原則1割負担</td></tr><tr><th>要介護認定</th><td>市町村に申請 → 認定調査と主治医意見書 → 介護認定審査会。要支援1・2、要介護1〜5</td></tr></table>` },
          data: insuranceContent },
        { id: "kaigo", no: 14, type: "Custom", kind: "grid", title: "介護保険を使える？", stampLabel: "介護保険", how: "年齢と病気から、介護保険の第1号・第2号・対象外のどれかを選ぼう。通算5つ正解でスタンプ。", cheatSheet: { review: "draft", sources: ["介護保険法施行令 第2条"], title: "介護保険の被保険者と特定疾病", html: `<table><tr><th>第1号</th><td>65歳以上。原因を問わず要介護・要支援なら使える</td></tr><tr><th>第2号</th><td>40〜64歳の医療保険加入者。特定疾病が原因のときだけ</td></tr><tr><th>特定疾病（16）</th><td>末期がん、関節リウマチ、ALS、後縦靱帯骨化症、骨折を伴う骨粗鬆症、初老期の認知症、PSP・CBD・パーキンソン病、脊髄小脳変性症、脊柱管狭窄症、早老症、多系統萎縮症、糖尿病の3大合併症、脳血管疾患、閉塞性動脈硬化症、COPD、両側の膝か股関節の著しい変形性関節症</td></tr></table><p>保険者は市町村。申請→認定調査と主治医意見書→介護認定審査会で要支援1・2、要介護1〜5。</p>` }, data: kaigoContent },
        { id: "vital", no: 15, type: "Custom", kind: "grid", title: "統計の分母はどれ？", stampLabel: "人口動態", how: "人口動態統計の指標を見て、分母が何かを選ぼう。通算4つ正解でスタンプ。", cheatSheet: { review: "draft", sources: ["厚生労働省 厚生労働統計に用いる主な比率及び用語の解説"], title: "母子保健の指標", html: `<table><tr><th>乳児死亡</th><td>生後1年未満。出生千対</td></tr><tr><th>新生児死亡</th><td>生後4週未満。出生千対</td></tr><tr><th>早期新生児死亡</th><td>生後1週未満。出生千対</td></tr><tr><th>死産</th><td>妊娠満12週以後の死児の出産。出産千対</td></tr><tr><th>周産期死亡</th><td>妊娠満22週以後の死産＋早期新生児死亡。出生＋妊娠満22週以後の死産の千対</td></tr><tr><th>妊産婦死亡</th><td>妊娠中〜妊娠終了後42日未満。出産10万対</td></tr></table><p>毎年変わる数値（出生数、死因順位など）は「公衆衛生 数値ドリル」で。</p>` }, data: vitalContent },
      ] },
    { id: "w-field", label: "公衆衛生の現場", color: "tomato", labelText: "light", headline: "届け出て、広げない",
      exhibits: [
        { id: "field", no: 16, type: "Custom", kind: "scenario", title: "公衆衛生の現場", stampLabel: "現場",
          how: "食中毒の集団発生、結核患者の発生、職場の熱中症。次の一手を選ぼう。ミス1回までならクリア、通算2シナリオでスタンプ。", data: scenarioContent },
      ] },
  ],
  gacha: {
    wing: "w-epi", title: "疫学の道具ガチャ", machineLabel: "疫学の道具", intro: "集団の健康を測る、見えない道具たち。",
    cost: 30, dupRefund: 10, pityAfterDups: 4,
    // TODO(review) 解説文
    items: [
      { ...D, id: "table", name: "2×2表", rarity: 1, weight: 22, color: "#FFFFFF", text: "疫学のすべてはここから。" },
      { ...D, id: "ci", name: "95%信頼区間", rarity: 2, weight: 14, color: "#9EC8FF", text: "相対危険の区間が1をまたげば、有意な差とはいえない。" },
      { ...D, id: "pvalue", name: "p値", rarity: 2, weight: 14, color: "#FF7AB6", text: "差がないとしたときに、これほどの差が偶然出る確率。" },
      { ...D, id: "rr", name: "相対危険", rarity: 1, weight: 12, color: "#22C1A0", text: "曝露で何倍なりやすいか。" },
      { ...D, id: "nnt", name: "NNT", rarity: 2, weight: 10, color: "#FFC933", text: "何人に治療すると1人救えるか。" },
      { ...D, id: "roc", name: "ROC曲線", rarity: 3, weight: 8, color: "#3D5AFE", text: "左上に近いほどよい検査。曲線の下の面積（AUC）で比べる。" },
      { ...D, id: "funnel", name: "ファンネルプロット", rarity: 3, weight: 7, color: "#8BD450", text: "左右非対称なら出版バイアスを疑う。" },
      { ...D, id: "random", name: "無作為化", rarity: 3, weight: 7, color: "#FF5A36", text: "知らない交絡まで両群でそろえる魔法。" },
      { ...D, id: "pump", name: "ブロード街のポンプ", rarity: 4, weight: 6, color: "#C8A27A", text: "John Snowがコレラの地図から止めた井戸。疫学のはじまり。" },
    ],
  },
  stampOrder: ["cutoff", "versus", "epi", "design", "memory", "prevention", "screen", "occupational", "metabo", "law", "death", "report", "insurance", "kaigo", "vital", "field"],
};
