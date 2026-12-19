import { useRef, useState } from "react";
import { motion, useReducedMotion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  Image,
  Layers,
} from "lucide-react";
import "./exhibition.css";

function Steps({ items }) {
  const [index, set] = useState(0);
  return (
    <div className="steps">
      <div className="choices">
        {items.map((step, i) => (
          <button key={i} aria-pressed={index === i} onClick={() => set(i)}>
            {i + 1}. {step.label}
          </button>
        ))}
      </div>
      <p aria-live="polite">{items[index].detail}</p>
    </div>
  );
}
function Panel({ p }) {
  const [view, change] = useState("cover"),
    [shot, setShot] = useState(0),
    [expanded, expand] = useState(false);
  const reduce = useReducedMotion();
  const views = [
    ["cover", "Overview", Image],
    ["preview", "Architecture", Layers],
    ...(p.screenshots.length ? [["shots", "Screenshots", Image]] : []),
  ];
  function move(e) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--dx",
      ((e.clientX - r.left) / r.width - 0.5) * -22 + "px",
    );
    e.currentTarget.style.setProperty(
      "--dy",
      ((e.clientY - r.top) / r.height - 0.5) * -16 + "px",
    );
  }
  return (
    <motion.div
      className="showcase card"
      initial={reduce ? false : { opacity: 0.75, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: reduce ? 0 : 0.28 }}
    >
      <div className="spread">
        <div className="gallery">
          <div className="visual" key={view}>
            {view === "cover" && (
              <button
                className="artwork"
                aria-label={"Open " + p.title + " architecture"}
                onPointerMove={move}
                onClick={() => change("preview")}
              >
                <img
                  src={p.art}
                  width="600"
                  height="300"
                  loading="lazy"
                  alt=""
                />
              </button>
            )}
            {view === "preview" && (
              <Steps
                items={p.architecture.length ? p.architecture : p.highlights}
              />
            )}
            {view === "shots" && (
              <div className="shots">
                <a
                  href={p.screenshots[shot].file}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={p.screenshots[shot].file}
                    alt={p.screenshots[shot].alt}
                  />
                </a>
                <div className="choices">
                  {p.screenshots.map((s, i) => (
                    <button
                      key={s.file}
                      aria-pressed={i === shot}
                      onClick={() => setShot(i)}
                    >
                      Image {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="views">
            {views.map(([id, label, Icon]) => (
              <button
                key={id}
                aria-pressed={view === id}
                onClick={() => change(id)}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="caption">
          <div className="eyebrow">
            {p.category} · {p.status}
          </div>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <ul className="stack">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="row">
            <a className="btn" href={p.page}>
              Project Description <ArrowRight size={16} />
            </a>
            <a href={p.repo} data-umami-event={p.title + " source"}>
              GitHub <ArrowUpRight size={15} />
            </a>
            {p.demo && (
              <a href={p.demo} data-umami-event={p.title + " demo"}>
                Live demo <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
      <button
        className="expand"
        aria-controls={"technical-" + p.id}
        aria-expanded={expanded}
        onClick={() => expand(!expanded)}
      >
        <Layers size={17} />
        Technical details
        {expanded ? <Minus /> : <Plus />}
      </button>
      <div id={"technical-" + p.id}>
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              className="technical"
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            >
              <div className="outline-notes">
                {p.highlights.map((h, i) => (
                  <details key={i}>
                    <summary>{h.label}</summary>
                    <p>{h.detail}</p>
                  </details>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
export default function Work({ items }) {
  const groups = [
    [
      "independent",
      "Independently Built",
      "Projects I built without AI assistance.",
    ],
    [
      "ai-assisted",
      "AI-Assisted Projects",
      "Projects I developed with AI tools.",
    ],
    [
      "open-source",
      "Open Source Contributions",
      "My contributions to community projects.",
    ],
  ].map(([id, label, desc]) => ({
    id,
    label,
    desc,
    list: items.filter((p) => p.projectType === id),
  }));
  const pending = items.filter((p) => !p.projectType);
  return (
    <>
      <div className="work-types" aria-label="Project categories">
        {groups.map(({ id, label, desc, list }, i) => {
          const Tag = list.length ? "a" : "div";
          return (
            <Tag
              key={id}
              className="type-block"
              href={list.length ? "#work-" + id : undefined}
            >
              <small>
                0{i + 1}
                {list.length ? "  ↘" : ""}
              </small>
              <div>
                <h3>{label}</h3>
                <p>{desc}</p>
              </div>
            </Tag>
          );
        })}
      </div>
      {pending.length > 0 && <Gallery list={pending} label="Project gallery" />}
      {groups
        .filter((g) => g.list.length)
        .map((g) => (
          <div className="grouped-work" key={g.id} id={"work-" + g.id}>
            <Gallery list={g.list} label={g.label} />
          </div>
        ))}
    </>
  );
}
function Gallery({ list, label }) {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  if (!list.length) return null;
  const p = list[index];
  function step(delta) {
    setIndex((n) => (n + delta + list.length) % list.length);
  }
  function touch(e) {
    const t = e.touches[0];
    start.current =
      e.touches.length === 1 &&
      !e.target.closest("input, .steps, .shots, .experiment")
        ? [t.clientX, t.clientY]
        : null;
  }
  function swipe(e) {
    if (!start.current) return;
    const [x, y] = start.current,
      t = e.changedTouches[0],
      dx = t.clientX - x;
    start.current = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > 1.6 * Math.abs(t.clientY - y)) {
      step(dx < 0 ? 1 : -1);
    }
  }
  return (
    <div
      className="exhibit"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.target.closest("input") || e.altKey || e.ctrlKey || e.metaKey)
          return;
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          step(e.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="between">
        {label ? (
          <h3>{label}</h3>
        ) : (
          <span className="eyebrow">Project gallery</span>
        )}
        <div className="pager">
          <small aria-live="polite" aria-atomic="true">
            {index + 1} / {list.length}
            <span className="sr-only"> {p.title}</span>
          </small>
          {[-1, 1].map((d) => (
            <button
              key={d}
              disabled={list.length === 1}
              aria-label={d < 0 ? "Previous project" : "Next project"}
              onClick={() => step(d)}
            >
              {d < 0 ? <ArrowLeft size={19} /> : <ArrowRight size={19} />}
            </button>
          ))}
        </div>
      </div>
      <div className="directory">
        {list.map((item, n) => (
          <button
            key={item.id}
            aria-pressed={index === n}
            onClick={() => setIndex(n)}
          >
            <small>{item.number}</small>
            {item.title}
          </button>
        ))}
      </div>
      <div
        onTouchStart={touch}
        onTouchEnd={swipe}
        onTouchCancel={() => (start.current = null)}
      >
        <Panel key={p.id} p={p} />
      </div>
    </div>
  );
}
