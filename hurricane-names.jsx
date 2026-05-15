// Names modal — lets the user rename main characters; persisted in localStorage.
const DEFAULT_NAMES = {
  leo: { name: "Leo", role: "Captain" },
  camila: { name: "Camila", role: "Co-captain · Leo's sister" },
  koen: { name: "Koen", role: "Builder · Bolt's owner" },
  reagan: { name: "Reagan", role: "Life sciences" },
  kaleb: { name: "Kaleb", role: "Morale & cooking" },
  kennedy: { name: "Kennedy", role: "Listener & cameras" }
};
const NAMES_KEY = "captain_leo_names_v1";

function loadNames() {
  try {
    const stored = JSON.parse(localStorage.getItem(NAMES_KEY) || "{}");
    const out = {};
    for (const k of Object.keys(DEFAULT_NAMES)) {
      out[k] = stored[k] || DEFAULT_NAMES[k].name;
    }
    return out;
  } catch (e) { return Object.fromEntries(Object.entries(DEFAULT_NAMES).map(([k,v]) => [k, v.name])); }
}

function saveNames(names) {
  localStorage.setItem(NAMES_KEY, JSON.stringify(names));
}

// Replace {{name}} tokens in an HTML string with current names.
function applyNames(html, names) {
  if (!html) return html;
  return html.replace(/\{\{(\w+)\}\}/g, (_, key) => names[key] || DEFAULT_NAMES[key]?.name || key);
}

function NamesModal({ open, onClose, names, setNames }) {
  const [draft, setDraft] = React.useState(names);
  React.useEffect(() => { if (open) setDraft(names); }, [open, names]);
  if (!open) return null;
  const handleSave = () => {
    const cleaned = {};
    for (const k of Object.keys(DEFAULT_NAMES)) {
      const v = (draft[k] || "").trim();
      cleaned[k] = v || DEFAULT_NAMES[k].name;
    }
    setNames(cleaned);
    saveNames(cleaned);
    onClose();
  };
  const handleReset = () => {
    const def = Object.fromEntries(Object.entries(DEFAULT_NAMES).map(([k,v]) => [k, v.name]));
    setDraft(def);
  };
  return (
    <React.Fragment>
      <div className="nm-backdrop" onClick={onClose}></div>
      <div className="nm-modal" role="dialog" aria-modal="true">
        <button className="nm-close" onClick={onClose} aria-label="Close">×</button>
        <div className="nm-eyebrow">Captain's Crew</div>
        <h2 className="nm-title">Rename the crew</h2>
        <p className="nm-sub">Make this story yours. Type any names you like — every page will update.</p>
        <div className="nm-grid">
          {Object.entries(DEFAULT_NAMES).map(([key, info]) => (
            <label className="nm-row" key={key}>
              <div className="nm-label">
                <span className="nm-orig">{info.name}</span>
                <span className="nm-role">{info.role}</span>
              </div>
              <input
                className="nm-input"
                value={draft[key] || ""}
                onChange={e => setDraft({...draft, [key]: e.target.value})}
                placeholder={info.name}
                maxLength={24}
              />
            </label>
          ))}
        </div>
        <div className="nm-actions">
          <button className="nm-reset" onClick={handleReset}>Reset</button>
          <button className="nm-save" onClick={handleSave}>Save names</button>
        </div>
      </div>
    </React.Fragment>
  );
}

Object.assign(window, { DEFAULT_NAMES, loadNames, saveNames, applyNames, NamesModal });
