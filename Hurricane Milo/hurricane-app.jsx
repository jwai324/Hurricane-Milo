// Hurricane Milo — main app

const { useState, useEffect, useRef, useMemo, useCallback, Fragment } = React;

const PROGRESS_KEY = "hurricane_milo_progress_v1";
const BOOKMARK_KEY = "hurricane_milo_bookmark_v1";

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}"); } catch (e) { return {}; }
}
function saveProgress(p) { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); }
function loadBookmark() {
  try { return JSON.parse(localStorage.getItem(BOOKMARK_KEY) || "null"); } catch (e) { return null; }
}
function saveBookmark(bm) {
  if (bm) localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bm));
  else localStorage.removeItem(BOOKMARK_KEY);
}

function ParagraphHTML({ html, names, onGwordClick, paraId, bookmark, onBookmarkToggle }) {
  const ref = useRef(null);
  const rendered = useMemo(() => applyNames(html, names), [html, names]);
  const isBookmarked = bookmark && bookmark.id === paraId;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.fxDone = "0";
    applyWordFx(el);
    const handler = (e) => {
      const t = e.target.closest(".gword");
      if (t) { e.stopPropagation(); onGwordClick(t.dataset.term, t); }
    };
    el.addEventListener("click", handler);
    return () => el.removeEventListener("click", handler);
  }, [onGwordClick, rendered]);
  return (
    <p
      ref={ref}
      id={paraId}
      className={`bp${isBookmarked ? " bp-bookmarked" : ""}`}
      onClick={(e) => {
        if (e.target.closest(".gword")) return;
        if (e.target.closest(".wfx")) return;
        onBookmarkToggle(paraId);
      }}
      dangerouslySetInnerHTML={{ __html:
        `<svg class="bp-mark" viewBox="0 0 14 20" fill="currentColor"><path d="M2 1 L12 1 L12 19 L7 15 L2 19 Z"/></svg>` + rendered
      }}
    ></p>
  );
}

function Chapter({ meta, paragraphs, names, onGwordClick, quiz, onQuizPass, bookmark, onBookmarkToggle }) {
  const clickTimes = useRef([]);
  useEffect(() => {
    const chapterEl = document.getElementById(`ch-${meta.num}`);
    if (!chapterEl) return;
    const body = chapterEl.querySelector(".chapter-body");
    if (!body) return;
    const paras = body.querySelectorAll(".bp");
    const lastP = paras[paras.length - 1];
    if (!lastP || lastP.querySelector(".last-word")) return;

    function lastTextNode(node) {
      for (let i = node.childNodes.length - 1; i >= 0; i--) {
        const c = node.childNodes[i];
        if (c.nodeType === 3 && c.textContent.trim()) return c;
        if (c.nodeType === 1 && !c.classList.contains("bp-mark")) {
          const r = lastTextNode(c);
          if (r) return r;
        }
      }
      return null;
    }
    const tn = lastTextNode(lastP);
    if (!tn) return;
    const text = tn.textContent;
    const m = text.match(/^([\s\S]*?)([^\s]+?)([^\w]*)\s*$/);
    if (!m) return;
    const before = m[1];
    const word = m[2];
    const trailing = m[3];
    const span = document.createElement("span");
    span.className = "last-word";
    span.textContent = word;
    span.addEventListener("click", (e) => {
      e.stopPropagation();
      const now = Date.now();
      clickTimes.current = clickTimes.current.filter((t) => now - t < 1500);
      clickTimes.current.push(now);
      span.classList.remove("lw-pulse");
      void span.offsetWidth;
      span.classList.add("lw-pulse");
      if (clickTimes.current.length >= 5) {
        clickTimes.current = [];
        span.classList.add("lw-burst");
        setTimeout(() => onQuizPass(), 250);
      }
    });
    const parent = tn.parentNode;
    parent.insertBefore(document.createTextNode(before), tn);
    parent.insertBefore(span, tn);
    parent.insertBefore(document.createTextNode(trailing), tn);
    parent.removeChild(tn);
  }, [paragraphs, names, meta.num, onQuizPass]);

  return (
    <article className={`chapter palette-${meta.palette}`} data-chapter={meta.num} id={`ch-${meta.num}`}>
      <div className="chapter-cover">
        <div className="cc-art"><ChapterArt kind={meta.art} /></div>
        <div className="cc-content">
          <div className="cc-num">Chapter {String(meta.num).padStart(2,"0")}</div>
          <h2 className="cc-title">{meta.title}</h2>
          <div className="cc-sub">{meta.subtitle}</div>
        </div>
      </div>

      <div className="chapter-body">
        {paragraphs.map((p, i) => (
          <ParagraphHTML
            key={i}
            html={p}
            names={names}
            onGwordClick={onGwordClick}
            paraId={`ch${meta.num}-p${i}`}
            bookmark={bookmark}
            onBookmarkToggle={onBookmarkToggle}
          />
        ))}
      </div>

      <div className="chapter-end">
        <ChapterQuiz chapterNum={meta.num} questions={quiz} onPass={onQuizPass} />
      </div>
    </article>
  );
}

function App() {
  const [names, setNames] = useState(loadNames);
  const [namesOpen, setNamesOpen] = useState(false);

  const [progress, setProgress] = useState(loadProgress);
  const unlockedThrough = progress.unlockedThrough || 1;
  const passed = progress.passed || {};

  const [bookmark, setBookmark] = useState(loadBookmark);
  const [resumeShown, setResumeShown] = useState(!!bookmark);
  const [bookmarkToast, setBookmarkToast] = useState(null);

  const [popTerm, setPopTerm] = useState(null);
  const [popAnchor, setPopAnchor] = useState(null);

  // Background scroll progress (0..1) for sky-state interpolation
  const [scrollPct, setScrollPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setScrollPct(total > 0 ? Math.max(0, Math.min(1, h.scrollTop / total)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleGwordClick = useCallback((term, anchor) => {
    setPopTerm(term);
    setPopAnchor(anchor);
  }, []);
  const closePop = useCallback(() => { setPopTerm(null); setPopAnchor(null); }, []);

  const handleQuizPass = useCallback((chapterNum) => {
    setProgress(prev => {
      const next = { ...prev };
      next.passed = { ...(next.passed || {}), [chapterNum]: true };
      next.unlockedThrough = Math.max(next.unlockedThrough || 1, chapterNum + 1);
      saveProgress(next);
      setTimeout(() => {
        const target = document.getElementById(`ch-${chapterNum + 1}`);
        if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY - 24;
          window.scrollTo({ top, behavior: "smooth" });
        } else {
          const end = document.getElementById("book-end");
          if (end) {
            const top = end.getBoundingClientRect().top + window.scrollY - 24;
            window.scrollTo({ top, behavior: "smooth" });
          }
        }
      }, 200);
      return next;
    });
  }, []);

  const handleBookmarkToggle = useCallback((paraId) => {
    if (bookmark && bookmark.id === paraId) {
      setBookmark(null);
      saveBookmark(null);
      setBookmarkToast("Bookmark removed");
    } else {
      const m = paraId.match(/^ch(\d+)-p(\d+)$/);
      const chapterNum = m ? parseInt(m[1]) : 1;
      const meta = window.CHAPTERS_META.find(c => c.num === chapterNum);
      let label = `Chapter ${chapterNum} · ${meta ? meta.title : ""}`;
      let preview = "";
      const allParas = document.querySelectorAll(`#ch-${chapterNum} .bp`);
      const idx = parseInt(m[2]);
      if (allParas[idx]) {
        preview = (allParas[idx].textContent || "").trim().split(/\s+/).slice(0, 8).join(" ");
        if (preview.length > 0) preview = `"${preview}…"`;
      }
      const bm = { id: paraId, chapter: chapterNum, label, preview };
      setBookmark(bm);
      saveBookmark(bm);
      setBookmarkToast("Bookmark saved");
    }
    setTimeout(() => setBookmarkToast(null), 2000);
  }, [bookmark]);

  const jumpToBookmark = useCallback(() => {
    if (!bookmark) return;
    const el = document.getElementById(bookmark.id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setResumeShown(false);
  }, [bookmark]);

  // Memoized cloud puffs and rain drops
  const cloudPuffs = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    x: Math.random() * 120 - 10,
    y: Math.random() * 90 + 5,
    size: Math.random() * 0.8 + 0.6,
    speed: Math.random() * 30 + 30,
    delay: Math.random() * -60,
  })), []);
  const rainDrops = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    x: Math.random() * 100,
    delay: Math.random() * -3,
    speed: Math.random() * 0.6 + 0.5,
  })), []);
  const lightningTimes = useMemo(() => [3.2, 8.5, 14.1, 22.0, 30.5, 38.2, 47.7], []);

  // Scroll regions: 0..0.18 sunny | 0.18..0.40 darkening | 0.40..0.62 hurricane | 0.62..0.78 eye | 0.78..1 aftermath
  const sunnyAlpha = Math.max(0, Math.min(1, 1 - (scrollPct - 0.05) * 6));
  const stormDarkAlpha = Math.max(0, Math.min(1, (scrollPct - 0.10) * 4));
  const hurricaneAlpha = Math.max(0, Math.min(1, (scrollPct - 0.35) * 5));
  const eyeAlpha = Math.max(0, Math.min(1, 1 - Math.abs(scrollPct - 0.68) * 8));
  const aftermathAlpha = Math.max(0, Math.min(1, (scrollPct - 0.78) * 5));

  return (
    <div className="app-root">
      {/* Layered background */}
      <div className="bg-stack" aria-hidden="true">
        {/* Always-on deep sky base */}
        <div className="bg-base"></div>

        {/* Sunny Florida */}
        <div className="bg-sunny" style={{ opacity: sunnyAlpha }}>
          <div className="bg-sun"></div>
          <div className="bg-sun-glow"></div>
          <div className="bg-palm bg-palm-l"></div>
          <div className="bg-palm bg-palm-r"></div>
          <div className="bg-clouds-light">
            <div className="cl cl-1"></div>
            <div className="cl cl-2"></div>
            <div className="cl cl-3"></div>
          </div>
        </div>

        {/* Storm darkening overlay */}
        <div className="bg-stormy" style={{ opacity: stormDarkAlpha }}></div>

        {/* Hurricane core: rain, fast clouds, lightning */}
        <div className="bg-hurricane" style={{ opacity: hurricaneAlpha }}>
          <div className="bg-rain">
            {rainDrops.map((d, i) => (
              <span key={i} className="raindrop" style={{
                left: d.x + "%",
                animationDelay: d.delay + "s",
                animationDuration: d.speed + "s",
              }}></span>
            ))}
          </div>
          <div className="bg-fast-clouds">
            {cloudPuffs.map((c, i) => (
              <span key={i} className="fcloud" style={{
                top: c.y + "%",
                left: c.x + "%",
                transform: `scale(${c.size})`,
                animationDelay: c.delay + "s",
                animationDuration: c.speed + "s",
              }}></span>
            ))}
          </div>
          <div className="bg-lightning"></div>
        </div>

        {/* Eye — calm gray ring */}
        <div className="bg-eye" style={{ opacity: eyeAlpha }}>
          <div className="bg-eye-ring"></div>
          <div className="bg-eye-inner"></div>
        </div>

        {/* Aftermath: clearing dawn */}
        <div className="bg-aftermath" style={{ opacity: aftermathAlpha }}>
          <div className="bg-dawn-sun"></div>
          <div className="bg-dawn-glow"></div>
        </div>
      </div>

      <div className="reader">
        <header className="book-header">
          <div className="header-actions">
            <button className="names-btn" onClick={() => setNamesOpen(true)}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.46v3.04h3.04L17.81 8.77 14.77 5.73 3 17.46zm17.71-10.83a1 1 0 0 0 0-1.41L18.78 3.29a1 1 0 0 0-1.41 0l-1.59 1.59 3.04 3.04 1.59-1.59z"/></svg>
              Rename crew
            </button>
            <button className="names-btn" onClick={() => {
              if (confirm("Reset the whole story? This will clear your progress, bookmark, and rename-the-crew choices.")) {
                localStorage.removeItem(PROGRESS_KEY);
                localStorage.removeItem(BOOKMARK_KEY);
                localStorage.removeItem("hurricane_milo_names_v1");
                location.reload();
              }
            }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.65 6.35A7.958 7.958 0 0 0 12 4a8 8 0 1 0 7.74 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
              Reset story
            </button>
          </div>
          <div className="book-eyebrow">A Palomaglade Storm Story</div>
          <h1 className="book-title">Hurricane <em>Milo</em><br/><span className="book-title-sub">The Storm That Broke the Scale</span></h1>
          <div className="book-byline">{names.kaleb} · {names.koen} · {names.reagan} · {names.kennedy} · {names.camila} · {names.leo} · Bolt</div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(unlockedThrough - 1) / 18 * 100}%` }}></div>
          </div>
          <div className="progress-label">{Math.min(unlockedThrough - 1, 18)} of 18 chapters complete</div>
        </header>

        {window.CHAPTERS_META.map((meta) => {
          const isUnlocked = meta.num <= unlockedThrough;
          if (!isUnlocked) {
            return (
              <article key={meta.num} className="chapter chapter-locked" id={`ch-${meta.num}`}>
                <div className="locked-card">
                  <div className="locked-eyebrow">Chapter {String(meta.num).padStart(2,"0")} — Locked</div>
                  <div className="locked-title">{meta.title}</div>
                  <div className="locked-sub">Finish the comprehension questions above to unlock this chapter.</div>
                </div>
              </article>
            );
          }
          return (
            <Chapter
              key={meta.num}
              meta={meta}
              paragraphs={window.CHAPTERS[meta.num - 1]}
              names={names}
              onGwordClick={handleGwordClick}
              quiz={window.QUIZ[meta.num]}
              onQuizPass={() => handleQuizPass(meta.num)}
              bookmark={bookmark}
              onBookmarkToggle={handleBookmarkToggle}
            />
          );
        })}

        {unlockedThrough > 18 && (
          <div className="book-end" id="book-end">
            <div className="be-line">— End of Captain {names.kaleb}'s Story —</div>
            <div className="be-tease">Hurricane Milo was retired forever.</div>
            <div className="be-next">{names.kaleb} kept the helmet.</div>
            <div className="be-next-sub">It's on a hook by his front door, just in case.</div>
          </div>
        )}
      </div>

      {bookmark && !resumeShown && (
        <div className="bookmark-pill" onClick={jumpToBookmark} title="Jump to bookmark">
          <svg width="14" height="18" viewBox="0 0 14 20" fill="currentColor"><path d="M2 1 L12 1 L12 19 L7 15 L2 19 Z"/></svg>
          <div className="bp-pill-text">
            <span className="bp-pill-eyebrow">Bookmark · Ch {bookmark.chapter}</span>
            <span className="bp-pill-title">{bookmark.preview || bookmark.label}</span>
          </div>
          <span className="bp-pill-jump">Jump</span>
        </div>
      )}

      {bookmark && resumeShown && (
        <div className="resume-banner">
          <div className="resume-eyebrow">Welcome back</div>
          <div className="resume-title">{bookmark.label}</div>
          <div className="resume-sub">{bookmark.preview}</div>
          <div className="resume-actions">
            <button className="resume-btn-primary" onClick={jumpToBookmark}>Resume reading</button>
            <button className="resume-btn-ghost" onClick={() => setResumeShown(false)}>Start from top</button>
          </div>
        </div>
      )}

      {bookmarkToast && <div className="bp-toast">{bookmarkToast}</div>}

      <GlossaryPop term={popTerm} anchorEl={popAnchor} onClose={closePop} />

      <NamesModal
        open={namesOpen}
        onClose={() => setNamesOpen(false)}
        names={names}
        setNames={setNames}
      />

      <div className="reset-bar">
        <button onClick={() => {
          if (confirm("Reset all progress, bookmark, and names?")) {
            localStorage.removeItem(PROGRESS_KEY);
            localStorage.removeItem(BOOKMARK_KEY);
            localStorage.removeItem("hurricane_milo_names_v1");
            location.reload();
          }
        }}>Reset</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
