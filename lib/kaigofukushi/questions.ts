import type { KaigoQuestion } from "./types";
import importedQuestions from "./imported-questions.json";

export const kaigoSubjects = [
  { id: 1, name: "人間の尊厳と自立" },
  { id: 2, name: "人間関係とコミュニケーション" },
  { id: 3, name: "社会の理解" },
  { id: 4, name: "介護の基本" },
  { id: 5, name: "コミュニケーション技術" },
  { id: 6, name: "生活支援技術" },
  { id: 7, name: "介護過程" },
  { id: 8, name: "発達と老化の理解" },
  { id: 9, name: "認知症の理解" },
  { id: 10, name: "障害の理解" },
  { id: 11, name: "こころとからだのしくみ" },
  { id: 12, name: "医療的ケア" },
  { id: 13, name: "総合問題" },
] as const;

export const kaigoYears = [
  { year: 2025, examRound: "第37回 令和6年度" },
  { year: 2024, examRound: "第36回 令和5年度" },
  { year: 2023, examRound: "第35回 令和4年度" },
  { year: 2022, examRound: "第34回 令和3年度" },
  { year: 2021, examRound: "第33回 令和2年度" },
] as const;

const seedQuestions: KaigoQuestion[] = [
  {
    id: "2025-001",
    year: 2025,
    examRound: "第37回 令和6年度",
    subjectId: 1,
    subjectName: "人間の尊厳と自立",
    number: 1,
    promptHtml:
      "次の記述のうち、<ruby>介護福祉職<rt>かいごふくししょく</rt></ruby>がアドボカシー（advocacy）の視点から行う対応として、最も適切なものを1つ選びなさい。",
    choices: [
      { id: "1", label: "1", html: "介護を行う前には、利用者に十分な説明をして同意を得る。" },
      { id: "2", label: "2", html: "利用者の介護計画を作成するときに、他職種に専門的な助言を求める。" },
      { id: "3", label: "3", html: "利用者個人の趣味を生かして、レクリエーション活動を行う。" },
      { id: "4", label: "4", html: "希望を言い出しにくい利用者の意思をくみ取り、その実現に向けて働きかける。" },
      { id: "5", label: "5", html: "視覚障害者が必要とする情報を、利用しやすいようにする。" },
    ],
    correctChoiceId: "4",
    explanationHtml:
      "アドボカシーは、本人の意思や権利を尊重し、必要に応じて代弁・支援する視点です。希望を言い出しにくい利用者の意思をくみ取って実現へ働きかける対応が最も適切です。",
  },
  {
    id: "2025-002",
    year: 2025,
    examRound: "第37回 令和6年度",
    subjectId: 1,
    subjectName: "人間の尊厳と自立",
    number: 2,
    promptHtml:
      "Aさん（83歳、女性、要介護3）は、脳梗塞の後遺症で左片麻痺があり、介護老人福祉施設で生活している。家族は「できることは自分で行ってほしい」と希望している。介護福祉職の対応として、最も適切なものを1つ選びなさい。",
    choices: [
      { id: "1", label: "1", html: "安全のため、すべての移動を介助する。" },
      { id: "2", label: "2", html: "家族の希望だけを優先して、本人の希望は確認しない。" },
      { id: "3", label: "3", html: "本人の能力と希望を確認し、自立を支える方法を一緒に考える。" },
      { id: "4", label: "4", html: "失敗を避けるため、活動の機会を減らす。" },
      { id: "5", label: "5", html: "本人の状態に関わらず毎日同じ介助を行う。" },
    ],
    correctChoiceId: "3",
    explanationHtml:
      "自立支援では、本人の残存能力、意思、生活目標を確認し、過介助にならない支援を行います。本人と相談しながら方法を考える選択肢が適切です。",
  },
  {
    id: "2025-003",
    year: 2025,
    examRound: "第37回 令和6年度",
    subjectId: 2,
    subjectName: "人間関係とコミュニケーション",
    number: 3,
    promptHtml:
      "<ruby>傾聴<rt>けいちょう</rt></ruby>の態度として、最も適切なものを1つ選びなさい。",
    choices: [
      { id: "1", label: "1", html: "相手の話を最後まで聞き、感情にも注意を向ける。" },
      { id: "2", label: "2", html: "早く結論を出すため、話の途中で助言する。" },
      { id: "3", label: "3", html: "相手の沈黙を避けるため、すぐに話題を変える。" },
      { id: "4", label: "4", html: "介護福祉職の考えを中心に会話を進める。" },
      { id: "5", label: "5", html: "記録のため、相手の表情は確認しない。" },
    ],
    correctChoiceId: "1",
    explanationHtml:
      "傾聴では、相手の言葉だけでなく表情や感情にも注意し、受容的な態度で最後まで聞くことが重要です。",
  },
  {
    id: "2024-001",
    year: 2024,
    examRound: "第36回 令和5年度",
    subjectId: 3,
    subjectName: "社会の理解",
    number: 1,
    promptHtml:
      "<ruby>介護保険制度<rt>かいごほけんせいど</rt></ruby>に関する記述として、最も適切なものを1つ選びなさい。",
    choices: [
      { id: "1", label: "1", html: "保険者は国である。" },
      { id: "2", label: "2", html: "要介護認定は市町村が行う。" },
      { id: "3", label: "3", html: "サービス利用時の自己負担は常に無料である。" },
      { id: "4", label: "4", html: "第1号被保険者は20歳以上である。" },
      { id: "5", label: "5", html: "介護保険サービスは医療行為だけを対象とする。" },
    ],
    correctChoiceId: "2",
    explanationHtml:
      "介護保険の保険者は市町村および特別区で、要介護認定も市町村が行います。",
  },
  {
    id: "2023-001",
    year: 2023,
    examRound: "第35回 令和4年度",
    subjectId: 11,
    subjectName: "こころとからだのしくみ",
    number: 1,
    promptHtml:
      "<ruby>睡眠<rt>すいみん</rt></ruby>に関する記述として、最も適切なものを1つ選びなさい。",
    choices: [
      { id: "1", label: "1", html: "レム睡眠では夢を見ることがある。" },
      { id: "2", label: "2", html: "高齢者は必ず睡眠時間が長くなる。" },
      { id: "3", label: "3", html: "昼夜逆転は生活環境の影響を受けない。" },
      { id: "4", label: "4", html: "睡眠中は呼吸状態を観察する必要がない。" },
      { id: "5", label: "5", html: "不眠の訴えには常に睡眠薬だけで対応する。" },
    ],
    correctChoiceId: "1",
    explanationHtml:
      "レム睡眠では脳活動が比較的活発で、夢を見ることがあります。高齢者の睡眠は個人差が大きく、環境調整も重要です。",
  },
];

const importedKaigoQuestions = (importedQuestions as KaigoQuestion[]).filter(
  (question) =>
    question.correctChoiceId &&
    question.choices.length >= 2 &&
    question.choices.some((choice) => choice.id === question.correctChoiceId)
);

export const kaigoQuestions: KaigoQuestion[] =
  importedKaigoQuestions.length > 0 ? importedKaigoQuestions : seedQuestions;
