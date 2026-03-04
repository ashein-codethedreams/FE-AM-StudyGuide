import useQuiz from "../../hooks/useQuiz";

export default function Quiz() {
    const {
        current,
        qIdx,
        score,
        answered,
        selectedIdx,
        isCorrect,
        isLastQuestion,
        isComplete,
        totalQuestions,
        answer,
        nextQ,
        restart,
    } = useQuiz();

    const progressPct = ((qIdx + (answered ? 1 : 0)) / totalQuestions) * 100;

    // Quiz complete screen
    if (isComplete && isLastQuestion && answered) {
        const finalScore = score;
        const pct = Math.round((finalScore / totalQuestions) * 100);

        return (
            <div className="section">
                <div className="section-title">
                    <span className="dot"></span> Practice Quiz
                </div>
                <div className="section-sub">FE/AM style questions — test your knowledge</div>

                <div className="quiz-box">
                    <div className="quiz-progress-bar">
                        <div className="quiz-progress-bar-fill" style={{ width: "100%" }} />
                    </div>
                    <div className="quiz-q">
                        <strong style={{ color: "var(--accent4)" }}>Quiz Complete!</strong>
                    </div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: "1.1rem", color: "var(--accent3)", margin: "1rem 0" }}>
                        Final Score: {finalScore} / {totalQuestions} ({pct}%)
                    </div>
                    <div style={{
                        fontFamily: "var(--mono)", fontSize: "0.78rem", color: "var(--muted)",
                        marginBottom: "1rem", lineHeight: 1.7,
                    }}>
                        {pct >= 80
                            ? "🎉 Excellent work! You have a solid understanding of these concepts."
                            : pct >= 60
                                ? "👍 Good effort! Review the topics you missed and try again."
                                : "📚 Keep studying! Focus on the sections where you struggled."}
                    </div>
                    <button className="conv-btn" onClick={restart}>
                        Restart Quiz
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="section">
            <div className="section-title">
                <span className="dot"></span> Practice Quiz
            </div>
            <div className="section-sub">
                FE/AM style questions — test your knowledge ({totalQuestions} questions)
            </div>

            <div className="quiz-box">
                {/* Progress bar */}
                <div className="quiz-progress-bar">
                    <div
                        className="quiz-progress-bar-fill"
                        style={{ width: `${progressPct}%` }}
                    />
                </div>

                <div className="quiz-q">
                    <strong style={{ color: "var(--accent4)" }}>Q{qIdx + 1}.</strong>{" "}
                    {current.q}
                </div>

                <div className="quiz-opts">
                    {current.opts.map((opt, i) => {
                        let cls = "quiz-opt";
                        if (answered) {
                            if (i === current.ans) cls += " correct";
                            else if (i === selectedIdx && i !== current.ans) cls += " wrong";
                        }
                        return (
                            <button key={i} className={cls} onClick={() => answer(i)}>
                                {String.fromCharCode(65 + i)}. {opt}
                            </button>
                        );
                    })}
                </div>

                {answered && (
                    <div className={`quiz-feedback show ${isCorrect ? "ok" : "no"}`}>
                        {isCorrect ? "✓ Correct! " : "✗ Incorrect. "}
                        {current.exp}
                    </div>
                )}

                <div className="quiz-nav">
                    {!isLastQuestion && (
                        <button disabled={!answered} onClick={nextQ}>
                            Next →
                        </button>
                    )}
                    {isLastQuestion && answered && (
                        <button onClick={nextQ}>Finish →</button>
                    )}
                    <span className="quiz-progress">
                        {qIdx + 1} / {totalQuestions}
                    </span>
                    {(qIdx > 0 || answered) && (
                        <span className="quiz-score">
                            Score: {score}/{answered ? qIdx + 1 : qIdx}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
