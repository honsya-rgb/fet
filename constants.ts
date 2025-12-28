
import { Question, FuzzyQuestion, Axis } from './types';

export const AXIS_X_THRESHOLD = 2;
export const FINAL_SIGN_THRESHOLD = 1;

export const MAIN_QUESTIONS: Question[] = [
  // S_I: 行動の起点 (Left: S, Right: I)
  // Q1-3 は S（犠牲/受動）的、Q4 は I（介入/能動）的
  { id: 1, axis: "S_I", weight: -1, text: "相手のために動いているうちに、自分の判断を後回しにする流れが自然に続いてしまう。" },
  { id: 2, axis: "S_I", weight: -1, text: "関係を保つために、違和感を感じても行動を止めない選択を重ねやすい。" },
  { id: 3, axis: "S_I", weight: -1, text: "自分が動かなければ状況が崩れると感じ、手を引く判断が遅れる。" },
  { id: 4, axis: "S_I", weight: 1, text: "相手がどうであれ、自分が動く前提で関係を考えてしまう。" },
  
  // O_C: 世界の捉え方 (Left: O, Right: C)
  // Q5-8 は C（構造/観測/ズレの許容）的
  { id: 5, axis: "O_C", weight: 1, text: "相手の価値観や前提が自分と噛み合わないままでも、関係を続けてしまう。" },
  { id: 6, axis: "O_C", weight: 1, text: "理解し合えていない感覚が残っていても、距離を変えない選択をする。" },
  { id: 7, axis: "O_C", weight: 1, text: "同じ出来事でも、相手と意味の取り方がズレたまま進んでしまうことが多い。" },
  { id: 8, axis: "O_C", weight: 1, text: "根本的な前提が違うと感じながらも、その違いを修正しないまま関わり続ける。" },
  
  // D_S: 決定と責任の所在 (Left: D, Right: S)
  // Q9-12 は S（流れに委ねる）的
  { id: 9, axis: "D_S", weight: 1, text: "決断を自分で下すより、流れや相手に委ねた方が関係が保たれると感じる。" },
  { id: 10, axis: "D_S", weight: 1, text: "自分が決めるより、相手の判断に合わせて動く方が楽だと感じる。" },
  { id: 11, axis: "D_S", weight: 1, text: "重要な局面でも、決断を引き取らずに関係を続ける選択をしてしまう。" },
  { id: 12, axis: "D_S", weight: 1, text: "決めないまま進むことで、関係が維持されている感覚がある。" },
  
  // F_R: 未完循環への態度 (Left: F, Right: R)
  // Q13-16 は R（反復/未完）的
  { id: 13, axis: "F_R", weight: 1, text: "物事がはっきり終わらない状態のまま、関係が続くことに慣れている。" },
  { id: 14, axis: "F_R", weight: 1, text: "区切りをつけるより、未完のまま関わり続ける選択をしやすい。" },
  { id: 15, axis: "F_R", weight: 1, text: "終わらせる理由が見つからないまま、同じやり取りを繰り返すことがある。" },
  { id: 16, axis: "F_R", weight: 1, text: "曖昧な状態が続いても、関係を止める判断に至らない。" },
  
  // A_E: 自己保存の核 (Left: A, Right: E)
  // Q17-20 は A（愛着/依存）的。AをNegative(-), EをPositive(+)とする
  { id: 17, axis: "A_E", weight: -1, text: "相手と関わることで、自分が何者かを確認している感覚がある。" },
  { id: 18, axis: "A_E", weight: -1, text: "この関係がなくなったときの自分を想像しにくい。" },
  { id: 19, axis: "A_E", weight: -1, text: "相手との関係が、自分の立ち位置を決める基準になっている。" },
  { id: 20, axis: "A_E", weight: -1, text: "関係を離れる選択が、自分の輪郭を失うことに直結する気がする。" }
];

export const FUZZY_QUESTIONS: Record<Axis, FuzzyQuestion> = {
  "S_I": { id: "f_si", axis: "S_I", text: "どちらかといえば、自分の意志で動く(YES)ことが多い？" },
  "O_C": { id: "f_oc", axis: "O_C", text: "理解よりも、ズレたままの構造を受け入れる(YES)性質が強い？" },
  "D_S": { id: "f_ds", axis: "D_S", text: "物事を決めるより、流れに任せてしまいたい(YES)？" },
  "F_R": { id: "f_fr", axis: "F_R", text: "物事を完結させるより、未完のまま回し続けたい(YES)？" },
  "A_E": { id: "f_ae", axis: "A_E", text: "誰かとの愛着よりも、自分一人で完結していたい(YES)？" }
};

export const SCALE_MAP = {
  "はい": 2,
  "どちらかといえばはい": 1,
  "どちらともいえない": 0,
  "どちらかといえばいいえ": -1,
  "いいえ": -2
};

export const AXES_ORDER: Axis[] = ['S_I', 'O_C', 'D_S', 'F_R', 'A_E'];
