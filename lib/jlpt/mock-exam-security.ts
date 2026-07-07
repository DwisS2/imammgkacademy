type AnswerRow = {
  attemptQuestionId: string;
  chosenAnswer: string | null;
  isCorrect: boolean;
  timeSpentSeconds: number;
  answeredAt: Date;
};

export function answersForClient(answers: AnswerRow[], completed: boolean) {
  return answers.map((answer) => completed ? answer : {
    attemptQuestionId: answer.attemptQuestionId,
    chosenAnswer: answer.chosenAnswer,
    timeSpentSeconds: answer.timeSpentSeconds,
    answeredAt: answer.answeredAt,
  });
}
