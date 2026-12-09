// 入院形態すごろく（AlgorithmBoard）。症例は架空。
// 出典：精神保健及び精神障害者福祉に関する法律 第21・29・29条の2・33・33条の6（e-Govの原文で照合、2026-12）。
//   2024年4月施行の改正で、家族等がいない・全員が意思表示しないときは市町村長の同意で医療保護入院。医療保護入院は6か月以内で期間を定める
import type { ExhibitOf } from "../../../engine/schema";

const M = { review: "draft" as const, sources: ["精神保健及び精神障害者福祉に関する法律（e-Gov法令検索）https://laws.e-gov.go.jp/law/325AC0100000123"] };

export const admissionContent: ExhibitOf<"AlgorithmBoard">["data"] = {
  stampAt: 4,
  nodes: [
    { id: "consent", label: "本人の同意", question: "本人は入院に同意している？", options: [{ value: "yes", label: "同意している" }, { value: "no", label: "同意しない・できない" }] },
    { id: "harm", label: "自傷他害", question: "精神障害のために自傷他害のおそれがある？", options: [{ value: "yes", label: "ある" }, { value: "no", label: "ない" }] },
    { id: "doctors", label: "指定医", question: "精神保健指定医の診察は？", options: [{ value: "two", label: "2人の指定医が一致して必要と判断" }, { value: "one", label: "急を要し、指定医1人しかいない" }] },
    { id: "family", label: "家族等", question: "家族等の同意は？", options: [{ value: "yes", label: "得られた" }, { value: "no", label: "急を要するが、家族等に連絡がつかない" }, { value: "none", label: "家族等がいない" }] },
  ],
  goalLabel: "入院形態",
  treatments: ["任意入院", "措置入院（都道府県知事の命令）", "緊急措置入院（72時間まで）", "医療保護入院", "応急入院（72時間まで）"],
  patients: [
    { ...M, card: { 年齢: "35", 状況: "うつ病。自分から入院して休みたいと言う" }, path: ["consent", "goal"], answers: { consent: "yes" }, treatments: [0],
      explanation: "本人の同意による任意入院が原則。" },
    { ...M, card: { 年齢: "28", 状況: "幻聴に命令されて包丁を持ち出し、近所の人を襲おうとした", 診察: "指定医2名" }, path: ["consent", "harm", "doctors", "goal"], answers: { consent: "no", harm: "yes", doctors: "two" }, treatments: [1],
      explanation: "自傷他害のおそれがあり、2名の指定医が一致すれば、知事の命令で措置入院。" },
    { ...M, card: { 年齢: "40", 状況: "夜間、刃物を振り回して保護された", 診察: "指定医は1人しか間に合わない" }, path: ["consent", "harm", "doctors", "goal"], answers: { consent: "no", harm: "yes", doctors: "one" }, treatments: [2],
      explanation: "急を要するときは指定医1名で緊急措置入院（72時間以内）。その間に正式な措置診察。" },
    { ...M, card: { 年齢: "70", 状況: "認知症で、食事や服薬ができず入院が必要。本人は判断できない", 家族: "息子が同意" }, path: ["consent", "harm", "family", "goal"], answers: { consent: "no", harm: "no", family: "yes" }, treatments: [3],
      explanation: "自傷他害はないが入院が必要で、本人が同意できない。指定医1名の診察と家族等の同意で医療保護入院。" },
    { ...M, card: { 年齢: "30", 状況: "深夜、躁状態で入院が必要だが拒否。直ちに入院させないと保護に著しく支障", 家族: "遠方の兄がいるが連絡がつかない" }, path: ["consent", "harm", "family", "goal"], answers: { consent: "no", harm: "no", family: "no" }, treatments: [4],
      explanation: "急を要し、家族等の同意を得ることができないときは応急入院（知事が指定した病院、指定医の診察、72時間まで）。" },
    { ...M, card: { 年齢: "55", 状況: "統合失調症の再燃。入院が必要だが拒否。自傷他害はない", 家族: "身寄りがない" }, path: ["consent", "harm", "family", "goal"], answers: { consent: "no", harm: "no", family: "none" }, treatments: [3],
      explanation: "家族等がいない（または全員が意思表示しない）ときは、居住地の市町村長の同意で医療保護入院（2024年4月の改正で明記）。" },
    { ...M, card: { 年齢: "22", 状況: "統合失調症。入院を拒むが、自傷他害はない", 家族: "母が同意" }, path: ["consent", "harm", "family", "goal"], answers: { consent: "no", harm: "no", family: "yes" }, treatments: [3],
      explanation: "指定医1名が入院が必要と判断し、家族等（母）が同意すれば医療保護入院。6か月以内で入院期間を定め、更新するときは改めて手続きをする。" },
  ],
};
