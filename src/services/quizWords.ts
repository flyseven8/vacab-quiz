import type { QuizItem } from '../types/quizItem';

export const splitQuizItems = (items: QuizItem[]) => ({
    first: items.slice(0, 30),
    second: items.slice(30, 60),
    third: items.slice(60, 100),
});
