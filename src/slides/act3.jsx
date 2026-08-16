import { useMemo, useState } from "react";
import CodeBlock from "../components/CodeBlock";
import { useLang } from "../i18n";

const Shell = ({ s, children, className = "" }) => (
  <div className={`slide js-slide ${className}`}>
    <p className="kicker">{s.kicker}</p>
    <h1 className="slide-title">{s.title}</h1>
    {s.lede && <p className="lede">{s.lede}</p>}
    {children}
  </div>
);

/* 1 — HTML looks, CSS paints, JS behaves */
export function Slide21() {
  const { t } = useLang();
  const s = t.s21;
  const [active, setActive] = useState(2);
  const layers = [
    { id: "html", label: "HTML", body: s.htmlBody, code: `<h1 class="hero">Hello</h1>\n<button>Like</button>` },
    { id: "css", label: "CSS", body: s.cssBody, code: `.hero { color: #E8B98A; }\nbutton { border-radius: 8px; }` },
    { id: "js", label: "JS", body: s.jsBody, code: `button.addEventListener('click', () => {\n  likes += 1;\n  count.textContent = likes;\n});` },
  ];
  const layer = layers[active];

  return (
    <Shell s={s} className="js-intro">
      <div className="js-layers interactive">
        {layers.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={`js-layer-card is-${item.id} ${active === index ? "is-active" : ""}`}
            onClick={() => setActive(index)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{item.label}</strong>
            <small>{item.body}</small>
          </button>
        ))}
      </div>
      <div className="js-two-col">
        <div className="js-page-preview">
          <div className="js-page-preview__bar"><i /><i /><i /><span>index.html</span></div>
          <div className={`js-page-preview__body is-${layer.id}`}>
            <h2 className={active >= 1 ? "is-styled" : ""}>Hello</h2>
            <button type="button" className={active >= 1 ? "is-styled" : ""}>
              {active === 2 ? s.likeLive : s.like}
            </button>
            {active === 2 && <em>{s.behaves}</em>}
          </div>
        </div>
        <div>
          <CodeBlock lang={layer.id === "js" ? "js" : layer.id} code={layer.code} label={layer.label} />
          <p className="js-script-note"><code>&lt;script src="app.js"&gt;&lt;/script&gt;</code> — {s.scriptNote}</p>
        </div>
      </div>
    </Shell>
  );
}

/* 2 — Values live in variables */
export function Slide22() {
  const { t } = useLang();
  const s = t.s22;
  const values = [
    { type: "string", value: '"Hosein"', color: "cool" },
    { type: "number", value: "24", color: "accent" },
    { type: "boolean", value: "true", color: "ok" },
    { type: "array", value: '["HTML", "CSS", "JS"]', color: "alert" },
  ];
  const [selected, setSelected] = useState(0);
  const item = values[selected];

  return (
    <Shell s={s}>
      <div className="js-two-col">
        <div className="js-memory">
          <div className="js-memory__title">{s.memory}</div>
          <div className="js-memory__box">
            <span>profileValue</span>
            <strong data-tone={item.color}>{item.value}</strong>
            <small>{item.type}</small>
          </div>
          <div className="js-type-picker interactive">
            {values.map((value, index) => (
              <button type="button" className={selected === index ? "is-active" : ""} onClick={() => setSelected(index)} key={value.type}>
                {value.type}
              </button>
            ))}
          </div>
        </div>
        <div>
          <CodeBlock lang="js" code={`const name = "Hosein"; // cannot reassign
let score = 24;       // can reassign

score = score + 1;
console.log(typeof score); // "number"`} />
          <div className="js-compare">
            <div><code>const</code><span>{s.constBody}</span></div>
            <div><code>let</code><span>{s.letBody}</span></div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* 3 — Expressions decide (NEW) */
export function Slide23() {
  const { t } = useLang();
  const s = t.s23;
  const [expr, setExpr] = useState(0);
  const demos = [
    { label: "===", code: `score === 80  // ${80 === 80}\n"80" === 80 // false`, note: s.strict },
    { label: "&& / ||", code: `isOnline && canEdit  // both must be true\nisAdmin || isOwner   // either is enough`, note: s.logic },
    { label: "`template`", code: "const msg = `Hi, ${name}!`;\n// → \"Hi, Hosein!\"", note: s.template },
  ];
  const current = demos[expr];

  return (
    <Shell s={s}>
      <div className="js-expr-lab interactive">
        <div className="js-chip-row">
          {demos.map((item, index) => (
            <button type="button" key={item.label} className={`js-chip ${expr === index ? "is-active" : ""}`} onClick={() => setExpr(index)}>
              {item.label}
            </button>
          ))}
        </div>
        <div className="js-two-col">
          <CodeBlock lang="js" code={current.code} />
          <div className="js-inspector-card">
            <small>{s.selected}</small>
            <h3>{current.label}</h3>
            <p>{current.note}</p>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* 4 — Code can choose a path (was conditions) */
export function Slide24() {
  const { t } = useLang();
  const s = t.s24;
  const [score, setScore] = useState(72);
  const result = score >= 80 ? s.excellent : score >= 50 ? s.keepGoing : s.retry;
  const branch = score >= 80 ? 0 : score >= 50 ? 1 : 2;

  return (
    <Shell s={s}>
      <div className="js-two-col">
        <div className="decision-lab interactive">
          <div className="decision-lab__score">{score}<small>/100</small></div>
          <input aria-label={s.scoreLabel} type="range" min="0" max="100" value={score} onChange={(e) => setScore(Number(e.target.value))} />
          <div className="decision-track"><span>0</span><span>50</span><span>80</span><span>100</span></div>
          <div className={`decision-result decision-result--${branch}`}>{result}</div>
        </div>
        <div className="branch-map">
          {[
            ["score >= 80", s.excellent],
            ["score >= 50", s.keepGoing],
            ["else", s.retry],
          ].map((item, index) => (
            <div className={branch === index ? "is-active" : ""} key={item[0]}>
              <code>{item[0]}</code><span>→</span><strong>{item[1]}</strong>
            </div>
          ))}
        </div>
      </div>
      <CodeBlock lang="js" code={`if (score >= 80) message = "Excellent!";
else if (score >= 50) message = "Keep going";
else message = "Try again";`} />
    </Shell>
  );
}

/* 5 — Functions */
export function Slide25() {
  const { t } = useLang();
  const s = t.s25;
  const [price, setPrice] = useState(100);
  const [rate, setRate] = useState(20);
  const output = Math.round(price * (1 - rate / 100));

  return (
    <Shell s={s}>
      <div className="function-machine interactive">
        <div className="function-inputs">
          <label>{s.price}<input type="number" min="0" value={price} onChange={(e) => setPrice(Number(e.target.value))} /></label>
          <label>{s.discount}<input type="number" min="0" max="100" value={rate} onChange={(e) => setRate(Number(e.target.value))} /></label>
        </div>
        <div className="function-arrow">→</div>
        <div className="function-core"><span>ƒ</span><strong>applyDiscount</strong><small>{s.reusable}</small></div>
        <div className="function-arrow">→</div>
        <div className="function-output"><small>{s.returnValue}</small><strong>${output}</strong></div>
      </div>
      <div className="js-two-col js-code-explain">
        <CodeBlock lang="js" code={`function applyDiscount(price, percent) {
  const saving = price * (percent / 100);
  return price - saving;
}

applyDiscount(${price}, ${rate}); // ${output}`} />
        <div className="function-anatomy">
          <div><span>01</span><strong>{s.name}</strong><code>applyDiscount</code></div>
          <div><span>02</span><strong>{s.parameters}</strong><code>price, percent</code></div>
          <div><span>03</span><strong>{s.return}</strong><code>price - saving</code></div>
        </div>
      </div>
    </Shell>
  );
}

/* 6 — Arrays and loops */
export function Slide26() {
  const { t } = useLang();
  const s = t.s26;
  const skills = ["HTML", "CSS", "JavaScript", "Git"];
  const [step, setStep] = useState(0);
  const current = step < skills.length ? step : null;

  return (
    <Shell s={s} className="js-arrays-slide">
      <div className="iteration-lab interactive">
        <div className="iteration-source">
          <div className="iteration-label"><span>01</span><strong>{s.arrayLabel}</strong><small>{s.arrayBody}</small></div>
          <div className="array-source">
            <div className="array-bracket">[</div>
            {skills.map((skill, index) => (
              <div className={`array-item ${current === index ? "is-current" : ""} ${index < step ? "is-visited" : ""}`} key={skill}>
                <small>{index}</small><strong>{skill}</strong>
              </div>
            ))}
            <div className="array-bracket">]</div>
          </div>
        </div>
        <div className="iteration-runner">
          <div className="iteration-label"><span>02</span><strong>{s.loopLabel}</strong><small>{s.loopBody}</small></div>
          <CodeBlock lang="js" code={`for (const skill of skills) {
  const item = document.createElement('li');
  item.textContent = skill;
  list.append(item);
}`} />
          <div className="iteration-cursor">
            <span>{s.currentValue}</span>
            <code>{current === null ? s.finished : `"${skills[current]}"`}</code>
          </div>
        </div>
        <div className="iteration-result">
          <div className="iteration-label"><span>03</span><strong>{s.listLabel}</strong><small>{s.listBody}</small></div>
          <div className="generated-list">
            <div className="generated-list__tag">&lt;ul&gt;</div>
            {skills.slice(0, step).map((skill, index) => (
              <div className="generated-list__item" key={skill} style={{ animationDelay: `${index * 50}ms` }}>
                <code>&lt;li&gt;</code><span>{skill}</span><code>&lt;/li&gt;</code>
              </div>
            ))}
            {step === 0 && <div className="generated-list__empty">{s.emptyList}</div>}
            <div className="generated-list__tag">&lt;/ul&gt;</div>
          </div>
        </div>
      </div>
      <div className="iteration-controls interactive">
        <button type="button" onClick={() => setStep(0)} disabled={step === 0}>{s.reset}</button>
        <div><span>{s.iteration}</span><strong>{step} / {skills.length}</strong></div>
        <button type="button" className="iteration-next" onClick={() => setStep((value) => Math.min(skills.length, value + 1))} disabled={step === skills.length}>
          {step === skills.length ? s.complete : s.nextIteration}
        </button>
      </div>
    </Shell>
  );
}

/* 7 — Objects (no spread) */
export function Slide27() {
  const { t } = useLang();
  const s = t.s27;
  const profile = { name: "Hosein", role: "Web Developer", online: true, projects: 3 };
  const [property, setProperty] = useState("name");

  return (
    <Shell s={s}>
      <div className="js-two-col">
        <div className="object-card interactive">
          <div className="object-card__head"><span>{"{"}</span><strong>profile</strong></div>
          {Object.entries(profile).map(([key, value]) => (
            <button type="button" key={key} className={property === key ? "is-active" : ""} onClick={() => setProperty(key)}>
              <code>{key}</code><span>:</span><strong>{String(value)}</strong>
            </button>
          ))}
          <div className="object-card__foot">{"}"}</div>
        </div>
        <div className="property-inspector">
          <small>{s.expression}</small>
          <code>profile.{property}</code>
          <span>↓</span>
          <strong>{String(profile[property])}</strong>
          <div>{s.valueType}: <code>{typeof profile[property]}</code></div>
        </div>
      </div>
      <div className="js-method-row">
        <span><code>object.key</code>{s.dotBody}</span>
        <span><code>object[key]</code>{s.bracketBody}</span>
        <span><code>typeof</code>{s.typeofBody}</span>
      </div>
    </Shell>
  );
}

/* 8 — DOM */
export function Slide28() {
  const { t } = useLang();
  const s = t.s28;
  const [heading, setHeading] = useState(s.defaultHeading);
  const [accent, setAccent] = useState(false);
  const [visible, setVisible] = useState(true);

  return (
    <Shell s={s}>
      <div className="dom-lab interactive">
        <div className="dom-code-map">
          <div><code>document</code></div><span>↓</span>
          <div><code>querySelector('.hero')</code></div><span>↓</span>
          <div className="is-live"><code>element</code></div>
        </div>
        <div className="dom-page">
          <div className="dom-page__bar"><i /><i /><i /><span>localhost</span></div>
          <div className={`dom-page__hero ${accent ? "is-accent" : ""}`}>
            <small>&lt;section class="hero"&gt;</small>
            <h2>{heading}</h2>
            {visible && <p>{s.previewBody}</p>}
          </div>
        </div>
      </div>
      <div className="dom-actions interactive">
        <button type="button" onClick={() => setHeading((value) => value === s.defaultHeading ? s.changedHeading : s.defaultHeading)}><code>.textContent</code><span>{s.changeText}</span></button>
        <button type="button" onClick={() => setAccent((value) => !value)}><code>.classList.toggle()</code><span>{s.toggleClass}</span></button>
        <button type="button" onClick={() => setVisible((value) => !value)}><code>.hidden</code><span>{s.toggleElement}</span></button>
      </div>
    </Shell>
  );
}

/* 9 — Events + state */
export function Slide29() {
  const { t } = useLang();
  const s = t.s29;
  const [count, setCount] = useState(0);
  const [lastEvent, setLastEvent] = useState("—");
  const update = (amount, label) => { setCount((value) => Math.max(0, value + amount)); setLastEvent(label); };

  return (
    <Shell s={s}>
      <div className="state-flow">
        <div><span>1</span><strong>{s.event}</strong><small>{lastEvent}</small></div><i>→</i>
        <div><span>2</span><strong>{s.handler}</strong><small>setCount()</small></div><i>→</i>
        <div><span>3</span><strong>{s.state}</strong><small>count = {count}</small></div><i>→</i>
        <div><span>4</span><strong>{s.render}</strong><small>{s.screenUpdates}</small></div>
      </div>
      <div className="counter-app interactive">
        <p>{s.liveCounter}</p>
        <strong>{count}</strong>
        <div>
          <button type="button" onClick={() => update(-1, "decrement")}>−</button>
          <button type="button" onClick={() => { setCount(0); setLastEvent("reset"); }}>{s.reset}</button>
          <button type="button" onClick={() => update(1, "increment")}>+</button>
        </div>
      </div>
      <CodeBlock lang="js" code={`let count = 0;
button.addEventListener('click', () => {
  count += 1;          // update state
  output.textContent = count; // render
});`} />
    </Shell>
  );
}

/* 10 — Capstone task board (no async) */
export function Slide30() {
  const { t } = useLang();
  const s = t.s30;
  const [tasks, setTasks] = useState([
    { id: 1, text: s.task1, done: true },
    { id: 2, text: s.task2, done: false },
    { id: 3, text: s.task3, done: false },
  ]);
  const [filter, setFilter] = useState("all");
  const visible = useMemo(() => tasks.filter((task) => filter === "all" || (filter === "done" ? task.done : !task.done)), [tasks, filter]);
  const done = tasks.filter((task) => task.done).length;

  return (
    <Shell s={s} className="js-capstone">
      <div className="capstone-grid">
        <div className="task-app interactive">
          <div className="task-app__head"><div><small>{s.miniApp}</small><h3>{s.taskBoard}</h3></div><strong>{done}/{tasks.length}</strong></div>
          <div className="task-progress"><i style={{ width: `${(done / tasks.length) * 100}%` }} /></div>
          <div className="task-filters">
            {["all", "active", "done"].map((item) => <button type="button" className={filter === item ? "is-active" : ""} onClick={() => setFilter(item)} key={item}>{s[item]}</button>)}
          </div>
          <div className="task-list">
            {visible.map((task) => (
              <button type="button" className={task.done ? "is-done" : ""} key={task.id} onClick={() => setTasks((items) => items.map((item) => item.id === task.id ? { ...item, done: !item.done } : item))}>
                <i>{task.done ? "✓" : ""}</i><span>{task.text}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="capstone-map">
          <div><span>01</span><strong>{s.data}</strong><small>array + objects</small></div>
          <div><span>02</span><strong>{s.logic}</strong><small>functions + conditions</small></div>
          <div><span>03</span><strong>{s.interaction}</strong><small>events + state</small></div>
          <div><span>04</span><strong>{s.interface}</strong><small>DOM + render</small></div>
        </div>
      </div>
      <div className="js-finale"><strong>{s.closing}</strong><span>{s.closingBody}</span></div>
    </Shell>
  );
}
