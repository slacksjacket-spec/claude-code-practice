// 人口動態統計の分母（共通ゲーム grid）。
// 出典：厚生労働省「厚生労働統計に用いる主な比率及び用語の解説」・人口動態統計（確定数）の概況で定義を照合（2026-12）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["厚生労働省 厚生労働統計に用いる主な比率及び用語の解説 https://www.mhlw.go.jp/toukei/kaisetu/index-hw.html"] };
const c = (id: string, name: string, cell: string, explanation: string) => ({ ...M, id, who: "指標", signs: [name], cell, explanation });

export const vitalContent: GridData = {
  rowLabels: ["人口・出生", "出産"],
  colLabels: ["", ""],
  cells: [
    { id: "pop", row: 0, col: 0, label: "人口" },
    { id: "birth", row: 0, col: 1, label: "出生数" },
    { id: "deliv", row: 1, col: 0, label: "出産数", sub: "出生＋死産" },
    { id: "peri", row: 1, col: 1, label: "出生＋妊娠満22週以後の死産" },
  ],
  question: "この指標の分母は？",
  stampAt: 4,
  cases: [
    c("crude", "粗死亡率（千対）", "pop", "人口千対。高齢化の影響を除くには年齢調整死亡率（基準人口は2015年モデル人口）を使う。"),
    c("birthrate", "出生率（千対）", "pop", "人口千対。合計特殊出生率は15〜49歳の女性の年齢別出生率を合計したもの。"),
    c("infant", "乳児死亡率", "birth", "出生千対。乳児死亡は生後1年未満の死亡。新生児死亡（生後4週未満）、早期新生児死亡（生後1週未満）も出生千対。"),
    c("neonatal", "新生児死亡率", "birth", "出生千対。生後4週（28日）未満の死亡。"),
    c("stillbirth", "死産率", "deliv", "出産（出生＋死産）千対。死産は妊娠満12週以後の死児の出産。"),
    c("maternal", "妊産婦死亡率（10万対）", "deliv", "出産（出生＋死産）10万対。妊娠中または妊娠終了後満42日未満の、妊娠に関連した原因による死亡。国際比較では出生10万対を使うこともある。"),
    c("perinatal", "周産期死亡率", "peri", "出産（出生＋妊娠満22週以後の死産）千対。周産期死亡＝妊娠満22週以後の死産＋早期新生児死亡。"),
  ],
};
