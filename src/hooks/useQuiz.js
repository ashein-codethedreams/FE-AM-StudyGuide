import { useState, useCallback } from "react";
import questions from "../data/quizQuestions";

export default function useQuiz() {
    const [qIdx, setQIdx] = useState(0);
    const [score, setScore] = useState(0);
    const [answered, setAnswered] = useState(false);
    const [selectedIdx, setSelectedIdx] = useState(null);

    const current = questions[qIdx];
    const isCorrect = selectedIdx === current?.ans;
    const isLastQuestion = qIdx >= questions.length - 1;
    const isComplete = answered && isLastQuestion;

    const answer = useCallback(
        (i) => {
            if (answered) return;
            setAnswered(true);
            setSelectedIdx(i);
            if (i === questions[qIdx].ans) {
                setScore((s) => s + 1);
            }
        },
        [answered, qIdx]
    );

    const nextQ = useCallback(() => {
        if (qIdx < questions.length - 1) {
            setQIdx((q) => q + 1);
            setAnswered(false);
            setSelectedIdx(null);
        }
    }, [qIdx]);

    const restart = useCallback(() => {
        setQIdx(0);
        setScore(0);
        setAnswered(false);
        setSelectedIdx(null);
    }, []);

    return {
        current,
        qIdx,
        score,
        answered,
        selectedIdx,
        isCorrect,
        isLastQuestion,
        isComplete,
        totalQuestions: questions.length,
        answer,
        nextQ,
        restart,
    };
}
