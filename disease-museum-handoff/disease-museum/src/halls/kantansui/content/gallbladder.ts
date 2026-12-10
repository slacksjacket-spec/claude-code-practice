// 胆のうの4マス（共通ゲーム grid）。症例はすべて架空。
// 出典：胆石症診療ガイドライン2021（日本消化器病学会、学会公開PDF）で照合（2026-12）：無症状胆嚢結石は予防的胆摘を推奨しない。
//   胆嚢癌の高危険群（3 cm以上の大結石、10 mm以上のポリープ、陶器様胆嚢、壁肥厚、充満結石）は胆摘を検討。陶器様胆嚢の癌合併は近年の報告で約6%
// TODO(review) 無石胆嚢炎の対応（急性胆管炎・胆嚢炎診療ガイドライン、jshbps.jp）
import type { GridData } from "../../../engine/games/grid.schema";

const M = { review: "draft" as const, sources: [] as string[] };

export const gallbladderContent: GridData = {
  rowLabels: ["胆石あり", "胆石なし"],
  colLabels: ["症状あり", "症状なし"],
  cells: [
    { id: "sx", row: 0, col: 0, label: "症候性胆石・胆嚢炎" },
    { id: "asx", row: 0, col: 1, label: "無症候性胆石" },
    { id: "acalc", row: 1, col: 0, label: "無石胆嚢炎" },
    { id: "lesion", row: 1, col: 1, label: "隆起・壁肥厚", sub: "ポリープ・腺筋腫症" },
  ],
  question: "どのマス？",
  treatQuestion: "対応は？",
  treatments: [
    "腹腔鏡下胆嚢摘出術",
    "経過観察",
    "抗菌薬と胆嚢ドレナージ（全身状態が悪いとき）",
    "胆嚢摘出（癌を否定できない）",
  ],
  stampAt: 4,
  cases: [
    { ...M, id: "colic", who: "45歳 女性", signs: ["脂っこい食事のあと右季肋部痛をくり返す", "数時間でおさまる", "エコーで胆石"], cell: "sx", treatment: 0,
      explanation: "症状のある胆石（胆石発作）は腹腔鏡下胆嚢摘出術の適応。" },
    { ...M, id: "cholecystitis", who: "58歳 女性", signs: ["発熱と右季肋部痛", "Murphy徴候 陽性", "胆嚢の腫大と壁肥厚、頸部に結石が嵌頓"], cell: "sx", treatment: 0,
      explanation: "急性胆嚢炎。手術に耐えられれば、早期の腹腔鏡下胆嚢摘出術。耐えられなければ胆嚢ドレナージで落ち着かせる。" },
    { ...M, id: "silent", who: "55歳 男性", signs: ["健診のエコーで胆石", "症状はない", "胆嚢壁は正常"], cell: "asx", treatment: 1,
      explanation: "無症候性胆石は原則として経過観察。" },
    { ...M, id: "porcelain", who: "75歳 女性", signs: ["症状はない", "胆石あり", "CTで胆嚢の壁が卵の殻のように石灰化"], cell: "asx", treatment: 3,
      explanation: "陶器様胆嚢。胆嚢癌の高危険群のひとつとして、症状がなくても胆摘を考える（無症候性胆石の例外）。ただし近年の報告では癌の合併は約6%で、かつて言われたほど高くはない。" },
    { ...M, id: "acalculous", who: "70歳 男性", signs: ["広範囲の熱傷でICUに入院中", "長く絶食、中心静脈栄養", "発熱、胆嚢腫大、結石なし"], cell: "acalc", treatment: 2,
      explanation: "重症患者・絶食・中心静脈栄養で胆汁がうっ滞して起こる。壊疽や穿孔を起こしやすく、抗菌薬と経皮的胆嚢ドレナージ。" },
    { ...M, id: "polyp", who: "52歳 男性", signs: ["健診のエコーで胆嚢ポリープ", "広基性で12 mm", "症状はない"], cell: "lesion", treatment: 3,
      explanation: "10 mm以上、広基性、増大するポリープは胆嚢癌を否定できないので胆摘。" },
    { ...M, id: "cholesterol", who: "40歳 女性", signs: ["健診のエコーで胆嚢ポリープ", "有茎性で5 mm、多発", "症状はない"], cell: "lesion", treatment: 1,
      explanation: "小さく有茎性・多発はコレステロールポリープが多い。経過観察。" },
    { ...M, id: "adenomyo", who: "50歳 女性", signs: ["健診のエコーで胆嚢の壁肥厚", "壁の中に小さな嚢胞（RAS）とコメット様エコー", "症状はない"], cell: "lesion", treatment: 1,
      explanation: "胆嚢腺筋腫症。壁の中のRokitansky-Aschoff洞が増える良性の病変。経過観察。" },
  ],
};
