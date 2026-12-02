import { QuizQuestion } from '@/types/quiz';

const ANCHORED_LETTER_PATTERN = /Identify the (?:error|incorrect)|\[A\]|\(A\)/i;

/**
 * Deterministically rebalances A/B/C/D answer positions across a question bank
 * (~25% each) without mutating Written Expression items whose letters (A)-(D)
 * are anchored inside the question sentence.
 *
 * Deterministic by array index so localStorage drafts remain 100% stable.
 */
export function balanceQuizOptions(questions: QuizQuestion[]): QuizQuestion[] {
  // Deterministic non-repeating pseudo-sequence across 0..3 so no obvious A-B-C-D pattern appears
  const targetOrder = [2, 0, 3, 1, 1, 3, 0, 2, 0, 2, 1, 3, 3, 1, 2, 0];
  let rebalanceCounter = 0;

  return questions.map((q) => {
    if (
      q.options.length !== 4 ||
      ANCHORED_LETTER_PATTERN.test(q.question) ||
      ANCHORED_LETTER_PATTERN.test(q.explanation)
    ) {
      return q;
    }

    const targetIndex = targetOrder[rebalanceCounter % targetOrder.length];
    rebalanceCounter += 1;

    if (targetIndex === q.answerIndex) {
      return q;
    }

    const nextOptions = [...q.options];
    const temp = nextOptions[q.answerIndex];
    nextOptions[q.answerIndex] = nextOptions[targetIndex];
    nextOptions[targetIndex] = temp;

    return {
      ...q,
      options: nextOptions,
      answerIndex: targetIndex
    };
  });
}
