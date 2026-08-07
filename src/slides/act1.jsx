import { useEffect, useState } from "react";
import CodeBlock from "../components/CodeBlock";
import { useLang } from "../i18n";

export function Slide1() {
  const { t } = useLang();
  const s = t.s1;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="journey">
        <div className="journey__track">
          <div className="journey__fill" />
        </div>
        {[
          { icon: "💻", label: s.n1 },
          { icon: "⚙️", label: s.n2 },
          { icon: "📡", label: s.n3 },
          { icon: "🌐", label: s.n4 },
          { icon: "📄", label: s.n5 },
        ].map((n) => (
          <div className="journey__node" key={n.label}>
            <div className="journey__dot">{n.icon}</div>
            <div className="journey__label">{n.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Slide2() {
  const { t } = useLang();
  const s = t.s2;
  const parts = [
    { icon: "👨‍🍳", title: s.cpuTitle, body: s.cpuBody },
    { icon: "🍽️", title: s.ramTitle, body: s.ramBody },
    { icon: "🗄️", title: s.storageTitle, body: s.storageBody },
    { icon: "📜", title: s.softwareTitle, body: s.softwareBody },
  ];
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="grid-4 stagger">
        {parts.map((p) => (
          <div className="card kitchen-card" key={p.title}>
            <span className="card__icon">{p.icon}</span>
            <div className="card__title">{p.title}</div>
            <div className="card__body">{p.body}</div>
          </div>
        ))}
      </div>
      <div className="prompt">
        <span>💬</span>
        <span>
          <strong>{s.prompt}</strong> &ldquo;{s.promptQ}&rdquo;
        </span>
      </div>
    </div>
  );
}

export function Slide3() {
  const { t } = useLang();
  const s = t.s3;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="os-examples">
        <span className="os-chip">Windows</span>
        <span className="os-chip">macOS</span>
        <span className="os-chip">Linux</span>
      </div>
      <div className="os-hub">
        <div className="os-hub__center">
          OS
          <span style={{ fontSize: "0.65rem", fontWeight: 500 }}>
            {s.manager}
          </span>
        </div>
        <div className="os-hub__orbit">
          <span>🖥️</span>
          {s.hardware}
        </div>
        <div className="os-hub__orbit">
          <span>📁</span>
          {s.files}
        </div>
        <div className="os-hub__orbit">
          <span>⚙️</span>
          {s.programs}
        </div>
      </div>
      <div className="grid-3 stagger">
        <div className="card">
          <span className="card__icon">🖥️</span>
          <div className="card__title">{s.card1Title}</div>
          <div className="card__body">{s.card1Body}</div>
        </div>
        <div className="card">
          <span className="card__icon">📁</span>
          <div className="card__title">{s.card2Title}</div>
          <div className="card__body">{s.card2Body}</div>
        </div>
        <div className="card">
          <span className="card__icon">⚙️</span>
          <div className="card__title">{s.card3Title}</div>
          <div className="card__body">{s.card3Body}</div>
        </div>
      </div>
      <div className="prompt">
        <span>💬</span>
        <span>
          <strong>{s.prompt}</strong> &ldquo;{s.promptQ}&rdquo;
        </span>
      </div>
    </div>
  );
}

export function Slide4() {
  const { t } = useLang();
  const s = t.s4;
  const [step, setStep] = useState(0);
  const steps = [s.step1, s.step2, s.step3, s.step4];

  useEffect(() => {
    const id = setInterval(() => setStep((x) => (x + 1) % 4), 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="pipeline">
        {steps.map((label, i) => (
          <div key={label} style={{ display: "contents" }}>
            {i > 0 && <div className="pipeline__arrow">→</div>}
            <div
              className={`pipeline__step ${step === i ? "pipeline__step--active" : ""}`}
            >
              <div className="pipeline__num">0{i + 1}</div>
              <div className="pipeline__label">{label}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="grid-2">
        <div>
          <CodeBlock
            label={s.codeLabel}
            lang="js"
            code={`let name = "Alice";
console.log("Hello, " + name);
// Output: Hello, Alice`}
          />
          <p className="card__body" style={{ marginTop: "0.75rem" }}>
            {s.afterCode}
          </p>
        </div>
        <div className="note-box">
          <strong>🧠 {s.processTitle}</strong>
          <p
            style={{
              marginTop: "0.4rem",
              fontSize: "0.9rem",
              color: "var(--dim)",
            }}
          >
            {s.processBody}
          </p>
        </div>
      </div>
      <div className="prompt">
        <span>💬</span>
        <span>
          <strong>{s.prompt}</strong> &ldquo;{s.promptQ}&rdquo;
        </span>
      </div>
    </div>
  );
}

export function Slide5() {
  const { t } = useLang();
  const s = t.s5;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="grid-2">
        <div>
          <div className="file-tree" dir="ltr" style={{ marginTop: "2rem" }}>
            <div className="ft-line">
              <span className="ft-folder">my-website/</span>
            </div>
            <div className="ft-line">
              ├── <span className="ft-file">index.html</span>
            </div>
            <div className="ft-line">
              ├── <span className="ft-file">style.css</span>
            </div>
            <div className="ft-line">
              ├── <span className="ft-file">script.js</span>
            </div>
            <div className="ft-line">
              └── <span className="ft-folder">images/</span>
            </div>
            <div className="ft-line">
              &nbsp;&nbsp;&nbsp;└── <span className="ft-file">logo.png</span>
            </div>
          </div>
          <p className="card__body" style={{ marginTop: "0.65rem" }}>
            {s.pathNote}
          </p>
          <div className="ext-pills">
            <div className="ext-pill">
              <strong>.html</strong>
              {s.extStruct}
            </div>
            <div className="ext-pill">
              <strong>.css</strong>
              {s.extStyle}
            </div>
            <div className="ext-pill">
              <strong>.js</strong>
              {s.extBehavior}
            </div>
          </div>
        </div>
        <div>
          <p className="card__title" style={{ marginBottom: "0.5rem" }}>
            {s.termTitle}
          </p>
          <div className="terminal" dir="ltr">
            <div className="terminal__bar">
              <span className="terminal__dot" />
              <span className="terminal__dot" />
              <span className="terminal__dot" />
            </div>
            <div className="terminal__body">
              <div
                className="terminal__line"
                style={{ animationDelay: "0.2s" }}
              >
                <span className="terminal__prompt">$</span> pwd{" "}
                <span className="terminal__cm">{s.cmPwd}</span>
              </div>
              <div
                className="terminal__line"
                style={{ animationDelay: "0.6s" }}
              >
                <span className="terminal__prompt">$</span> ls{" "}
                <span className="terminal__cm">{s.cmLs}</span>
              </div>
              <div className="terminal__line" style={{ animationDelay: "1s" }}>
                <span className="terminal__prompt">$</span> cd folder{" "}
                <span className="terminal__cm">{s.cmCd}</span>
              </div>
              <div
                className="terminal__line"
                style={{ animationDelay: "1.4s" }}
              >
                <span className="terminal__prompt">$</span> cd ..{" "}
                <span className="terminal__cm">{s.cmUp}</span>
              </div>
              <div
                className="terminal__line"
                style={{ animationDelay: "1.8s" }}
              >
                <span className="terminal__prompt">$</span> mkdir app{" "}
                <span className="terminal__cm">{s.cmMk}</span>
                <span className="terminal__cursor" />
              </div>
            </div>
          </div>
          <p className="card__body" style={{ marginTop: "0.65rem" }}>
            {s.termNote}
          </p>
        </div>
      </div>
      <div className="prompt">
        <span>💬</span>
        <span>
          <strong>{s.prompt}</strong> {s.promptQ} <code>pwd</code>. {s.promptQ2}
        </span>
      </div>
    </div>
  );
}

export function Slide6() {
  const { t } = useLang();
  const s = t.s6;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="net-path">
        {[
          { icon: "📱", title: s.device, desc: s.deviceDesc },
          { icon: "📡", title: s.router, desc: s.routerDesc },
          { icon: "🏢", title: s.isp, desc: s.ispDesc },
          { icon: "🌍", title: s.internet, desc: s.internetDesc },
        ].map((n, i, arr) => (
          <div key={n.title} style={{ display: "contents" }}>
            <div className="net-node">
              <div className="net-node__icon">{n.icon}</div>
              <div className="net-node__title">{n.title}</div>
              <div className="net-node__desc">{n.desc}</div>
            </div>
            {i < arr.length - 1 && <div className="net-connector" />}
          </div>
        ))}
      </div>
      <div className="net-info">
        <div className="card">
          <div className="card__title">🏠 {s.lanTitle}</div>
          <div className="card__body">{s.lanBody}</div>
        </div>
        <div className="card">
          <div className="card__title">🌍 {s.netTitle}</div>
          <div className="card__body">{s.netBody}</div>
        </div>
      </div>
      <div className="prompt">
        <span>💬</span>
        <span>
          <strong>{s.prompt}</strong> &ldquo;{s.promptQ}&rdquo;
        </span>
      </div>
    </div>
  );
}

export function Slide7() {
  const { t } = useLang();
  const s = t.s7;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="packet-stage">
        <div className="packet-word">HELLO</div>
        <div className="packet-pieces">
          <div className="packet">
            HE<small>pkt #1</small>
          </div>
          <div className="packet">
            LL<small>pkt #2</small>
          </div>
          <div className="packet">
            O<small>pkt #3</small>
          </div>
        </div>
      </div>
      <div className="packet-steps">
        {[
          { n: s.split, t: s.splitT },
          { n: s.label, t: s.labelT },
          { n: s.send, t: s.sendT },
          { n: s.travel, t: s.travelT },
          { n: s.reassemble, t: s.reassembleT },
        ].map((step) => (
          <div className="packet-step" key={step.n}>
            <div className="packet-step__n">{step.n}</div>
            <div className="packet-step__t">{step.t}</div>
          </div>
        ))}
      </div>
      <div className="note-box" style={{ marginTop: "1rem" }}>
        <strong>📦 {s.analogyTitle}</strong>
        <p
          style={{
            marginTop: "0.35rem",
            fontSize: "0.9rem",
            color: "var(--dim)",
          }}
        >
          {s.analogyBody}
        </p>
      </div>
      <div className="activity-box">
        <strong>🎮 {s.activityTitle}</strong>
        <p style={{ marginTop: "0.35rem" }}>
          {s.activityBody}
          <br />
          <strong>{s.tcpTeam}</strong> {s.tcpTeamBody}
          <br />
          <strong>{s.udpTeam}</strong> {s.udpTeamBody}
        </p>
      </div>
    </div>
  );
}

export function Slide8() {
  const { t } = useLang();
  const s = t.s8;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="prompt" style={{ marginTop: 0, marginBottom: "1rem" }}>
        <span>💬</span>
        <span>
          <strong>{s.ask}</strong> &ldquo;{s.askQ}&rdquo;
        </span>
      </div>
      <div className="protocol-cols">
        <div className="protocol protocol--tcp">
          <div className="protocol__head">📷 {s.tcpHead}</div>
          <ul className="protocol__steps">
            <li>
              <span className="step-n">01</span>
              <span>{s.tcp1}</span>
            </li>
            <li className="lost">
              <span className="step-n">02</span>
              <span>{s.tcp2}</span>
            </li>
            <li>
              <span className="step-n">03</span>
              <span>{s.tcp3}</span>
            </li>
            <li className="ok">
              <span className="step-n">04</span>
              <span>{s.tcp4}</span>
            </li>
            <li className="ok">
              <span className="step-n">05</span>
              <span>{s.tcp5}</span>
            </li>
          </ul>
          <p className="protocol__foot">{s.tcpFoot}</p>
        </div>
        <div className="protocol protocol--udp">
          <div className="protocol__head">🎮 {s.udpHead}</div>
          <ul className="protocol__steps">
            <li>
              <span className="step-n">01</span>
              <span>{s.udp1}</span>
            </li>
            <li className="lost">
              <span className="step-n">02</span>
              <span>{s.udp2}</span>
            </li>
            <li>
              <span className="step-n">03</span>
              <span>{s.udp3}</span>
            </li>
            <li className="ok">
              <span className="step-n">04</span>
              <span>{s.udp4}</span>
            </li>
            <li className="ok">
              <span className="step-n">05</span>
              <span>{s.udp5}</span>
            </li>
          </ul>
          <p className="protocol__foot">{s.udpFoot}</p>
        </div>
      </div>
    </div>
  );
}

export function Slide9() {
  const { t } = useLang();
  const s = t.s9;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="dns-flow">
        <div className="dns-step">
          <div className="dns-step__icon">⌨️</div>
          <div className="dns-step__label">{s.typeDomain}</div>
          <div className="dns-step__sub">google.com</div>
        </div>
        <div className="dns-arrow">→</div>
        <div className="dns-step">
          <div className="dns-step__icon">📖</div>
          <div className="dns-step__label">{s.dnsLookup}</div>
          <div className="dns-step__sub">142.250.80.46</div>
        </div>
        <div className="dns-arrow">→</div>
        <div className="dns-step">
          <div className="dns-step__icon">📤</div>
          <div className="dns-step__label">{s.sendReq}</div>
          <div className="dns-step__sub">{s.toIp}</div>
        </div>
        <div className="dns-arrow">→</div>
        <div className="dns-step">
          <div className="dns-step__icon">🏢</div>
          <div className="dns-step__label">{s.serverResp}</div>
          <div className="dns-step__sub">{s.pageArrives}</div>
        </div>
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card__title">📖 {s.dnsTitle}</div>
          <div className="card__body">
            {s.dnsBody1}{" "}
            <strong style={{ color: "var(--accent)" }}>
              google.com → 142.250.80.46
            </strong>
            <br />
            {s.dnsBody2}
          </div>
        </div>
        <div className="card">
          <div className="card__title">🤝 {s.clientServer}</div>
          <div className="card__body">
            <strong style={{ color: "var(--cool)" }}>{s.client}</strong>{" "}
            {s.clientDesc}
            <br />
            <strong style={{ color: "var(--accent)" }}>{s.server}</strong>{" "}
            {s.serverDesc}
          </div>
        </div>
      </div>
      <div className="prompt">
        <span>💬</span>
        <span>
          <strong>{s.prompt}</strong> &ldquo;{s.promptQ}&rdquo;
        </span>
      </div>
    </div>
  );
}

export function Slide10() {
  const { t } = useLang();
  const s = t.s10;
  return (
    <div className="slide slide--browser-build">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="browser-demo">
        <div className="layer-stack">
          <div className="layer layer--html">
            <div className="layer__title">{s.htmlTitle}</div>
            <div className="layer__body">{s.htmlBody}</div>
          </div>
          <div className="layer layer--css">
            <div className="layer__title">{s.cssTitle}</div>
            <div className="layer__body">{s.cssBody}</div>
          </div>
          <div className="layer layer--js">
            <div className="layer__title">{s.jsTitle}</div>
            <div className="layer__body">{s.jsBody}</div>
          </div>
          <div className="code-samples">
            <CodeBlock
              label={s.demoLabel}
              lang="html"
              code={`<!-- HTML -->
<h1>Alice</h1>
<p>Web Developer</p>
<button id="greet-button">Click me ⚡</button>`}
            />
            <CodeBlock
              lang="css"
              code={`/* CSS */
h1 { color: purple; }
button {
  background: purple;
  color: white;
}`}
            />
            <CodeBlock
              lang="js"
              code={`// JavaScript
document.querySelector("#greet-button")
  .addEventListener("click",
    () => alert("Hi!"));`}
            />
          </div>
        </div>
        <div>
          <div className="mini-card-preview">
            <h3>Alice</h3>
            <p>Web Developer</p>
            <button
              type="button"
              className="spark"
              onClick={() => window.alert("Hi!")}
            >
              {s.clickMe}
            </button>
          </div>
          <p className="section-label" style={{ marginTop: "1.25rem" }}>
            🧠 {s.recap}
          </p>
          <div className="recap-q" style={{ gridTemplateColumns: "1fr" }}>
            <div className="card">
              <div className="card__title">{s.q1}</div>
              <div className="card__body">{s.a1}</div>
            </div>
            <div className="card">
              <div className="card__title">{s.q2}</div>
              <div className="card__body">{s.a2}</div>
            </div>
            <div className="card">
              <div className="card__title">{s.q3}</div>
              <div className="card__body">{s.a3}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
