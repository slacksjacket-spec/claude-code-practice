// 予防接種の種類と間隔（共通ゲーム grid）。
// 出典：厚生労働省「ワクチンの接種間隔の規定変更に関するお知らせ」（2020年10月）。注射生ワクチンどうしは27日以上、それ以外の組み合わせは制限なし。
// 対象と時期は予防接種法施行令 第3条（MR 生後12〜24月、BCG 1歳まで、HPV 小6〜高1相当の女子）と厚生労働省「定期接種実施要領」（注射生ワクチン間は27日以上、ロタは出生14週6日後まで）の原文で照合（2026-12）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["厚生労働省 ワクチンの接種間隔の規定変更に関するお知らせ https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou03/rota_index_00003.html", "厚生労働省 定期接種実施要領 https://www.mhlw.go.jp/content/001744583.pdf"] };

export const vaccineContent: GridData = {
  rowLabels: ["種類"],
  colLabels: ["注射の生", "経口の生", "不活化"],
  cells: [
    { id: "live", row: 0, col: 0, label: "注射生ワクチン", sub: "BCG・MR・水痘など" },
    { id: "oral", row: 0, col: 1, label: "経口生ワクチン", sub: "ロタ" },
    { id: "inact", row: 0, col: 2, label: "不活化ワクチン", sub: "トキソイドを含む" },
  ],
  question: "最初に打ったワクチンの種類は？",
  treatQuestion: "次のワクチンまでの間隔は？",
  treatments: ["27日以上あける", "間隔の制限はない（同時接種もできる）"],
  stampAt: 4,
  cases: [
    { ...M, id: "mr-var", who: "1歳 男児", signs: ["今日MRワクチンを打った", "次は水痘ワクチンを打ちたい"], cell: "live", treatment: 0,
      explanation: "MRは注射の生ワクチン。注射生ワクチンのあとに別の注射生ワクチンを打つときだけ27日以上あける（同じ日の同時接種はできる）。" },
    { ...M, id: "mr-dtp", who: "1歳 女児", signs: ["今日MRワクチンを打った", "次は五種混合の追加接種"], cell: "live", treatment: 1,
      explanation: "注射生ワクチンのあとでも、次が不活化ワクチンなら間隔の制限はない（2020年10月から）。" },
    { ...M, id: "bcg-mr", who: "11か月 男児", signs: ["先週BCGを打った", "1歳になったらMR"], cell: "live", treatment: 0,
      explanation: "BCGも注射生ワクチンとして扱う。次の注射生ワクチン（MR）まで27日以上。" },
    { ...M, id: "rota", who: "2か月 女児", signs: ["今日ロタウイルスワクチンを飲んだ", "次はHib・肺炎球菌・B型肝炎"], cell: "oral", treatment: 1,
      explanation: "ロタは経口の生ワクチン。経口生ワクチンのあとは間隔の制限がない。初回は生後14週6日までに（腸重積のリスクが上がる前に）。" },
    { ...M, id: "hbv", who: "2か月 男児", signs: ["今日B型肝炎ワクチンを打った", "次はBCG"], cell: "inact", treatment: 1,
      explanation: "不活化ワクチンのあとは、どのワクチンとも間隔の制限はない。" },
    { ...M, id: "hpv", who: "中学1年 女子", signs: ["HPVワクチン", "次はインフルエンザワクチン"], cell: "inact", treatment: 1,
      explanation: "HPVは不活化ワクチン。同じワクチンを複数回打つときは、それぞれの決められた間隔を守る。" },
    { ...M, id: "var-mumps", who: "1歳 男児", signs: ["今日水痘ワクチンを打った", "次はおたふくかぜワクチン（任意接種）"], cell: "live", treatment: 0,
      explanation: "水痘もおたふくかぜも注射の生ワクチン。27日以上あける（または同じ日に同時接種）。" },
  ],
};
