// Quiz — 4 multiple choice (gate) + 1 open-ended (free response).
// Gate rule: every multiple-choice must be answered CORRECTLY before the next chapter unlocks.
// Wrong answers stay highlighted with a hint to try again; the chapter does not advance.

function ChapterQuiz({ chapterNum, questions, onPass }) {
  const [answers, setAnswers] = React.useState({});         // mc: chosen index, open: text
  const [submitted, setSubmitted] = React.useState(false);  // first submit attempted
  const [wrong, setWrong] = React.useState(new Set());      // mc question indices currently wrong
  const [revealOpen, setRevealOpen] = React.useState(false);

  const mcQuestions = questions.map((q,i) => ({...q, idx:i})).filter(q => q.type === "mc");
  const openQuestions = questions.map((q,i) => ({...q, idx:i})).filter(q => q.type === "open");

  const allAnswered = questions.every((q,i) => {
    if (q.type === "mc") return answers[i] !== undefined;
    return (answers[i] || "").trim().length > 4;
  });

  const handleSubmit = () => {
    setSubmitted(true);
    const newWrong = new Set();
    for (const q of mcQuestions) {
      if (answers[q.idx] !== q.correct) newWrong.add(q.idx);
    }
    setWrong(newWrong);
    if (newWrong.size === 0) {
      setRevealOpen(true);
    }
  };

  const passed = submitted && wrong.size === 0;

  return (
    <div className="quiz-card">
      <div className="quiz-header">
        <div className="quiz-eyebrow">Comprehension Check · Chapter {chapterNum}</div>
        <h3 className="quiz-title">Before you go on…</h3>
        <p className="quiz-sub">Answer the four questions correctly to unlock the next chapter. The last one is open — write a thought or two.</p>
      </div>

      {questions.map((q, i) => (
        <div className="qq" key={i}>
          <div className="qq-q">
            <span className="qq-num">{i+1}</span>
            {q.q}
            {q.type === "open" && <span className="qq-open-tag">Open</span>}
          </div>
          {q.type === "mc" ? (
            <div className="qq-choices">
              {q.choices.map((c, ci) => {
                const selected = answers[i] === ci;
                const isWrong = submitted && selected && ci !== q.correct;
                const isRight = submitted && selected && ci === q.correct;
                return (
                  <label
                    key={ci}
                    className={`qq-choice${selected ? " qq-sel" : ""}${isWrong ? " qq-choice-wrong" : ""}${isRight ? " qq-choice-right" : ""}`}
                  >
                    <input
                      type="radio"
                      name={`q${i}`}
                      checked={selected}
                      onChange={() => {
                        setAnswers({...answers, [i]: ci});
                        if (wrong.has(i)) {
                          const w = new Set(wrong); w.delete(i); setWrong(w);
                        }
                      }}
                    />
                    <span className="qq-radio"></span>
                    <span>{c}</span>
                  </label>
                );
              })}
              {submitted && wrong.has(i) && (
                <div className="qq-retry">Not quite — re-read that part of the chapter and try again.</div>
              )}
              {revealOpen && q.explain && (
                <div className="qq-why"><b>Why</b> {q.explain}</div>
              )}
            </div>
          ) : (
            <React.Fragment>
              <textarea
                className="qq-textarea"
                rows="4"
                placeholder="Type your answer here…"
                value={answers[i] || ""}
                onChange={e => setAnswers({...answers, [i]: e.target.value})}
              ></textarea>
              {q.hint && <div className="qq-hint">Hint: {q.hint}</div>}
              {revealOpen && q.model && (
                <div className="qq-why"><b>One way to think about it</b> {q.model}</div>
              )}
            </React.Fragment>
          )}
        </div>
      ))}

      {!passed && (
        <button
          className="quiz-submit-btn"
          disabled={!allAnswered}
          onClick={handleSubmit}
        >
          {submitted && wrong.size > 0 ? `Try again — ${wrong.size} to fix` : "Submit answers"}
        </button>
      )}

      {passed && (
        <button className="quiz-next-btn" onClick={onPass}>
          Continue to next chapter →
        </button>
      )}
    </div>
  );
}

Object.assign(window, { ChapterQuiz });
