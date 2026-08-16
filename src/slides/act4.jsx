import { useEffect, useState } from "react";
import CodeBlock from "../components/CodeBlock";
import { useLang } from "../i18n";

const AdvancedShell = ({ s, children, className = "" }) => (
  <div className={`slide advanced-slide ${className}`}>
    <p className="kicker">{s.kicker}</p>
    <h1 className="slide-title">{s.title}</h1>
    {s.lede && <p className="lede">{s.lede}</p>}
    {children}
  </div>
);

/* 1 — Language, engine, browser */
export function Slide31() {
  const { t } = useLang();
  const s = t.s31;
  const layers = [
    { id: "code", label: s.yourCode, body: "app.js", detail: "const btn = document.querySelector('button')" },
    { id: "lang", label: s.language, body: s.languageBody, detail: "ECMAScript" },
    { id: "engine", label: s.engine, body: s.engineBody, detail: "V8 · SpiderMonkey · JavaScriptCore" },
    { id: "apis", label: s.webApis, body: s.webApisBody, detail: "DOM · setTimeout · fetch" },
  ];
  const [active, setActive] = useState(0);

  return (
    <AdvancedShell s={s} className="advanced-opening">
      <div className="runtime-stack interactive">
        {layers.map((layer, index) => (
          <button
            type="button"
            key={layer.id}
            className={`runtime-stack__layer is-${layer.id} ${active === index ? "is-active" : ""}`}
            onClick={() => setActive(index)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{layer.label}</strong>
            <small>{layer.body}</small>
            <code>{layer.detail}</code>
          </button>
        ))}
      </div>
      <div className="advanced-principle">
        <span>01</span>
        <strong>{layers[active].label}</strong>
        <p>{layers[active].body}</p>
      </div>
    </AdvancedShell>
  );
}

/* 2 — How a script starts */
export function Slide32() {
  const { t } = useLang();
  const s = t.s32;
  const modes = [
    { id: "classic", label: s.classic, body: s.classicBody, steps: ["HTML…", "PAUSE", s.parse, s.execute, "HTML…"] },
    { id: "defer", label: s.defer, body: s.deferBody, steps: ["HTML…", "download", "HTML…", s.parse, s.execute] },
    { id: "module", label: s.module, body: s.moduleBody, steps: ["HTML…", "download", "HTML…", s.parse, "import", s.execute] },
  ];
  const [mode, setMode] = useState(0);
  const current = modes[mode];

  return (
    <AdvancedShell s={s}>
      <div className="js-chip-row interactive">
        {modes.map((item, index) => (
          <button type="button" key={item.id} className={`js-chip ${mode === index ? "is-active" : ""}`} onClick={() => setMode(index)}>
            {item.label}
          </button>
        ))}
      </div>
      <div className="script-timeline">
        {current.steps.map((step, index) => (
          <div key={`${step}-${index}`} className={step === "PAUSE" ? "is-block" : ""}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{step}</strong>
          </div>
        ))}
      </div>
      <p className="script-timeline__note">{current.body}</p>
      <CodeBlock lang="html" code={mode === 0 ? `<script src="app.js"></script>` : mode === 1 ? `<script defer src="app.js"></script>` : `<script type="module" src="app.js"></script>`} />
    </AdvancedShell>
  );
}

/* 3 — Call stack */
export function Slide33() {
  const { t } = useLang();
  const s = t.s33;
  const frames = ["global()", "calculateTotal()", "applyTax()", "formatCurrency()"];
  const [depth, setDepth] = useState(1);
  return (
    <AdvancedShell s={s}>
      <div className="execution-grid interactive">
        <div className="call-stack-panel">
          <div className="advanced-label">{s.callStack}</div>
          <div className="call-stack">
            {frames.slice(0, depth).reverse().map((frame, index) => (
              <div className={index === 0 ? "is-running" : ""} key={frame}>
                <span>{depth - index}</span>
                <code>{frame}</code>
              </div>
            ))}
          </div>
          <div className="stack-controls">
            <button type="button" onClick={() => setDepth((value) => Math.max(1, value - 1))} disabled={depth === 1}>{s.pop}</button>
            <button type="button" onClick={() => setDepth((value) => Math.min(frames.length, value + 1))} disabled={depth === frames.length}>{s.push}</button>
          </div>
        </div>
        <div className="execution-contexts">
          <div className="advanced-label">{s.context}</div>
          <div className="context-card">
            <strong>{frames[depth - 1]}</strong>
            <span><code>this</code><b>window / undefined</b></span>
            <span><code>variables</code><b>{depth * 2} bindings</b></span>
            <span><code>outer</code><b>{depth === 1 ? "null" : frames[depth - 2]}</b></span>
          </div>
          <p>{s.oneAtATime}</p>
        </div>
      </div>
      <div className="advanced-principle"><span>02</span><strong>{s.rule}</strong><p>{s.ruleBody}</p></div>
    </AdvancedShell>
  );
}

/* 4 — Values vs references */
export function Slide34() {
  const { t } = useLang();
  const s = t.s34;
  const [mode, setMode] = useState(0);
  return (
    <AdvancedShell s={s}>
      <div className="js-chip-row interactive">
        <button type="button" className={`js-chip ${mode === 0 ? "is-active" : ""}`} onClick={() => setMode(0)}>{s.primitive}</button>
        <button type="button" className={`js-chip ${mode === 1 ? "is-active" : ""}`} onClick={() => setMode(1)}>{s.reference}</button>
      </div>
      <div className={`fund-memory is-${mode === 0 ? "primitive" : "reference"}`}>
        <div className="fund-memory__stack">
          <strong>STACK / REGISTERS</strong>
          <small>current function frame</small>
          <div><span>{mode === 0 ? "a" : "userA"}</span><code>{mode === 0 ? "10" : "0xA7"}</code></div>
          <div><span>{mode === 0 ? "b" : "userB"}</span><code>{mode === 0 ? "20" : "0xA7"}</code></div>
        </div>
        <div className="fund-memory__links">
          {mode === 0 ? (
            <><b>value copied</b><i>10 → 20</i></>
          ) : (
            <><b>references</b><i>0xA7 →</i><i>0xA7 →</i></>
          )}
        </div>
        <div className="fund-memory__heap">
          <strong>HEAP</strong>
          <small>dynamic objects</small>
          {mode === 0 ? (
            <span>No shared object.<br />Each variable is independent.</span>
          ) : (
            <div><code>address 0xA7</code><b>{'{ name: "Sara" }'}</b><em>one object, two references</em></div>
          )}
        </div>
      </div>
      <CodeBlock
        lang="js"
        code={
          mode === 0
            ? `let a = 10;\nlet b = a;\nb = 20;\n// a: 10, b: 20`
            : `const userA = { name: "Hosein" };\nconst userB = userA;\nuserB.name = "Sara";\n// userA.name is now "Sara"`
        }
      />
      <p className="script-timeline__note">{mode === 0 ? s.primitiveBody : s.referenceBody}</p>
    </AdvancedShell>
  );
}

/* 5 — Scope */
export function Slide35() {
  const { t } = useLang();
  const s = t.s35;
  const scopes = [
    { id: "global", label: s.global, body: s.globalBody, code: `var legacy = 1; // function-scoped\nwindow.accidental = true; // avoid` },
    { id: "function", label: s.functionScope, body: s.functionBody, code: `function greet(name) {\n  const message = \`Hi \${name}\`;\n  return message;\n}` },
    { id: "block", label: s.block, body: s.blockBody, code: `if (ready) {\n  let token = "abc";\n}\n// token is not visible here` },
  ];
  const [active, setActive] = useState(1);

  return (
    <AdvancedShell s={s}>
      <div className="scope-rings interactive">
        {scopes.map((scope, index) => (
          <button
            type="button"
            key={scope.id}
            className={`scope-ring is-${scope.id} ${active === index ? "is-active" : ""}`}
            onClick={() => setActive(index)}
          >
            <strong>{scope.label}</strong>
            <small>{scope.body}</small>
          </button>
        ))}
      </div>
      <CodeBlock lang="js" code={scopes[active].code} />
    </AdvancedShell>
  );
}

/* 6 — Closures */
export function Slide36() {
  const { t } = useLang();
  const s = t.s36;
  const [a, setA] = useState(0);
  const [b, setB] = useState(10);
  return (
    <AdvancedShell s={s}>
      <div className="closure-scene">
        <CodeBlock lang="js" code={`function createCounter(start) {
  let count = start;
  return () => ++count;
}

const counterA = createCounter(0);
const counterB = createCounter(10);`} />
        <div className="closure-factory"><span>ƒ</span><strong>createCounter()</strong><small>{s.factory}</small></div>
        <div className="closure-instances interactive">
          <div><small>counterA</small><strong>{a}</strong><span>count: {a}</span><button type="button" onClick={() => setA((value) => value + 1)}>A()</button></div>
          <div><small>counterB</small><strong>{b}</strong><span>count: {b}</span><button type="button" onClick={() => setB((value) => value + 1)}>B()</button></div>
        </div>
      </div>
      <div className="advanced-principle"><span>03</span><strong>{s.closure}</strong><p>{s.closureBody}</p></div>
    </AdvancedShell>
  );
}

/* 7 — Event loop */
export function Slide37() {
  const { t } = useLang();
  const s = t.s37;
  const order = ["sync: A", "sync: D", "microtask: C", "timer: B"];
  const [step, setStep] = useState(0);
  return (
    <AdvancedShell s={s}>
      <div className="event-loop-lab interactive">
        <div className="loop-code">
          <CodeBlock lang="js" code={`console.log('A');
setTimeout(() => console.log('B'));
Promise.resolve().then(() => console.log('C'));
console.log('D');`} />
        </div>
        <div className="queue-board queue-board--four">
          <div><strong>{s.stack}</strong>{step < 2 && <code>{step === 0 ? "log('A')" : "log('D')"}</code>}</div>
          <div><strong>{s.webApis}</strong>{step < 2 && <code>timer('B')</code>}</div>
          <div><strong>{s.microtasks}</strong>{step < 3 && <code>then('C')</code>}</div>
          <div><strong>{s.tasks}</strong>{step >= 2 && step < 4 && <code>timer('B')</code>}</div>
        </div>
        <div className="loop-output">
          <strong>{s.output}</strong>
          {order.slice(0, step).map((item, index) => (
            <code key={item}><span>{index + 1}</span>{item}</code>
          ))}
        </div>
      </div>
      <div className="loop-controls interactive">
        <button type="button" onClick={() => setStep(0)}>{s.reset}</button>
        <span>{step} / 4</span>
        <button type="button" onClick={() => setStep((value) => Math.min(4, value + 1))} disabled={step === 4}>
          {step === 4 ? s.complete : s.next}
        </button>
      </div>
    </AdvancedShell>
  );
}

/* 8 — Blocking main thread */
export function Slide38() {
  const { t } = useLang();
  const s = t.s38;
  const [mode, setMode] = useState("idle");
  const [ticks, setTicks] = useState(0);

  useEffect(() => {
    if (mode !== "yield") return undefined;
    const id = setInterval(() => setTicks((value) => value + 1), 200);
    return () => clearInterval(id);
  }, [mode]);

  return (
    <AdvancedShell s={s}>
      <div className="block-lab interactive">
        <div className={`block-thread ${mode === "busy" ? "is-frozen" : mode === "yield" ? "is-ok" : ""}`}>
          <strong>main thread</strong>
          <div className="block-thread__bar"><i style={{ width: mode === "busy" ? "100%" : mode === "yield" ? `${20 + (ticks % 5) * 15}%` : "8%" }} /></div>
          <small>{mode === "busy" ? s.frozen : mode === "yield" ? s.responsive : "idle"}</small>
        </div>
        <div className="block-actions">
          <button type="button" className="sql-btn sql-btn--danger" onClick={() => { setMode("busy"); setTicks(0); }}>{s.runBusy}</button>
          <button type="button" className="sql-btn sql-btn--ok" onClick={() => { setMode("yield"); setTicks(0); }}>{s.runYield}</button>
          <button type="button" className="sql-btn" onClick={() => { setMode("idle"); setTicks(0); }}>Reset</button>
        </div>
      </div>
      <div className="js-two-col">
        <div className="js-inspector-card">
          <small>{s.busy}</small>
          <p>{s.busyBody}</p>
          <CodeBlock lang="js" code={`while (Date.now() < end) {\n  // burns the call stack\n}`} />
        </div>
        <div className="js-inspector-card">
          <small>{s.yield}</small>
          <p>{s.yieldBody}</p>
          <CodeBlock lang="js" code={`setTimeout(() => {\n  doChunk();\n}, 0);`} />
        </div>
      </div>
    </AdvancedShell>
  );
}

/* 9 — DevTools */
export function Slide39() {
  const { t } = useLang();
  const s = t.s39;
  const panels = [
    { id: "console", label: s.console, body: s.consoleBody, view: "› count 3\n› user { name: \"Hosein\" }\n⚠ deprecated API" },
    { id: "sources", label: s.sources, body: s.sourcesBody, view: "3  handleClick()\n2  dispatchEvent()\n1  global()" },
    { id: "network", label: s.network, body: s.networkBody, view: "GET /users  200  142ms\nPOST /login 401  88ms" },
  ];
  const [active, setActive] = useState(0);

  return (
    <AdvancedShell s={s}>
      <div className="devtools-lab interactive">
        <div className="devtools-tabs">
          {panels.map((panel, index) => (
            <button type="button" key={panel.id} className={active === index ? "is-active" : ""} onClick={() => setActive(index)}>
              {panel.label}
            </button>
          ))}
        </div>
        <div className="devtools-panel">
          <pre>{panels[active].view}</pre>
          <p>{panels[active].body}</p>
        </div>
      </div>
    </AdvancedShell>
  );
}

/* 10 — Capstone quiz */
export function Slide40() {
  const { t } = useLang();
  const s = t.s40;
  const [a1, setA1] = useState(null);
  const [a2, setA2] = useState(null);

  return (
    <AdvancedShell s={s} className="advanced-finale">
      <div className="runtime-quiz interactive">
        <div className="sql-quiz__card">
          <small>01</small>
          <strong>{s.q1}</strong>
          <CodeBlock lang="js" code={`console.log('A');\nsetTimeout(() => console.log('B'));\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');`} />
          <div>
            {[s.q1a, s.q1b, s.q1c].map((opt, i) => (
              <button
                type="button"
                key={opt}
                className={[a1 === i ? "is-selected" : "", a1 !== null && i === 0 ? "is-correct" : "", a1 === i && i !== 0 ? "is-wrong" : ""].filter(Boolean).join(" ")}
                onClick={() => setA1(i)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
        <div className="sql-quiz__card">
          <small>02</small>
          <strong>{s.q2}</strong>
          <div>
            {[s.q2a, s.q2b, s.q2c].map((opt, i) => (
              <button
                type="button"
                key={opt}
                className={[a2 === i ? "is-selected" : "", a2 !== null && i === 1 ? "is-correct" : "", a2 === i && i !== 1 ? "is-wrong" : ""].filter(Boolean).join(" ")}
                onClick={() => setA2(i)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="js-finale"><strong>{s.closing}</strong><span>{s.closingBody}</span></div>
    </AdvancedShell>
  );
}
