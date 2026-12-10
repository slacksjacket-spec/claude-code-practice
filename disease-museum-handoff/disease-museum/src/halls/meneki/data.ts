// 免疫・膠原病ホール（NO.09）。医学内容はすべて未レビュー（review: "draft"）。
import type { Hall } from "../../engine/schema";
import { face } from "../../engine/face";
import { anaContent } from "./content/ana";
import { memoryContent } from "./content/memory";
import { feverContent } from "./content/fever";
import { handContent } from "./content/hand";
import { vasculitisContent } from "./content/vasculitis";
import { versusContent } from "./content/versus";
import { allergyContent } from "./content/allergy";
import { scenarioContent } from "./content/scenario";
import { raContent } from "./content/ra";
import { anaphylaxisContent } from "./content/anaphylaxis";

const D = { review: "draft" as const, sources: [] as string[] };

export const hall: Hall = {
  id: "meneki", no: 9, title: "免疫・膠原病ホール",
  catch: "味方のはずの免疫が、自分を攻める。抗体と関節と血管を読み解こう。展示をクリアしてスタンプを10つ集めよう。",
  ticketNote: "光る核に、病気の名前が書いてある。まちがいは収蔵庫へ",
  map: {
    viewBox: "0 0 600 400", ariaLabel: "免疫・膠原病ホールの館内図", hint: "タップすると、その展示室へ移動します",
    organs: [
      { go: "w-ab", label: "自己抗体のウィングへ",
        svg: `<path d="M130 200 L130 120 L80 60 M130 120 L180 60" stroke="#1C1537" stroke-width="18" stroke-linecap="round" fill="none"/>
        <path d="M130 200 L130 120 L80 60 M130 120 L180 60" stroke="var(--mint)" stroke-width="11" stroke-linecap="round" fill="none"/>
        <circle class="eye" cx="120" cy="150" r="5" fill="#1C1537"/><circle class="eye" cx="140" cy="150" r="5" fill="#1C1537"/><path d="M122 166 Q130 172 138 166" stroke="#1C1537" stroke-width="3" fill="none"/>
        <text x="130" y="236" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">自己抗体</text>` },
      { go: "w-joint", label: "関節と血管のウィングへ",
        svg: `<rect x="270" y="50" width="34" height="80" rx="16" fill="#F6D9BE" stroke="#1C1537" stroke-width="4"/><rect x="270" y="140" width="34" height="70" rx="16" fill="#F6D9BE" stroke="#1C1537" stroke-width="4"/>
        <ellipse cx="287" cy="135" rx="26" ry="14" fill="var(--tomato)" opacity=".6" stroke="#1C1537" stroke-width="3"/>
        <path d="M340 60 C360 100 330 140 350 200" stroke="var(--liver)" stroke-width="10" fill="none" stroke-linecap="round"/>
        <text x="310" y="236" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">関節と血管</text>${face(287, 85, 0.5)}` },
      { go: "w-allergy", label: "アレルギーのウィングへ",
        svg: `<circle cx="490" cy="120" r="50" fill="var(--sun)" stroke="#1C1537" stroke-width="4"/>
        ${[[0, -64], [56, -32], [56, 32], [0, 64], [-56, 32], [-56, -32]].map(([x, y]) => `<circle cx="${490 + x}" cy="${120 + y}" r="12" fill="var(--pink)" stroke="#1C1537" stroke-width="3"/>`).join("")}
        <circle class="eye" cx="474" cy="112" r="6" fill="#1C1537"/><circle class="eye" cx="506" cy="112" r="6" fill="#1C1537"/><path d="M478 134 Q490 142 502 134" stroke="#1C1537" stroke-width="4" fill="none"/>
        <text x="490" y="226" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">アレルギー</text>` },
      { go: "w-er", label: "免疫ERへ",
        svg: `<circle cx="300" cy="310" r="40" fill="var(--tomato)" stroke="#1C1537" stroke-width="4"/>
        <text x="300" y="305" text-anchor="middle" font-family="Dela Gothic One" font-size="20" fill="#fff">ER</text>${face(300, 322, 0.7)}
        <text x="300" y="374" text-anchor="middle" font-family="Dela Gothic One" font-size="14" fill="var(--ink)">免疫ER</text>` },
    ],
  },
  wings: [
    { id: "w-ab", label: "自己抗体", color: "mint", headline: "光る核を読む",
      exhibits: [
        { id: "ana", no: 1, type: "Custom", kind: "ana", title: "抗核抗体の光り方", stampLabel: "抗核抗体",
          how: "蛍光顕微鏡の細胞の光り方から染色型を当て、関係する抗体や病気を答えよう。両方正解を通算4回でスタンプ。",
          // TODO(review) カンペの内容は記憶から書いた
          cheatSheet: { ...D, title: "抗核抗体の染色型",
            html: `<table><tr><th>均質型</th><td>抗DNA抗体・抗ヒストン抗体（SLE、薬剤性ループス）</td></tr><tr><th>辺縁型</th><td>抗dsDNA抗体（SLE）</td></tr><tr><th>斑紋型</th><td>抗U1-RNP、抗Sm、抗SS-A、抗SS-B抗体（MCTD、SLE、Sjögren症候群）</td></tr><tr><th>散在斑紋型</th><td>抗セントロメア抗体（限局皮膚硬化型の全身性強皮症）</td></tr><tr><th>核小体型</th><td>全身性強皮症</td></tr></table>` },
          data: anaContent },
        { id: "memory", no: 2, type: "MemoryMatch", title: "自己抗体 神経衰弱", stampLabel: "抗体",
          how: "自己抗体と病気のカードをペアにしよう。全部そろえるとスタンプ。", data: memoryContent },
        { id: "fever", no: 3, type: "DiagnosisLab", title: "熱と関節痛ラボ", stampLabel: "膠原病",
          how: "熱や関節痛の患者が次々やってくる。予算内で検査を選んで診断しよう。4人正解でスタンプ。", data: feverContent },
      ] },
    { id: "w-joint", label: "関節と血管", color: "tomato", labelText: "light", headline: "どこが腫れる？どの太さ？",
      exhibits: [
        { id: "hand", no: 4, type: "Custom", kind: "tapMap", title: "手の関節をタップ", stampLabel: "関節",
          how: "症状から、侵されている手の関節をタップしよう。複数あれば全部選んで決定。通算4回正解でスタンプ。", data: handContent },
        { id: "ra", no: 5, type: "Custom", kind: "criteria", title: "関節リウマチの分類基準", stampLabel: "RA基準", how: "2010年ACR/EULAR分類基準で点数がつく所見を全部チェックし、6点に届くか判断しよう。両方正解を通算3回でスタンプ。", cheatSheet: { review: "draft", sources: ["Aletaha D, et al. Arthritis Rheum 2010;62:2569"], title: "2010年ACR/EULAR分類基準（10点中6点以上）", html: `<table><tr><th>関節</th><td>大関節1か所 0／大関節2〜10か所 1／小関節1〜3か所 2／小関節4〜10か所 3／11か所以上（小関節を含む）5</td></tr><tr><th>血清</th><td>RF・抗CCP抗体ともに陰性 0／どちらか低値陽性 2／どちらか高値陽性（上限の3倍超）3</td></tr><tr><th>急性期反応</th><td>CRP・赤沈ともに正常 0／どちらか異常 1</td></tr><tr><th>持続期間</th><td>6週未満 0／6週以上 1</td></tr></table><p>前提：1か所以上の滑膜炎があり、他の病気で説明できないこと。朝のこわばり・リウマトイド結節・X線所見は点数に入らない。</p>` }, data: raContent },
        { id: "vasc", no: 6, type: "Custom", kind: "grid", title: "血管炎の太さ", stampLabel: "血管炎",
          how: "症状と検査から、血管炎を大きさで分けよう。通算4人正解でスタンプ。",
          cheatSheet: { ...D, title: "血管炎の分類（Chapel Hill 2012）",
            html: `<table><tr><th>大型</th><td>高安動脈炎、巨細胞性動脈炎</td></tr><tr><th>中型</th><td>結節性多発動脈炎、川崎病</td></tr><tr><th>小型（ANCA）</th><td>顕微鏡的多発血管炎、多発血管炎性肉芽腫症、好酸球性多発血管炎性肉芽腫症</td></tr><tr><th>小型（免疫複合体）</th><td>IgA血管炎、クリオグロブリン血症性血管炎、抗GBM病</td></tr></table>` },
          data: vasculitisContent },
        { id: "versus", no: 7, type: "VersusQuiz", title: "ヒントはどっちの味方？", stampLabel: "対決",
          how: "ヒントがどちらの病気のものか左右で答えよう。6問中5問以上でスタンプ。", data: versusContent },
      ] },
    { id: "w-allergy", label: "アレルギー", color: "sun", headline: "4つの型",
      exhibits: [
        { id: "allergy", no: 8, type: "Custom", kind: "grid", title: "アレルギーの4つの型", stampLabel: "アレルギー",
          how: "病気がどの型のアレルギー反応かを選ぼう。通算4人正解でスタンプ。",
          // TODO(review) カンペの内容は記憶から書いた
          cheatSheet: { ...D, title: "アレルギーの4つの型（Coombs分類）",
            html: `<table><tr><th>I型</th><td>IgEと肥満細胞。数分。アナフィラキシー、じんましん、花粉症、喘息</td></tr><tr><th>II型</th><td>細胞の表面への抗体。自己免疫性溶血性貧血、ITP、Goodpasture症候群、不適合輸血</td></tr><tr><th>III型</th><td>免疫複合体。血清病、SLE、溶連菌感染後糸球体腎炎</td></tr><tr><th>IV型</th><td>T細胞。1〜2日。接触皮膚炎、ツベルクリン反応、移植片対宿主病</td></tr></table><p>受容体に対する抗体（バセドウ病、重症筋無力症）はII型に入れるか、V型として分ける。</p>` },
          data: allergyContent },
        { id: "anaphylaxis", no: 9, type: "Custom", kind: "criteria", title: "アナフィラキシーの診断", stampLabel: "アナフィラキシー", how: "所見から診断基準に入るものを全部チェックし、基準1・基準2・満たさないを判断しよう。両方正解を通算3回でスタンプ。", cheatSheet: { review: "draft", sources: ["日本アレルギー学会 アナフィラキシーガイドライン2022（2026年改訂版）"], title: "アナフィラキシー", html: `<table><tr><th>基準1</th><td>急速な皮膚・粘膜症状＋（重度の呼吸器症状／血圧低下・臓器不全／重度の消化器症状）の少なくとも1つ</td></tr><tr><th>基準2</th><td>既知・ほぼ確実なアレルゲンに曝露後、皮膚症状がなくても血圧低下・気管支攣縮・喉頭症状</td></tr><tr><th>血圧低下</th><td>成人：収縮期90未満／乳児〜10歳：70＋2×年齢 未満／ベースから30%超の低下</td></tr><tr><th>治療</th><td>アドレナリン0.01 mg/kgを大腿中央の前外側に筋注（最大 成人0.5 mg・小児0.3 mg）。5〜15分ごとに再投与。仰臥位で下肢挙上、急に立たせない。酸素、太い静脈路から生理食塩水</td></tr></table><p>二相性反応は成人の最大23%、小児の最大11%。院外ではエピペン®（筋注）やネフィー®（点鼻）。</p>` }, data: anaphylaxisContent },
      ] },
    { id: "w-er", label: "免疫ER", color: "cobalt", labelText: "light", headline: "暴走を止める",
      exhibits: [
        { id: "er", no: 10, type: "Custom", kind: "scenario", title: "免疫ER", stampLabel: "ER",
          how: "アナフィラキシー、強皮症腎クリーゼ、巨細胞性動脈炎。次の一手を選ぼう。ミス1回までならクリア、通算2シナリオでスタンプ。", data: scenarioContent },
      ] },
  ],
  gacha: {
    wing: "w-ab", title: "免疫の仲間ガチャ", machineLabel: "免疫", intro: "体を守る、たくさんの仲間たち。",
    cost: 30, dupRefund: 10, pityAfterDups: 4,
    // TODO(review) 解説文
    items: [
      { ...D, id: "igg", name: "IgG", rarity: 1, weight: 22, color: "#22C1A0", text: "いちばん多い抗体。胎盤を通る。" },
      { ...D, id: "igm", name: "IgM", rarity: 2, weight: 14, color: "#3D5AFE", text: "5量体。感染の最初に出てくる。" },
      { ...D, id: "iga", name: "IgA", rarity: 2, weight: 14, color: "#FFC933", text: "粘膜と母乳を守る2量体。" },
      { ...D, id: "mac", name: "マクロファージ", rarity: 1, weight: 12, color: "#C8A27A", text: "なんでも食べる掃除屋。抗原を見せる係も。" },
      { ...D, id: "ige", name: "IgE", rarity: 2, weight: 10, color: "#FF7AB6", text: "肥満細胞にくっつき、アレルギーと寄生虫に。" },
      { ...D, id: "c3", name: "補体C3", rarity: 3, weight: 8, color: "#8BD450", text: "補体の中心。下がる腎炎を覚えよう。" },
      { ...D, id: "dc", name: "樹状細胞", rarity: 3, weight: 7, color: "#FF5A36", text: "抗原をT細胞に見せる、いちばんの先生。" },
      { ...D, id: "treg", name: "制御性T細胞", rarity: 3, weight: 7, color: "#9EC8FF", text: "免疫のブレーキ。FOXP3が目印。" },
      { ...D, id: "igd", name: "IgD", rarity: 4, weight: 6, color: "#F3EEDF", text: "B細胞の表面にいる、なぞの多い抗体。" },
    ],
  },
  stampOrder: ["ana", "memory", "fever", "hand", "ra", "vasc", "versus", "allergy", "anaphylaxis", "er"],
};
