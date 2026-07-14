export type StudentLearningStatus =
  | "Belum mulai"
  | "Baru mulai"
  | "Aktif"
  | "Tidak aktif"
  | "Perlu perhatian"
  | "Progres baik"
  | "Siap ujian";

export type StudentActivityStatus = "Belum mulai" | "Baru mulai" | "Aktif" | "Tidak aktif";
export type StudentPerformanceStatus = "Perlu perhatian" | "Berkembang" | "Progres baik" | "Siap ujian";

export type StudentStatusInput = {
  totalAttempts: number;
  totalAnswered: number;
  accuracy: number;
  completedFullExams: number;
  totalSubjectsPracticed: number;
  totalSubjectsAvailable: number;
  incompleteAttempts: number;
  weakSubjects: number;
  lastActivityAt: Date | string | null;
  now?: Date;
};

export const kaigoStudentStatusRules = {
  activeDays: 7,
  startedQuestionThreshold: 30,
  attentionAccuracy: 60,
  attentionIncompleteAttempts: 3,
  attentionInactiveDays: 14,
  attentionWeakSubjects: 2,
  goodAccuracy: 70,
  readyAnsweredQuestions: 1000,
  readyAccuracy: 75,
  readyFullExams: 3,
};

export const kaigoStudentStatusPriority: StudentLearningStatus[] = [
  "Belum mulai",
  "Perlu perhatian",
  "Siap ujian",
  "Progres baik",
  "Aktif",
  "Baru mulai",
  "Tidak aktif",
];

export function daysSinceActivity(lastActivityAt: Date | string | null, now = new Date()) {
  if (!lastActivityAt) return null;
  const date = typeof lastActivityAt === "string" ? new Date(lastActivityAt) : lastActivityAt;
  return Math.floor((now.getTime() - date.getTime()) / 86_400_000);
}

function allSubjectsCovered(input: StudentStatusInput) {
  return input.totalSubjectsAvailable > 0 && input.totalSubjectsPracticed >= input.totalSubjectsAvailable;
}

function needsAttention(input: StudentStatusInput, inactiveDays: number | null) {
  const rules = kaigoStudentStatusRules;
  return (
    input.accuracy < rules.attentionAccuracy ||
    input.incompleteAttempts >= rules.attentionIncompleteAttempts ||
    (inactiveDays !== null && inactiveDays > rules.attentionInactiveDays) ||
    input.weakSubjects >= rules.attentionWeakSubjects
  );
}

function readyForExam(input: StudentStatusInput) {
  const rules = kaigoStudentStatusRules;
  return (
    input.totalAnswered >= rules.readyAnsweredQuestions &&
    input.accuracy >= rules.readyAccuracy &&
    allSubjectsCovered(input) &&
    input.completedFullExams >= rules.readyFullExams
  );
}

export function resolveKaigoActivityStatus(input: StudentStatusInput): StudentActivityStatus {
  const rules = kaigoStudentStatusRules;
  const inactiveDays = daysSinceActivity(input.lastActivityAt, input.now);

  if (input.totalAttempts === 0) return "Belum mulai";
  if (inactiveDays !== null && inactiveDays <= rules.activeDays) return "Aktif";
  if (input.totalAnswered < rules.startedQuestionThreshold) return "Baru mulai";
  return "Tidak aktif";
}

export function resolveKaigoPerformanceStatus(input: StudentStatusInput): StudentPerformanceStatus {
  const rules = kaigoStudentStatusRules;
  const inactiveDays = daysSinceActivity(input.lastActivityAt, input.now);

  if (input.totalAttempts === 0) return "Berkembang";
  if (needsAttention(input, inactiveDays)) return "Perlu perhatian";
  if (readyForExam(input)) return "Siap ujian";
  if (
    inactiveDays !== null &&
    inactiveDays <= rules.activeDays &&
    input.accuracy >= rules.goodAccuracy &&
    input.totalAnswered >= rules.startedQuestionThreshold
  ) {
    return "Progres baik";
  }
  return "Berkembang";
}

export function resolveKaigoStudentStatus(input: StudentStatusInput): StudentLearningStatus {
  const rules = kaigoStudentStatusRules;
  const inactiveDays = daysSinceActivity(input.lastActivityAt, input.now);

  if (input.totalAttempts === 0) return "Belum mulai";

  if (needsAttention(input, inactiveDays)) return "Perlu perhatian";
  if (readyForExam(input)) return "Siap ujian";

  if (
    inactiveDays !== null &&
    inactiveDays <= rules.activeDays &&
    input.accuracy >= rules.goodAccuracy &&
    input.totalAnswered >= rules.startedQuestionThreshold
  ) {
    return "Progres baik";
  }

  if (inactiveDays !== null && inactiveDays <= rules.activeDays) return "Aktif";
  if (input.totalAnswered < rules.startedQuestionThreshold) return "Baru mulai";
  return "Tidak aktif";
}

export function normalizeTryoutMode(mode: string) {
  if (mode === "year") return "yearly_exam";
  if (mode === "subject") return "category_practice";
  if (mode === "selection") return "quick_practice";
  return mode;
}

export function normalizeTryoutStatus(status: string) {
  if (status === "active") return "in_progress";
  return status;
}
