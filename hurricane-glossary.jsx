// Glossary popup — clicking a .gword shows definition.
function GlossaryPop({ term, anchorEl, onClose }) {
  const popRef = React.useRef(null);
  const [pos, setPos] = React.useState({ top: 0, left: 0, arrowLeft: 20, flipped: false });
  const entry = React.useMemo(() => {
    if (!term) return null;
    return window.GLOSSARY[term] || window.GLOSSARY[term.toLowerCase()] || window.GLOSSARY[term[0].toUpperCase()+term.slice(1)] || null;
  }, [term]);

  React.useLayoutEffect(() => {
    if (!anchorEl || !popRef.current) return;
    const a = anchorEl.getBoundingClientRect();
    const p = popRef.current.getBoundingClientRect();
    const margin = 16;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let left = a.left + a.width/2 - p.width/2;
    left = Math.max(margin, Math.min(vw - p.width - margin, left));
    let top = a.bottom + 12 + window.scrollY;
    let flipped = false;
    if (a.bottom + 12 + p.height > vh) {
      top = a.top - p.height - 12 + window.scrollY;
      flipped = true;
    }
    const arrowLeft = (a.left + a.width/2) - left;
    setPos({ top, left, arrowLeft: Math.max(14, Math.min(p.width - 14, arrowLeft)), flipped });
  }, [anchorEl, term]);

  React.useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    const onClick = (e) => {
      if (popRef.current && !popRef.current.contains(e.target) && e.target !== anchorEl) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [onClose, anchorEl]);

  if (!term) return null;
  const displayTerm = term;
  const def = entry ? entry.def : "(no definition yet)";
  const phon = entry ? entry.phon : "";
  const mnem = entry ? entry.mnemonic : "";

  return (
    <div
      ref={popRef}
      className="glossary-pop"
      style={{ position: "absolute", top: pos.top, left: pos.left, zIndex: 100, width: "min(360px, 92vw)" }}
    >
      <div
        className="gp-arrow"
        style={pos.flipped
          ? { bottom: -7, left: pos.arrowLeft - 6, transform: "rotate(225deg)" }
          : { top: -7, left: pos.arrowLeft - 6 }
        }
      ></div>
      <button className="gp-close" onClick={onClose} aria-label="Close">×</button>
      <div className="gp-label">Glossary</div>
      <div className="gp-term">{displayTerm}</div>
      {phon && (
        <div className="gp-phon">
          <span className="gp-phon-tag">Say it</span>
          <span className="gp-phon-text">{phon}</span>
        </div>
      )}
      <div className="gp-def">{def}</div>
      {mnem && (
        <React.Fragment>
          <div className="gp-mnem-label">Picture this</div>
          <div className="gp-mnem">{mnem}</div>
        </React.Fragment>
      )}
    </div>
  );
}

Object.assign(window, { GlossaryPop });
