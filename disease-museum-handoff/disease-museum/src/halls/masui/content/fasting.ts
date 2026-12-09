// 術前の絶飲食（共通ゲーム grid）。
// 出典：日本麻酔科学会 術前絶飲食ガイドライン（2012）：清澄水2時間、母乳4時間、人工乳・牛乳6時間。固形物は日本のガイドラインに記載がなく、米国麻酔科学会の目安（軽食6時間、揚げ物・肉8時間）。二次資料で照合（2026-12）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: ["日本麻酔科学会 術前絶飲食ガイドライン（2012）", "米国麻酔科学会 Practice Guidelines for Preoperative Fasting"] };
const c = (id: string, who: string, food: string, cell: string, explanation: string) => ({ ...M, id, who, signs: [food], cell, explanation });

export const fastingContent: GridData = {
  rowLabels: ["麻酔導入の"],
  colLabels: ["2時間前", "4時間前", "6時間前", "8時間前"],
  cells: [
    { id: "h2", row: 0, col: 0, label: "2時間前", sub: "清澄水" },
    { id: "h4", row: 0, col: 1, label: "4時間前", sub: "母乳" },
    { id: "h6", row: 0, col: 2, label: "6時間前", sub: "人工乳・牛乳・軽食" },
    { id: "h8", row: 0, col: 3, label: "8時間前", sub: "脂っこい食事" },
  ],
  question: "いつまでなら口にしてよい？",
  stampAt: 4,
  cases: [
    c("water", "成人", "水・お茶・経口補水液", "h2", "清澄水は年齢を問わず2時間前まで。脱水を防ぎ、口渇や不安も減らせる。"),
    c("coffee", "成人", "ミルクを入れないコーヒー", "h2", "ミルクや果肉の入らない透明な飲み物は清澄水と同じ扱い。"),
    c("breast", "生後4か月", "母乳", "h4", "母乳は4時間前まで。"),
    c("formula", "生後6か月", "人工乳（粉ミルク）", "h6", "人工乳は6時間前まで。"),
    c("milk", "成人", "牛乳", "h6", "牛乳は胃にとどまりやすいので6時間前まで（米国麻酔科学会の目安）。"),
    c("toast", "成人", "トーストの軽い朝食", "h6", "軽食は6時間前まで（米国麻酔科学会の目安）。日本のガイドラインは固形物の時間を決めていない。"),
    c("fried", "成人", "揚げ物や肉の食事", "h8", "脂肪の多い食事は胃からなかなか出ないので8時間以上（米国麻酔科学会の目安）。"),
  ],
};
