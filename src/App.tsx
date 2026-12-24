import { useEffect, useMemo, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import {
  Accessibility,
  ArrowDownRight,
  ArrowRight,
  AudioLines,
  Bird,
  Bookmark,
  Bot,
  BookOpen,
  Camera,
  Captions,
  Check,
  CircleHelp,
  Clock3,
  Code2,
  Compass,
  Cpu,
  ExternalLink,
  FileText,
  Gauge,
  HardDrive,
  Image as ImageIcon,
  Images,
  Languages,
  Laptop,
  Lightbulb,
  Monitor,
  Podcast,
  Printer,
  Radio,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sprout,
  Tv,
  Usb,
  X,
} from "lucide-react";
import {
  categories,
  possibilities,
  type Category,
  type Possibility,
} from "./data";
import { searchPossibilities } from "./lib/search";
import {
  assessPossibility,
  type DeviceProfile,
  type FeasibilityAssessment,
} from "./lib/feasibility";

const iconMap: Record<
  string,
  ComponentType<{ size?: number; strokeWidth?: number }>
> = {
  tv: Tv,
  mic: Sparkles,
  house: Lightbulb,
  usb: Usb,
  laptop: Laptop,
  server: HardDrive,
  camera: Camera,
  smartphone: Smartphone,
  radio: Radio,
  monitor: Monitor,
  bird: Bird,
  sprout: Sprout,
  bot: Bot,
  printer: Printer,
  "file-text": FileText,
  "audio-lines": AudioLines,
  "book-open": BookOpen,
  captions: Captions,
  podcast: Podcast,
  images: Images,
  image: ImageIcon,
  accessibility: Accessibility,
  code: Code2,
  languages: Languages,
};

const feasibilityTone: Record<Possibility["feasibility"], string> = {
  Feasible: "feasible",
  "AI-assisted": "assisted",
  "AI not needed": "not-needed",
  "Model-dependent": "dependent",
};

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [selected, setSelected] = useState<Possibility | null>(null);
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem("possible-ai-saved") || "[]",
      ) as string[];
    } catch {
      return [];
    }
  });
  const [profileOpen, setProfileOpen] = useState(false);
  const [device, setDevice] = useState(
    () => localStorage.getItem("possible-ai-device") || "",
  );
  const [operatingSystem, setOperatingSystem] = useState(
    () => localStorage.getItem("possible-ai-os") || "Not sure yet",
  );
  const [budget, setBudget] = useState(
    () =>
      localStorage.getItem("possible-ai-budget") || "₹0 / free software only",
  );
  const [offline, setOffline] = useState(
    () => localStorage.getItem("possible-ai-offline") === "true",
  );
  const [profileApplied, setProfileApplied] = useState(
    () => localStorage.getItem("possible-ai-profile-applied") === "true",
  );
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [request, setRequest] = useState("");
  const [requestResult, setRequestResult] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const filtered = useMemo(() => {
    return searchPossibilities(possibilities, {
      query,
      category,
      savedOnly: showSavedOnly,
      savedIds: new Set(saved),
    }).map(({ item }) => item);
  }, [category, query, saved, showSavedOnly]);

  const requestMatches = useMemo(
    () => searchPossibilities(possibilities, { query: request }).slice(0, 3),
    [request],
  );

  const toggleSaved = (id: string) => {
    const next = saved.includes(id)
      ? saved.filter((item) => item !== id)
      : [...saved, id];
    setSaved(next);
    localStorage.setItem("possible-ai-saved", JSON.stringify(next));
  };

  const runRequest = () => {
    if (!request.trim()) return;
    setRequestResult(true);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top">
          <span className="brand-mark">
            <Sparkles size={19} />
          </span>
          <span>
            POSSIBLE<span className="brand-dot">.</span>AI
          </span>
          <span className="beta">EARLY ACCESS</span>
        </a>
        <nav className="nav-links">
          <a className="active" href="#explore">
            Explore
          </a>
          <a href="#how-it-works">How it works</a>
          <a href="#evidence">Evidence standard</a>
        </nav>
        <div className="top-actions">
          <button
            className="saved-button"
            onClick={() => {
              setShowSavedOnly(!showSavedOnly);
              setCategory("All");
              document
                .getElementById("explore")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <Bookmark size={16} /> Saved <span>{saved.length}</span>
          </button>
          <button
            className="profile-button"
            onClick={() => setProfileOpen(true)}
          >
            <Cpu size={16} /> My setup
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />
          <div className="hero-content">
            <div className="eyebrow">
              <span className="pulse" /> THE PRACTICAL AI ATLAS
            </div>
            <h1>
              There is more you can do
              <br />
              <span className="gradient-text">with what you already own.</span>
            </h1>
            <p className="hero-copy">
              Discover useful things AI can help you build, connect or improve.
              Get the real requirements, existing projects and steps to make it
              work.
            </p>
            <div className="hero-search">
              <Search size={19} />
              <input
                value={request}
                onChange={(event) => {
                  setRequest(event.target.value);
                  setRequestResult(false);
                }}
                onKeyDown={(event) => event.key === "Enter" && runRequest()}
                placeholder="What would you like to do with AI? e.g. make my TV smarter..."
              />
              <button onClick={runRequest}>
                Explore idea <ArrowRight size={16} />
              </button>
            </div>
            {requestResult && (
              <div className="request-response">
                <div>
                  <Sparkles size={16} />
                  <strong>
                    {requestMatches.length > 0
                      ? "Related guides found"
                      : "Idea needs research"}
                  </strong>
                </div>
                <p>
                  {requestMatches.length > 0
                    ? "These local catalogue records share terms with your request. Open one to inspect its sources, requirements and limitations."
                    : "We do not have a verified guide for this request yet. This prototype will not invent a feasibility verdict. Try a broader phrase or submit a research issue."}
                </p>
                {requestMatches.length > 0 && (
                  <div className="request-matches">
                    {requestMatches.map(({ item }) => (
                      <button
                        key={item.id}
                        onClick={() => setSelected(item)}
                        type="button"
                      >
                        <span>{item.title}</span>
                        <ArrowRight size={14} />
                      </button>
                    ))}
                  </div>
                )}
                <button
                  className="request-search-button"
                  type="button"
                  onClick={() => {
                    setQuery(request);
                    setRequestResult(false);
                    document
                      .getElementById("explore")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Search related guides <ArrowRight size={14} />
                </button>
              </div>
            )}
            <div className="hero-proof">
              <span>
                <ShieldCheck size={14} /> Evidence-linked guides
              </span>
              <span>
                <HardDrive size={14} /> Hardware-aware
              </span>
              <span>
                <Sparkles size={14} /> AI when it actually helps
              </span>
            </div>
          </div>
          <div className="hero-side-note">
            <span className="side-line" /> NOT ANOTHER AI TOOL DIRECTORY
          </div>
        </section>

        <section className="stats-row" aria-label="Catalogue summary">
          <div>
            <strong>{possibilities.length.toString().padStart(2, "0")}</strong>
            <span>starter possibilities</span>
          </div>
          <div>
            <strong>05</strong>
            <span>discovery areas</span>
          </div>
          <div>
            <strong>₹0</strong>
            <span>required API spend</span>
          </div>
          <div>
            <strong>01</strong>
            <span>rule: evidence over hype</span>
          </div>
        </section>

        <section className="discover-section" id="explore">
          <div className="section-heading">
            <div>
              <div className="eyebrow muted">THE POSSIBILITY WALL</div>
              <h2>
                Start with a <span className="gradient-text">what if.</span>
              </h2>
              <p>
                Browse outcomes, not model names. Open a card to see what is
                possible and how to build it.
              </p>
            </div>
            <button className="setup-link" onClick={() => setProfileOpen(true)}>
              Personalise for my devices <ArrowDownRight size={16} />
            </button>
          </div>

          {profileApplied && (
            <div className="profile-strip">
              <Cpu size={16} />
              <span>
                Your setup for upcoming compatibility checks:{" "}
                <strong>{device || "Not specified"}</strong> · {operatingSystem}{" "}
                · {budget}
                {offline ? " · Offline preferred" : ""}
              </span>
              <button
                onClick={() => {
                  localStorage.removeItem("possible-ai-device");
                  localStorage.removeItem("possible-ai-os");
                  localStorage.removeItem("possible-ai-budget");
                  localStorage.removeItem("possible-ai-offline");
                  localStorage.removeItem("possible-ai-profile-applied");
                  setDevice("");
                  setOperatingSystem("Not sure yet");
                  setBudget("₹0 / free software only");
                  setOffline(false);
                  setProfileApplied(false);
                }}
              >
                Clear profile
              </button>
            </div>
          )}

          <div className="filter-row">
            <div className="category-list">
              {categories.map((item) => (
                <button
                  key={item}
                  className={`category-chip ${category === item ? "selected" : ""}`}
                  onClick={() => {
                    setCategory(item);
                    setShowSavedOnly(false);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="catalog-search">
              <Search size={15} />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search possibilities..."
              />
              {query && (
                <button onClick={() => setQuery("")} aria-label="Clear search">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
          {showSavedOnly && (
            <div className="saved-filter">
              <Bookmark size={14} /> Showing saved possibilities{" "}
              <button onClick={() => setShowSavedOnly(false)}>Show all</button>
            </div>
          )}

          <div className="card-grid">
            {filtered.map((item, index) => (
              <PossibilityCard
                key={item.id}
                item={item}
                index={index}
                saved={saved.includes(item.id)}
                onOpen={() => setSelected(item)}
                onSave={() => toggleSaved(item.id)}
              />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="empty-state">
              <CircleHelp size={28} />
              <h3>No exact match yet</h3>
              <p>
                Try a broader search or submit your idea above. We won't pretend
                an unresearched idea is verified.
              </p>
              <button
                className="secondary-button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                  setShowSavedOnly(false);
                }}
              >
                Reset discovery
              </button>
            </div>
          )}
        </section>

        <section className="how-section" id="how-it-works">
          <div className="eyebrow muted">
            FROM CURIOSITY TO SOMETHING WORKING
          </div>
          <h2>
            Four steps. <span className="gradient-text">No magic claims.</span>
          </h2>
          <div className="how-grid">
            <HowStep
              number="01"
              title="Discover"
              text="Find surprising, practical outcomes organised around devices, needs and interests."
              icon={<Compass size={20} />}
            />
            <HowStep
              number="02"
              title="Check feasibility"
              text="Separate what AI can do, what needs ordinary automation and what needs extra hardware."
              icon={<Gauge size={20} />}
            />
            <HowStep
              number="03"
              title="Inspect the proof"
              text="Open the original project, documentation or research. Check model and version compatibility."
              icon={<ShieldCheck size={20} />}
            />
            <HowStep
              number="04"
              title="Build it"
              text="Follow ordered steps, understand limitations and verify the result on your own setup."
              icon={<ArrowRight size={20} />}
            />
          </div>
        </section>

        <section className="evidence-section" id="evidence">
          <div className="evidence-icon">
            <ShieldCheck size={23} />
          </div>
          <div>
            <div className="eyebrow muted">OUR EVIDENCE STANDARD</div>
            <h2>“Not found” is not the same as “never built.”</h2>
            <p>
              Every guide should distinguish official documentation, an existing
              implementation, community reports and an untested custom build.
              Device compatibility is model-specific. We show what is known and
              what still needs checking.
            </p>
          </div>
          <a
            href="https://deviceways.org/sources"
            target="_blank"
            rel="noreferrer"
          >
            See an example of device-level evidence <ExternalLink size={14} />
          </a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#top">
          <span className="brand-mark">
            <Sparkles size={16} />
          </span>
          <span>
            POSSIBLE<span className="brand-dot">.</span>AI
          </span>
        </a>
        <span>Open-source prototype · Free-first · Built around evidence</span>
        <span>v0.2.0</span>
      </footer>

      {selected && (
        <DetailModal
          item={selected}
          profile={{ device, operatingSystem, budget, offline }}
          saved={saved.includes(selected.id)}
          onSave={() => toggleSaved(selected.id)}
          onClose={() => setSelected(null)}
        />
      )}
      {profileOpen && (
        <ProfileModal
          device={device}
          setDevice={setDevice}
          operatingSystem={operatingSystem}
          setOperatingSystem={setOperatingSystem}
          budget={budget}
          setBudget={setBudget}
          offline={offline}
          setOffline={setOffline}
          onClose={() => setProfileOpen(false)}
          onApply={() => {
            localStorage.setItem("possible-ai-device", device);
            localStorage.setItem("possible-ai-os", operatingSystem);
            localStorage.setItem("possible-ai-budget", budget);
            localStorage.setItem("possible-ai-offline", String(offline));
            localStorage.setItem("possible-ai-profile-applied", "true");
            setProfileApplied(true);
            setProfileOpen(false);
          }}
        />
      )}
    </div>
  );
}

function PossibilityCard({
  item,
  index,
  saved,
  onOpen,
  onSave,
}: {
  item: Possibility;
  index: number;
  saved: boolean;
  onOpen: () => void;
  onSave: () => void;
}) {
  const Icon = iconMap[item.icon] || Sparkles;
  return (
    <article className={`idea-card ${item.gradient}`}>
      <div className="card-visual">
        <div className="visual-orbit orbit-a" />
        <div className="visual-orbit orbit-b" />
        <div className="visual-icon">
          <Icon size={30} strokeWidth={1.6} />
        </div>
        <span className="visual-kicker">
          POSSIBILITY / {String(index + 1).padStart(2, "0")}
        </span>
        <button
          className={`save-card ${saved ? "is-saved" : ""}`}
          onClick={onSave}
          aria-label={saved ? "Remove saved idea" : "Save idea"}
        >
          <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
        </button>
        <span className="visual-glow" />
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span>{item.category}</span>
          <span className={`feasibility ${feasibilityTone[item.feasibility]}`}>
            {item.feasibility}
          </span>
        </div>
        <h3>{item.title}</h3>
        <p>{item.subtitle}</p>
        <div className="card-footer">
          <span>
            <Clock3 size={13} />
            {item.time}
          </span>
          <span>{item.difficulty}</span>
          <button onClick={onOpen}>
            Explore <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

function HowStep({
  number,
  title,
  text,
  icon,
}: {
  number: string;
  title: string;
  text: string;
  icon: ReactNode;
}) {
  return (
    <div className="how-step">
      <div className="step-top">
        <span>{number}</span>
        <div>{icon}</div>
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

function DetailModal({
  item,
  profile,
  saved,
  onSave,
  onClose,
}: {
  item: Possibility;
  profile: DeviceProfile;
  saved: boolean;
  onSave: () => void;
  onClose: () => void;
}) {
  const Icon = iconMap[item.icon] || Sparkles;
  const [assessment, setAssessment] = useState<FeasibilityAssessment | null>(
    null,
  );
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
      >
        <div className={`detail-hero ${item.gradient}`}>
          <button className="close-button" onClick={onClose} aria-label="Close">
            <X size={19} />
          </button>
          <div className="detail-icon">
            <Icon size={30} />
          </div>
          <div className="eyebrow">{item.category} / POSSIBILITY GUIDE</div>
          <h2 id="detail-title">{item.title}</h2>
          <p>{item.subtitle}</p>
        </div>
        <div className="detail-content">
          <div className="detail-badges">
            <span
              className={`feasibility ${feasibilityTone[item.feasibility]}`}
            >
              {item.feasibility}
            </span>
            <span>{item.difficulty}</span>
            <span>{item.time}</span>
            <span>{item.cost}</span>
          </div>
          <p className="detail-description">{item.description}</p>
          <div className="detail-columns">
            <div>
              <h3>
                <Check size={17} /> Build steps
              </h3>
              <ol className="step-list">
                {item.steps.map((step, index) => (
                  <li key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
              <h3>
                <ShieldCheck size={17} /> Requirements
              </h3>
              <ul className="plain-list">
                {item.requirements.map((req) => (
                  <li key={req}>{req}</li>
                ))}
              </ul>
            </div>
            <aside>
              <h3>
                <Cpu size={17} /> Compatibility clues
              </h3>
              <ul className="plain-list">
                {item.worksWith.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
              <h3>
                <CircleHelp size={17} /> Limitations
              </h3>
              <ul className="plain-list">
                {item.limitations.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
              <div className="proof-box">
                <strong>{item.proofStatus}</strong>
                <span>
                  Check the original sources and exact model/version before
                  attempting changes.
                </span>
              </div>
            </aside>
          </div>
          <div className="sources-block">
            <h3>
              <ExternalLink size={17} /> Sources and existing work
            </h3>
            {item.sources.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <strong>{source.label}</strong>
                  <small>{source.kind}</small>
                </span>
                <ExternalLink size={15} />
              </a>
            ))}
          </div>
          <div className="detail-actions">
            <button
              className="secondary-button"
              onClick={() => setAssessment(assessPossibility(item, profile))}
            >
              <Gauge size={16} /> Assess my setup
            </button>
            <button className="primary-button" onClick={onSave}>
              <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
              {saved ? "Saved to your list" : "Save this possibility"}
            </button>
            <button className="secondary-button" onClick={onClose}>
              Back to explore
            </button>
          </div>
          {assessment && (
            <div className="assessment-box" role="status">
              <div className="assessment-heading">
                <Gauge size={17} />
                <strong>{assessment.verdict}</strong>
                <span>{assessment.confidence} confidence</span>
              </div>
              <p>{assessment.summary}</p>
              <ul className="plain-list">
                {assessment.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
                {assessment.missingChecks.map((check) => (
                  <li key={check}>Check {check.toLowerCase()}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function ProfileModal({
  device,
  setDevice,
  operatingSystem,
  setOperatingSystem,
  budget,
  setBudget,
  offline,
  setOffline,
  onClose,
  onApply,
}: {
  device: string;
  setDevice: (value: string) => void;
  operatingSystem: string;
  setOperatingSystem: (value: string) => void;
  budget: string;
  setBudget: (value: string) => void;
  offline: boolean;
  setOffline: (value: boolean) => void;
  onClose: () => void;
  onApply: () => void;
}) {
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="profile-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
      >
        <div className="modal-heading">
          <div>
            <div className="eyebrow muted">PERSONALISE DISCOVERY</div>
            <h2 id="profile-title">What do you already own?</h2>
            <p>
              These details will help guide compatibility checks. Nothing is
              uploaded in this prototype.
            </p>
          </div>
          <button className="close-button dark" onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <label>
          Devices and hardware
          <input
            value={device}
            onChange={(event) => setDevice(event.target.value)}
            placeholder="e.g. HP laptop, Android TV, Raspberry Pi 5"
          />
        </label>
        <label>
          Operating system
          <select
            value={operatingSystem}
            onChange={(event) => setOperatingSystem(event.target.value)}
          >
            <option>Not sure yet</option>
            <option>macOS</option>
            <option>Windows</option>
            <option>Ubuntu / Linux</option>
            <option>Android</option>
            <option>iOS</option>
            <option>Multiple / Other</option>
          </select>
        </label>
        <label>
          Budget
          <select
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
          >
            <option>₹0 / free software only</option>
            <option>Under ₹1,000</option>
            <option>Under ₹5,000</option>
            <option>Flexible</option>
          </select>
        </label>
        <label className="check-label">
          <input
            type="checkbox"
            checked={offline}
            onChange={(event) => setOffline(event.target.checked)}
          />{" "}
          Prefer solutions that work offline or locally
        </label>
        <div className="modal-footer">
          <button className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary-button" onClick={onApply}>
            Apply my setup <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}

export default App;
