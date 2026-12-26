import type { QuizResultHistory } from '../types/quizResult';

const STORAGE_KEY = 'vacab-quiz-results-v1';

type QuizResultInput = Omit<QuizResultHistory, 'id' | 'timestamp'>;

const readResults = (): QuizResultHistory[] => {
    const storedResults = window.localStorage.getItem(STORAGE_KEY);
    if (!storedResults) return [];

    const results: unknown = JSON.parse(storedResults);
    if (!Array.isArray(results)) {
        throw new Error('저장된 시험 결과 형식이 올바르지 않습니다.');
    }
    return results as QuizResultHistory[];
};

export async function saveQuizResult(result: QuizResultInput): Promise<void> {
    const results = readResults();
    const timestamp = Date.now();
    const id = Math.max(timestamp, ...results.map((item) => (item.id ?? 0) + 1));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...results, { ...result, id, timestamp }]));
}

export async function getQuizResults(): Promise<QuizResultHistory[]> {
    return readResults().sort((first, second) => second.timestamp - first.timestamp);
}

export async function deleteQuizResult(id: number): Promise<void> {
    const results = readResults().filter((item) => item.id !== id);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
}
