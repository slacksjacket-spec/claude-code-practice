// START法のトリアージ（日本DMATのSTART変法＝Modified START in Japan）。
// 和歌山県 DMAT講義資料（kougi04.pdf）と照合済み：呼吸数は30回/分以上または9回/分以下で赤、循環は橈骨動脈の触知で評価し、
// 明らかな循環不全の徴候があれば触知によらず赤を許容。毛細血管再充満時間（CRT）は災害時の循環評価に適さないとして使わない
export type Tag = "green" | "yellow" | "red" | "black";
export const TAG_LABEL: Record<Tag, string> = { green: "緑（III）", yellow: "黄（II）", red: "赤（I）", black: "黒（0）" };
export const TAGS: Tag[] = ["red", "yellow", "green", "black"];
export interface Pt { walks: boolean; breathes: boolean; rr: number; radial: boolean; crt: number; obeys: boolean; shock?: boolean }
/** 色と、その理由 */
export function start(p: Pt): [Tag, string] {
  if (p.walks) return ["green", "歩ける → 緑"];
  if (!p.breathes) return ["black", "気道を確保しても呼吸がない → 黒"];
  if (p.rr >= 30 || p.rr <= 9) return ["red", "呼吸数が30回/分以上、または9回/分以下 → 赤"];
  if (!p.radial) return ["red", "橈骨動脈が触れない → 赤"];
  if (p.shock) return ["red", "脈は触れるが、明らかな循環不全の徴候（蒼白・冷汗、弱い脈、脈拍120回/分超） → 赤"];
  if (!p.obeys) return ["red", "簡単な指示に従えない → 赤"];
  return ["yellow", p.crt > 2 ? "歩けないが、呼吸・循環・意識は保たれる → 黄（日本のSTART変法では毛細血管再充満時間は使わない）" : "歩けないが、呼吸・循環・意識は保たれる → 黄"];
}
