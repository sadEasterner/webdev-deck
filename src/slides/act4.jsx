import { useEffect, useMemo, useState } from "react";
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

export function Slide31() {
  const { t } = useLang();
  const s = t.s31;
  const frames = ["global()", "calculateTotal()", "applyTax()", "formatCurrency()"];
  const [depth, setDepth] = useState(1);
  return (
    <AdvancedShell s={s} className="advanced-opening">
      <div className="execution-grid interactive">
        <div className="call-stack-panel">
          <div className="advanced-label">{s.callStack}</div>
          <div className="call-stack">
            {frames.slice(0, depth).reverse().map((frame, index) => <div className={index === 0 ? "is-running" : ""} key={frame}><span>{depth - index}</span><code>{frame}</code></div>)}
          </div>
          <div className="stack-controls">
            <button type="button" onClick={() => setDepth((value) => Math.max(1, value - 1))} disabled={depth === 1}>{s.pop}</button>
            <button type="button" onClick={() => setDepth((value) => Math.min(frames.length, value + 1))} disabled={depth === frames.length}>{s.push}</button>
          </div>
        </div>
        <div className="execution-contexts">
          <div className="advanced-label">{s.context}</div>
          <div className="context-card"><strong>{frames[depth - 1]}</strong><span><code>this</code><b>window / undefined</b></span><span><code>variables</code><b>{depth * 2} bindings</b></span><span><code>outer</code><b>{depth === 1 ? "null" : frames[depth - 2]}</b></span></div>
          <p>{s.oneAtATime}</p>
        </div>
      </div>
      <div className="advanced-principle"><span>01</span><strong>{s.rule}</strong><p>{s.ruleBody}</p></div>
    </AdvancedShell>
  );
}

export function Slide32() {
  const { t } = useLang();
  const s = t.s32;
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
      <div className="advanced-principle"><span>02</span><strong>{s.closure}</strong><p>{s.closureBody}</p></div>
    </AdvancedShell>
  );
}

export function Slide33() {
  const { t } = useLang();
  const s = t.s33;
  const [active, setActive] = useState(0);
  const chain = [
    { name: "profile", body: "name: 'Hosein'" },
    { name: "User.prototype", body: "greet()" },
    { name: "Object.prototype", body: "toString()" },
    { name: "null", body: s.endChain },
  ];
  return (
    <AdvancedShell s={s}>
      <div className="prototype-grid interactive">
        <div className="prototype-chain">
          {chain.map((item, index) => <button type="button" className={active === index ? "is-active" : ""} onClick={() => setActive(index)} key={item.name}><strong>{item.name}</strong><code>{item.body}</code>{index < chain.length - 1 && <i>↓ [[Prototype]]</i>}</button>)}
        </div>
        <div className="prototype-lookup">
          <small>{s.lookup}</small><code>profile.greet()</code><div className="lookup-path">{chain.slice(0, Math.max(2, active + 1)).map((item) => <span key={item.name}>{item.name}</span>)}</div><strong>{active < 2 ? '"Hello, Hosein!"' : s.notFound}</strong>
        </div>
      </div>
      <div className="js-method-row"><span><code>class</code>{s.classBody}</span><span><code>prototype</code>{s.prototypeBody}</span><span><code>extends</code>{s.extendsBody}</span></div>
    </AdvancedShell>
  );
}

export function Slide34() {
  const { t } = useLang();
  const s = t.s34;
  const source = [{ name: "Ada", score: 92 }, { name: "Linus", score: 67 }, { name: "Grace", score: 88 }, { name: "Brendan", score: 74 }];
  const [stage, setStage] = useState(0);
  const filtered = stage >= 1 ? source.filter((item) => item.score >= 75) : source;
  const sorted = stage >= 2 ? [...filtered].sort((a, b) => b.score - a.score) : filtered;
  const output = stage >= 3 ? sorted.map((item) => `${item.name}: ${item.score}%`) : sorted;
  return (
    <AdvancedShell s={s}>
      <div className="pipeline-lab interactive">
        <div className="pipeline-stages">
          {[s.raw, ".filter()", ".sort()", ".map()"].map((label, index) => <button type="button" className={stage === index ? "is-active" : stage > index ? "is-done" : ""} onClick={() => setStage(index)} key={label}><span>0{index + 1}</span><code>{label}</code></button>)}
        </div>
        <div className="pipeline-data">
          {output.map((item) => typeof item === "string" ? <div key={item}><strong>{item}</strong></div> : <div key={item.name}><strong>{item.name}</strong><span>{item.score}</span></div>)}
        </div>
      </div>
      <CodeBlock lang="js" code={`const leaderboard = users
  .filter(user => user.score >= 75)
  .sort((a, b) => b.score - a.score)
  .map(user => \`${'${user.name}'}: ${'${user.score}'}%\`);`} />
    </AdvancedShell>
  );
}

export function Slide35() {
  const { t } = useLang();
  const s = t.s35;
  const [mode, setMode] = useState("copy");
  const [version, setVersion] = useState(1);
  const update = () => setVersion((value) => value + 1);
  return (
    <AdvancedShell s={s}>
      <div className="immutable-grid interactive">
        <div className="immutable-controls"><button type="button" className={mode === "mutate" ? "is-active danger" : ""} onClick={() => setMode("mutate")}>{s.mutate}</button><button type="button" className={mode === "copy" ? "is-active" : ""} onClick={() => setMode("copy")}>{s.copy}</button></div>
        <div className="reference-scene">
          <div><small>state</small><code>0xA1</code><span>version: {version}</span></div>
          <i className={mode === "copy" ? "is-broken" : ""}>→</i>
          <div className={mode === "copy" ? "is-new" : ""}><small>{mode === "copy" ? "nextState" : "same object"}</small><code>{mode === "copy" ? "0xB2" : "0xA1"}</code><span>version: {version + 1}</span></div>
        </div>
        <button type="button" className="immutable-run" onClick={update}>{s.runUpdate}</button>
      </div>
      <div className="immutable-code"><CodeBlock lang="js" code={mode === "copy" ? `const nextState = {
  ...state,
  user: { ...state.user, online: true }
};` : `// Mutates the existing object
state.user.online = true;
state.version += 1;`} /><div><strong>{mode === "copy" ? s.safe : s.risky}</strong><p>{mode === "copy" ? s.safeBody : s.riskyBody}</p></div></div>
    </AdvancedShell>
  );
}

export function Slide36() {
  const { t } = useLang();
  const s = t.s36;
  const [input, setInput] = useState('{ "name": "Hosein" }');
  const [result, setResult] = useState({ type: "idle", text: s.ready });
  const run = () => { try { const parsed = JSON.parse(input); if (!parsed.email) throw new Error(s.missingEmail); setResult({ type: "ok", text: s.valid }); } catch (error) { setResult({ type: "error", text: error.message }); } };
  return (
    <AdvancedShell s={s}>
      <div className="debug-lab interactive">
        <div className="debug-editor"><div><span>payload.json</span><i>●</i></div><textarea value={input} onChange={(e) => setInput(e.target.value)} spellCheck="false" /><button type="button" onClick={run}>{s.run}</button></div>
        <div className={`debug-console is-${result.type}`}><div>Console</div><span>›</span><code>{result.text}</code><small>{result.type === "error" ? s.caught : s.output}</small></div>
      </div>
      <div className="debug-pattern"><span><code>try</code>{s.tryBody}</span><i>→</i><span><code>throw</code>{s.throwBody}</span><i>→</i><span><code>catch</code>{s.catchBody}</span></div>
    </AdvancedShell>
  );
}

export function Slide37() {
  const { t } = useLang();
  const s = t.s37;
  const order = ["sync: A", "sync: D", "microtask: C", "timer: B"];
  const [step, setStep] = useState(0);
  return (
    <AdvancedShell s={s}>
      <div className="event-loop-lab interactive">
        <div className="loop-code"><CodeBlock lang="js" code={`console.log('A');
setTimeout(() => console.log('B'));
Promise.resolve().then(() => console.log('C'));
console.log('D');`} /></div>
        <div className="queue-board"><div><strong>{s.stack}</strong>{step < 2 && <code>{step === 0 ? "log('A')" : "log('D')"}</code>}</div><div><strong>{s.microtasks}</strong>{step < 3 && <code>then('C')</code>}</div><div><strong>{s.tasks}</strong>{step < 4 && <code>timer('B')</code>}</div></div>
        <div className="loop-output"><strong>{s.output}</strong>{order.slice(0, step).map((item, index) => <code key={item}><span>{index + 1}</span>{item}</code>)}</div>
      </div>
      <div className="loop-controls interactive"><button type="button" onClick={() => setStep(0)}>{s.reset}</button><span>{step} / 4</span><button type="button" onClick={() => setStep((value) => Math.min(4, value + 1))} disabled={step === 4}>{step === 4 ? s.complete : s.next}</button></div>
    </AdvancedShell>
  );
}

export function Slide38() {
  const { t } = useLang();
  const s = t.s38;
  const [run, setRun] = useState(0);
  const [states, setStates] = useState(["idle", "idle", "idle"]);
  useEffect(() => { if (!run) return undefined; setStates(["pending", "pending", "pending"]); const timers = [700, 1200, 950].map((delay, index) => setTimeout(() => setStates((value) => value.map((state, i) => i === index ? "done" : state)), delay)); return () => timers.forEach(clearTimeout); }, [run]);
  const complete = states.every((state) => state === "done");
  return (
    <AdvancedShell s={s}>
      <div className="promise-dashboard interactive">
        <div className="promise-row">{["/user", "/posts", "/stats"].map((name, index) => <div className={`is-${states[index]}`} key={name}><code>{name}</code><i /><strong>{states[index] === "done" ? s.done : states[index] === "pending" ? s.pending : s.waiting}</strong></div>)}</div>
        <div className="promise-join"><span>Promise.all()</span><i>↓</i><strong className={complete ? "is-complete" : ""}>{complete ? s.allReady : s.waitingAll}</strong></div>
        <button type="button" onClick={() => setRun((value) => value + 1)}>{s.runParallel}</button>
      </div>
      <CodeBlock lang="js" code={`const [user, posts, stats] = await Promise.all([
  fetch('/user'), fetch('/posts'), fetch('/stats')
]);`} />
    </AdvancedShell>
  );
}

export function Slide39() {
  const { t } = useLang();
  const s = t.s39;
  const modules = [{ id: "api", name: "api.js", exp: "fetchUser" }, { id: "state", name: "store.js", exp: "getState, dispatch" }, { id: "ui", name: "Profile.js", exp: "renderProfile" }];
  const [active, setActive] = useState("state");
  const selected = modules.find((item) => item.id === active);
  return (
    <AdvancedShell s={s}>
      <div className="module-map interactive">
        <div className="module-files">{modules.map((item) => <button type="button" className={active === item.id ? "is-active" : ""} onClick={() => setActive(item.id)} key={item.id}><span>JS</span><strong>{item.name}</strong><small>export {item.exp}</small></button>)}</div>
        <div className="module-links"><span>import</span><i>→</i><span>compose</span><i>→</i><span>app.js</span></div>
        <div className="module-inspector"><small>{s.selectedModule}</small><strong>{selected.name}</strong><CodeBlock lang="js" code={`// ${selected.name}
export function ${selected.exp.split(",")[0]}() {
  // one focused responsibility
}`} /></div>
      </div>
      <div className="js-method-row"><span><code>export</code>{s.exportBody}</span><span><code>import</code>{s.importBody}</span><span><code>module</code>{s.moduleBody}</span></div>
    </AdvancedShell>
  );
}

export function Slide40() {
  const { t } = useLang();
  const s = t.s40;
  const [action, setAction] = useState("LOAD_DATA");
  const [log, setLog] = useState(["App initialized"]);
  const actions = ["LOAD_DATA", "FILTER_USERS", "SELECT_USER"];
  const dispatch = (name) => { setAction(name); setLog((items) => [`dispatch(${name})`, ...items].slice(0, 4)); };
  return (
    <AdvancedShell s={s} className="advanced-finale">
      <div className="architecture-app interactive">
        <div className="architecture-flow"><div><span>01</span><strong>UI</strong><small>{s.ui}</small></div><i>→</i><div><span>02</span><strong>Actions</strong><small>{action}</small></div><i>→</i><div><span>03</span><strong>Store</strong><small>{s.state}</small></div><i>→</i><div><span>04</span><strong>API</strong><small>async / await</small></div></div>
        <div className="architecture-console"><div className="architecture-actions">{actions.map((name) => <button type="button" className={action === name ? "is-active" : ""} onClick={() => dispatch(name)} key={name}>{name}</button>)}</div><div className="architecture-log"><strong>{s.eventLog}</strong>{log.map((item, index) => <code key={`${item}-${index}`}>› {item}</code>)}</div></div>
      </div>
      <div className="advanced-summary"><div><strong>{s.mentalModel}</strong><span>{s.mentalBody}</span></div><div><strong>{s.dataFlow}</strong><span>{s.dataBody}</span></div><div><strong>{s.resilience}</strong><span>{s.resilienceBody}</span></div><div><strong>{s.structure}</strong><span>{s.structureBody}</span></div></div>
    </AdvancedShell>
  );
}
