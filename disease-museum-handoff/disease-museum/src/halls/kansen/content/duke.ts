// 感染性心内膜炎の修正Duke診断基準（共通ゲーム criteria）。症例は架空。
// 出典：Li JS et al. Clin Infect Dis 2000;30:633（doi:10.1086/313753、PubMedの抄録で「疑い」の定義を照合 2026-12）。
//   確定：大基準2つ、大1＋小3、小5。疑い：大1＋小1、小3。2023年にDuke-ISCVID基準が出たが国試は修正Dukeで出る
import type { CriteriaData } from "../../../engine/games/criteria.schema";

const M = { review: "draft" as const, sources: ["Li JS, et al. Proposed modifications to the Duke criteria. Clin Infect Dis 2000;30:633-8. doi:10.1086/313753", "感染性心内膜炎の予防と治療に関するガイドライン（2017年改訂版、日本循環器学会）"] };
const it = (text: string, counts: boolean) => ({ text, counts });
const OPTS = ["確定（definite）", "疑い（possible）", "否定的"];

export const dukeContent: CriteriaData = {
  stampAt: 3,
  cases: [
    { ...M, id: "def2", who: "58歳 男性 抜歯の3週間後から発熱", criteria: "修正Dukeの大基準",
      items: [it("血液培養2セットから緑色レンサ球菌", true), it("経食道心エコーで僧帽弁に疣腫", true), it("CRP 8.2 mg/dL", false), it("白血球 13,000/μL", false)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "大基準は「典型的な菌が2セット以上」と「心エコーで疣腫・膿瘍・人工弁の新たな離開、新たな弁逆流」。大基準2つで確定。CRPや白血球は基準に入らない。" },
    { ...M, id: "def13", who: "34歳 男性 静注薬物の使用歴", criteria: "修正Dukeの基準（大基準と小基準）",
      items: [it("血液培養2セットから黄色ブドウ球菌", true), it("体温 38.9℃", true), it("静注薬物の使用", true), it("手のひらに痛くない紅斑（Janeway病変）", true), it("心エコーで疣腫は見えない", false)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "大基準1（黄色ブドウ球菌は院内感染でも大基準）＋小基準3（38.0℃以上の発熱、素因＝静注薬物、血管現象＝Janeway病変）で確定。経胸壁で見えなければ経食道エコーで探す。" },
    { ...M, id: "poss", who: "66歳 女性 大動脈弁置換術後", criteria: "修正Dukeの基準（大基準と小基準）",
      items: [it("人工弁（心内膜炎の素因）", true), it("体温 38.4℃", true), it("指先に痛い結節（Osler結節）", true), it("血液培養 陰性（抗菌薬を飲んでいた）", false), it("心エコー所見なし", false)],
      question: "判断は？", options: OPTS, answer: 1,
      explanation: "小基準3つ（素因、発熱、免疫学的現象＝Osler結節）で「疑い」。先に抗菌薬が入ると培養が陰性になるので、抗菌薬を止めて3セット以上採り直し、経食道エコーを。" },
    { ...M, id: "def5", who: "45歳 男性 僧帽弁逸脱症（逆流あり）", criteria: "修正Dukeの小基準",
      items: [it("逆流を伴う僧帽弁逸脱（素因）", true), it("体温 38.2℃", true), it("眼底に中心が白い出血（Roth斑）", true), it("脾梗塞", true), it("血液培養1セットだけから非典型的な菌", true), it("糖尿病", false)],
      question: "判断は？", options: OPTS, answer: 0,
      explanation: "小基準5つ（素因、発熱、Roth斑＝免疫学的現象、脾梗塞＝血管現象、大基準に届かない菌の証拠）で確定。糖尿病は素因に入らない。" },
  ],
};
