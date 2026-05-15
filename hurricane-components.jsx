// Hurricane Milo — supporting components

const DEFAULT_NAMES = {
  kaleb: "Kaleb",
  koen: "Koen",
  reagan: "Reagan",
  kennedy: "Kennedy",
  camila: "Camila",
  leo: "Leo",
};

const NAMES_KEY = "hurricane_milo_names_v1";

function loadNames() {
  try { return { ...DEFAULT_NAMES, ...(JSON.parse(localStorage.getItem(NAMES_KEY) || "{}")) }; }
  catch (e) { return { ...DEFAULT_NAMES }; }
}
function saveNames(n) { localStorage.setItem(NAMES_KEY, JSON.stringify(n)); }

function applyNames(html, names) {
  return html.replace(/\{\{(\w+)\}\}/g, (m, key) => names[key] || m);
}

// Apply word-FX (animated atmosphere words) inside an element AFTER React render
// Looks for words like "wind", "rain", "lightning" and wraps them.
function applyWordFx(rootEl) {
  if (!rootEl || rootEl.dataset.fxDone === "1") return;
  rootEl.dataset.fxDone = "1";

  const FX = [
    // [regex, className]
    [/\b(winds?|windy)\b/gi, "wfx-wind"],
    [/\b(rain|rains|rained|raining|rainy|rainstorm)\b/gi, "wfx-rain"],
    [/\blightning\b/gi, "wfx-lightning"],
    [/\bthunder\b/gi, "wfx-thunder"],
    [/\b(storm|storms|stormy)\b/gi, "wfx-storm"],
    [/\b(flood|floods|flooded|flooding)\b/gi, "wfx-flood"],
    [/\b(tornado|tornadoes)\b/gi, "wfx-tornado"],
    [/\b(scream|screams|screamed|screaming)\b/gi, "wfx-scream"],
    [/\b(BANG|CRASH|BOOM|PING|WHACK|SLAP)\b/g, "wfx-onomatopoeia"], // case-sensitive: only the all-caps versions
    [/\bsoaked\b/gi, "wfx-water"],
    [/\b(eye)\b/gi, "wfx-eye"],
  ];

  // Walk text nodes (skip gword spans & last-word & dropcaps & existing fx)
  const SKIP_PARENT = /\b(gword|last-word|dropcap|wfx-)/;
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
    acceptNode(n) {
      const p = n.parentElement;
      if (!p) return NodeFilter.FILTER_REJECT;
      if (SKIP_PARENT.test(p.className || "")) return NodeFilter.FILTER_REJECT;
      if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  for (const node of nodes) {
    let text = node.nodeValue;
    // Find all matches in this text node from all regexes, then rebuild
    const matches = [];
    for (const [regex, cls] of FX) {
      regex.lastIndex = 0;
      let m;
      while ((m = regex.exec(text)) !== null) {
        matches.push({ start: m.index, end: m.index + m[0].length, text: m[0], cls });
      }
    }
    if (!matches.length) continue;
    // Sort by start, drop overlaps (first wins)
    matches.sort((a, b) => a.start - b.start);
    const filtered = [];
    let lastEnd = -1;
    for (const m of matches) {
      if (m.start >= lastEnd) { filtered.push(m); lastEnd = m.end; }
    }
    // Rebuild
    const frag = document.createDocumentFragment();
    let cursor = 0;
    for (const m of filtered) {
      if (m.start > cursor) frag.appendChild(document.createTextNode(text.slice(cursor, m.start)));
      const span = document.createElement("span");
      span.className = "wfx " + m.cls;
      // Wrap each letter for letter-level animations on some classes
      const letterFx = ["wfx-wind", "wfx-storm", "wfx-flood", "wfx-tornado", "wfx-scream"];
      if (letterFx.includes(m.cls)) {
        let i = 0;
        for (const ch of m.text) {
          const ls = document.createElement("span");
          ls.className = "wfx-l";
          ls.style.setProperty("--i", i++);
          ls.textContent = ch;
          span.appendChild(ls);
        }
      } else {
        span.textContent = m.text;
      }
      frag.appendChild(span);
      cursor = m.end;
    }
    if (cursor < text.length) frag.appendChild(document.createTextNode(text.slice(cursor)));
    node.parentNode.replaceChild(frag, node);
  }
}

window.applyNames = applyNames;
window.applyWordFx = applyWordFx;
window.loadNames = loadNames;
window.saveNames = saveNames;
window.DEFAULT_NAMES = DEFAULT_NAMES;

// ─────────────────────────────────────────────────────────────────
// Glossary popup
// ─────────────────────────────────────────────────────────────────
function GlossaryPop({ term, anchorEl, onClose }) {
  const [pos, setPos] = React.useState(null);
  React.useEffect(() => {
    if (!term || !anchorEl) { setPos(null); return; }
    const r = anchorEl.getBoundingClientRect();
    const popW = Math.min(360, window.innerWidth - 32);
    let left = r.left + r.width / 2 - popW / 2;
    left = Math.max(16, Math.min(left, window.innerWidth - popW - 16));
    let top = r.bottom + 10;
    let placement = "below";
    if (top + 200 > window.innerHeight) { top = r.top - 10; placement = "above"; }
    setPos({ left, top, w: popW, placement, anchorMid: r.left + r.width / 2 });
  }, [term, anchorEl]);

  React.useEffect(() => {
    if (!term) return;
    const handler = (e) => {
      if (e.target.closest(".gpop") || e.target.closest(".gword")) return;
      onClose();
    };
    document.addEventListener("click", handler, true);
    const esc = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", handler, true); document.removeEventListener("keydown", esc); };
  }, [term, onClose]);

  if (!term || !pos) return null;
  const entry = window.GLOSSARY[term] || window.GLOSSARY[term.toLowerCase()];
  if (!entry) return null;

  const arrowLeft = Math.max(20, Math.min(pos.w - 20, pos.anchorMid - pos.left));

  return (
    <div className={`gpop gpop-${pos.placement}`} style={{ left: pos.left, top: pos.placement === "above" ? "auto" : pos.top, bottom: pos.placement === "above" ? (window.innerHeight - pos.top) + "px" : "auto", width: pos.w }}>
      <div className="gpop-arrow" style={{ left: arrowLeft }}></div>
      <button className="gpop-close" onClick={onClose} aria-label="Close">×</button>
      <div className="gpop-term">{term}</div>
      {entry.phon ? <div className="gpop-phon">/ {entry.phon} /</div> : null}
      <div className="gpop-def">{entry.def}</div>
      {entry.mnemonic ? <div className="gpop-mn"><span className="gpop-mn-label">Remember</span> {entry.mnemonic}</div> : null}
    </div>
  );
}
window.GlossaryPop = GlossaryPop;

// ─────────────────────────────────────────────────────────────────
// Names rename modal
// ─────────────────────────────────────────────────────────────────
function NamesModal({ open, onClose, names, setNames }) {
  const [draft, setDraft] = React.useState(names);
  React.useEffect(() => { if (open) setDraft(names); }, [open, names]);
  if (!open) return null;
  const ROLES = [
    { key: "kaleb", role: "Captain · 9 yrs", color: "#ff8c3a" },
    { key: "koen", role: "Kaleb's little brother · 6 yrs", color: "#5fb866" },
    { key: "reagan", role: "Storm scientist · 11 yrs", color: "#5fb7d6" },
    { key: "kennedy", role: "Reagan's little sister · 7 yrs", color: "#ffd966" },
    { key: "camila", role: "The strategist · 8 yrs", color: "#1a1a24" },
    { key: "leo", role: "Camila's little brother · 6 yrs", color: "#a98bff" },
  ];
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-eyebrow">Customize the crew</div>
        <h2 className="modal-title">Rename the kids</h2>
        <p className="modal-sub">Use your own family or friends. The whole story will say their names.</p>
        <div className="name-grid">
          {ROLES.map(r => (
            <div className="name-row" key={r.key}>
              <span className="name-dot" style={{ background: r.color }}></span>
              <div className="name-fields">
                <label>{r.role}</label>
                <input type="text" value={draft[r.key]} onChange={e => setDraft({ ...draft, [r.key]: e.target.value || DEFAULT_NAMES[r.key] })} />
              </div>
            </div>
          ))}
        </div>
        <div className="modal-actions">
          <button className="btn-ghost" onClick={() => setDraft({ ...DEFAULT_NAMES })}>Reset to defaults</button>
          <button className="btn-primary" onClick={() => { saveNames(draft); setNames(draft); onClose(); }}>Save</button>
        </div>
      </div>
    </div>
  );
}
window.NamesModal = NamesModal;

// ─────────────────────────────────────────────────────────────────
// Chapter quiz
// ─────────────────────────────────────────────────────────────────
function ChapterQuiz({ chapterNum, questions, onPass }) {
  const [step, setStep] = React.useState(0);
  const [picked, setPicked] = React.useState(null);
  const [reveal, setReveal] = React.useState(false);
  const [openText, setOpenText] = React.useState("");
  const [openSubmitted, setOpenSubmitted] = React.useState(false);
  const [showHint, setShowHint] = React.useState(false);
  const [score, setScore] = React.useState(0);
  const [done, setDone] = React.useState(false);

  if (!questions) return null;
  const q = questions[step];
  const isLast = step === questions.length - 1;

  function next() {
    let s = score;
    if (q.type === "mc" && picked === q.correct) s = score + 1;
    setScore(s);
    if (isLast) {
      setDone(true);
      setTimeout(() => onPass(), 800);
    } else {
      setStep(step + 1);
      setPicked(null); setReveal(false); setOpenText(""); setOpenSubmitted(false); setShowHint(false);
    }
  }

  if (done) {
    return (
      <div className="quiz-done">
        <div className="quiz-done-eyebrow">Chapter {chapterNum} complete</div>
        <div className="quiz-done-title">Score: {score} / {questions.filter(qq => qq.type === "mc").length} correct</div>
        <div className="quiz-done-sub">Unlocking the next chapter…</div>
      </div>
    );
  }

  return (
    <div className="quiz">
      <div className="quiz-eyebrow">Chapter {chapterNum} · Question {step + 1} of {questions.length}</div>
      <div className="quiz-prompt">{q.q}</div>
      {q.type === "mc" ? (
        <>
          <div className="quiz-choices">
            {q.choices.map((c, i) => {
              const cls = ["quiz-choice"];
              if (picked === i) cls.push("picked");
              if (reveal) {
                if (i === q.correct) cls.push("correct");
                else if (picked === i) cls.push("wrong");
              }
              return (
                <button key={i} className={cls.join(" ")} onClick={() => { if (!reveal) { setPicked(i); setReveal(true); } }}>
                  <span className="quiz-letter">{"ABCD"[i]}</span>
                  <span className="quiz-text">{c}</span>
                </button>
              );
            })}
          </div>
          {reveal ? (
            <div className={`quiz-explain ${picked === q.correct ? "ok" : "no"}`}>
              <div className="quiz-explain-head">{picked === q.correct ? "Yes." : "Not quite."}</div>
              <div>{q.explain}</div>
            </div>
          ) : null}
          {reveal ? <button className="btn-primary quiz-next" onClick={next}>{isLast ? "Finish" : "Next question"}</button> : null}
        </>
      ) : (
        <>
          <textarea
            className="quiz-open"
            placeholder="Write a sentence or two…"
            value={openText}
            onChange={e => setOpenText(e.target.value)}
            disabled={openSubmitted}
            rows="4"
          />
          {!openSubmitted ? (
            <div className="quiz-open-actions">
              <button className="btn-ghost" onClick={() => setShowHint(!showHint)}>{showHint ? "Hide hint" : "Hint"}</button>
              <button className="btn-primary" onClick={() => setOpenSubmitted(true)} disabled={openText.trim().length < 5}>Submit answer</button>
            </div>
          ) : null}
          {showHint && !openSubmitted ? <div className="quiz-hint"><strong>Hint:</strong> {q.hint}</div> : null}
          {openSubmitted ? (
            <>
              <div className="quiz-explain ok">
                <div className="quiz-explain-head">A possible answer:</div>
                <div>{q.model}</div>
              </div>
              <button className="btn-primary quiz-next" onClick={next}>{isLast ? "Finish" : "Next question"}</button>
            </>
          ) : null}
        </>
      )}
    </div>
  );
}
window.ChapterQuiz = ChapterQuiz;
