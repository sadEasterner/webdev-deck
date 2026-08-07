import { useEffect, useState } from "react";
import CodeBlock from "../components/CodeBlock";
import { useLang } from "../i18n";

export function Slide11() {
  const { t } = useLang();
  const s = t.s11;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">
        {s.titleTop}
        <br />
        {s.titleBottom}
      </h1>
      <p className="lede">{s.lede}</p>
      <div className="pillars">
        <div className="pillar">
          <span className="pillar__icon">🏗️</span>
          <div className="pillar__name">HTML</div>
          <div className="pillar__desc">{s.htmlDesc}</div>
        </div>
        <div className="pillar">
          <span className="pillar__icon">🎨</span>
          <div className="pillar__name">CSS</div>
          <div className="pillar__desc">{s.cssDesc}</div>
        </div>
        <div className="pillar">
          <span className="pillar__icon">⚡</span>
          <div className="pillar__name">JavaScript</div>
          <div className="pillar__desc">{s.jsDesc}</div>
        </div>
      </div>
      <div className="profile-assemble">
        <div className="avatar-circle" aria-label={t.personName}>
          {t.personInitials}
        </div>
        <h3>{t.personName}</h3>
        <p>{t.personRole}</p>
      </div>
      <p className="lede" style={{ marginTop: "1.25rem", marginBottom: 0 }}>
        {s.closing}
      </p>
    </div>
  );
}

export function Slide12() {
  const { t } = useLang();
  const s = t.s12;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="house">
        <div className="house-layer">
          <div className="house-layer__title">{s.htmlTitle}</div>
          <div className="house-layer__body">{s.htmlBody}</div>
        </div>
        <div className="house-layer">
          <div className="house-layer__title">{s.cssTitle}</div>
          <div className="house-layer__body">{s.cssBody}</div>
        </div>
        <div className="house-layer">
          <div className="house-layer__title">{s.jsTitle}</div>
          <div className="house-layer__body">{s.jsBody}</div>
        </div>
      </div>
      <div className="prompt">
        <span>🔍</span>
        <span>
          <strong>{s.prompt}</strong> {s.promptQ}
        </span>
      </div>
    </div>
  );
}

export function Slide13() {
  const { t } = useLang();
  const s = t.s13;
  const [active, setActive] = useState(0);
  const annos = [
    {
      tag: "<!DOCTYPE html>",
      desc: s.doctype,
      lines: [1],
    },
    {
      tag: "<head>",
      desc: s.head,
      lines: [3, 4, 5],
    },
    {
      tag: "<body>",
      desc: s.body,
      lines: [6, 7, 8, 9],
    },
  ];

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % 3), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="grid-2">
        <CodeBlock
          label="index.html"
          lang="html"
          highlightLines={annos[active].lines}
          code={`<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Hosein's Profile</title>
  </head>
  <body>
    <h1>Hosein Seifi</h1>
    <p>Beginner Web Developer</p>
  </body>
</html>`}
        />
        <div>
          <p className="card__title" style={{ marginBottom: "0.65rem" }}>
            {s.partsTitle}
          </p>
          <div className="anno-list">
            {annos.map((a, i) => (
              <div
                key={a.tag}
                className={`anno ${active === i ? "anno--active" : ""}`}
                onMouseEnter={() => setActive(i)}
              >
                <div className="anno__tag">{a.tag}</div>
                <div className="anno__desc">{a.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="prompt">
        <span>✏️</span>
        <span>
          <strong>{s.prompt}</strong> {s.promptQ} <code>&lt;h1&gt;</code>{" "}
          {s.promptQ2}
        </span>
      </div>
    </div>
  );
}

export function Slide14() {
  const { t } = useLang();
  const s = t.s14;
  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <div className="grid-2">
        <div>
          <p className="card__title" style={{ marginBottom: "0.5rem" }}>
            {s.semanticTitle}
          </p>
          <CodeBlock
            lang="html"
            code={`<article class="profile-card">
  <header>
    <img src="avatar.jpg"
         alt="Hosein Seifi" />
    <h1>Hosein Seifi</h1>
    <p>Beginner Web Developer</p>
  </header>
  <section>
    <p>I'm learning how websites
       are built.</p>
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript</li>
    </ul>
  </section>
  <footer>
    <button>Follow</button>
    <a href="#">Contact</a>
  </footer>
</article>`}
          />
        </div>
        <div>
          <p className="card__title" style={{ marginBottom: "0.5rem" }}>
            {s.wireTitle}
          </p>
          <div className="wireframe">
            <div className="wf-label">
              &lt;article class=&quot;profile-card&quot;&gt;
            </div>
            <div className="wf-article">
              <div className="wf-label">&lt;header&gt;</div>
              <div className="wf-header">
                <div
                  className="wf-avatar"
                  title="img"
                  aria-label={t.personName}
                />
                <div>
                  <div
                    style={{
                      color: "var(--text)",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    {t.personName}
                  </div>
                  <div style={{ color: "var(--muted)", fontSize: "0.72rem" }}>
                    {t.personRole}
                  </div>
                </div>
              </div>
              <div className="wf-label">&lt;section&gt;</div>
              <div className="wf-section">
                <div style={{ color: "var(--dim)", marginBottom: "0.35rem" }}>
                  {t.personBio}
                </div>
                <div style={{ color: "var(--cool)" }}>
                  • HTML · CSS · JavaScript
                </div>
              </div>
              <div className="wf-label">&lt;footer&gt;</div>
              <div className="wf-footer">
                <span className="wf-btn">{t.follow}</span>
                <span className="wf-link">{t.contact}</span>
              </div>
            </div>
          </div>
          <p className="section-label" style={{ marginTop: "0.85rem" }}>
            {s.keyConcepts}
          </p>
          <div className="concept-grid">
            <div className="card">
              <div className="card__title">{s.openClose}</div>
              <div className="card__body">
                <code>&lt;p&gt;content&lt;/p&gt;</code> {s.openCloseBody}
              </div>
            </div>
            <div className="card">
              <div className="card__title">{s.nesting}</div>
              <div className="card__body">{s.nestingBody}</div>
            </div>
            <div className="card">
              <div className="card__title">{s.attrs}</div>
              <div className="card__body">{s.attrsBody}</div>
            </div>
            <div className="card">
              <div className="card__title">{s.semantic}</div>
              <div className="card__body">{s.semanticBody}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Slide15() {
  const { t } = useLang();
  const s = t.s15;
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 4), 1600);
    return () => clearInterval(id);
  }, []);

  const cardClass = [
    "profile-card",
    "live-card",
    phase >= 1 ? "live-card--styled" : "",
    phase >= 2 ? "live-card--h1" : "",
    phase >= 3 ? "live-card--btn" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="css-preview-wrap">
        <div>
          <CodeBlock
            lang="css"
            code={`.profile-card {
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 24px
    rgba(109, 40, 217, 0.12);
  padding: 32px;
  font-family: 'Inter', sans-serif;
  color: #1e1b4b;
}
.profile-card h1 {
  color: #7c3aed;
  font-size: 1.5rem;
}
.profile-card button {
  background: #7c3aed;
  color: white;
  border-radius: 8px;
  border: none;
  padding: 10px 24px;
}`}
          />
        </div>
        <div>
          <article className={cardClass}>
            <h1>{t.personName}</h1>
            <p>{t.personRole}</p>
            <button type="button">{t.follow}</button>
          </article>
          <div className="css-rules" style={{ marginTop: "0.75rem" }}>
            <div
              className={`css-rule-note ${phase >= 1 ? "css-rule-note--on" : ""}`}
            >
              <strong>border-radius</strong>
              {s.rule1}
            </div>
            <div
              className={`css-rule-note ${phase >= 1 ? "css-rule-note--on" : ""}`}
            >
              <strong>box-shadow</strong>
              {s.rule2}
            </div>
            <div
              className={`css-rule-note ${phase >= 2 ? "css-rule-note--on" : ""}`}
            >
              <strong>color: #7c3aed</strong>
              {s.rule3}
            </div>
          </div>
        </div>
      </div>
      <div className="prompt">
        <span>✏️</span>
        <span>
          <strong>{s.prompt}</strong> {s.promptQ}
        </span>
      </div>
    </div>
  );
}

export function Slide16() {
  const { t } = useLang();
  const s = t.s16;
  const [hl, setHl] = useState(null);
  const [boxValues, setBoxValues] = useState({
    margin: 28,
    border: 6,
    padding: 24,
  });
  const controls = [
    { id: "margin", min: 8, max: 48, step: 4 },
    { id: "border", min: 2, max: 14, step: 2 },
    { id: "padding", min: 8, max: 40, step: 4 },
  ];
  const changeValue = (id, amount) => {
    const control = controls.find((item) => item.id === id);
    setBoxValues((values) => ({
      ...values,
      [id]: Math.min(control.max, Math.max(control.min, values[id] + amount)),
    }));
    setHl(id);
  };
  const layers = [
    { id: "content", title: s.contentTitle, body: s.contentBody },
    { id: "padding", title: s.paddingTitle, body: s.paddingBody },
    { id: "border", title: s.borderTitle, body: s.borderBody },
    { id: "margin", title: s.marginTitle, body: s.marginBody },
  ];

  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="grid-2">
        <div className="box-model interactive">
          <div className="bm-page" aria-label={s.pagePreview}>
            <div className="bm-browser-bar">
              <span />
              <span />
              <span />
              <div>example.com</div>
            </div>
            <header className="bm-page-header">
              <strong>LOGO</strong>
              <span>Home</span>
              <span>About</span>
              <span>Contact</span>
            </header>
            <div className="bm-page-body">
              <aside>
                <span>&lt;nav&gt;</span>
                <i />
                <i />
                <i />
              </aside>
              <main>
                <div className="bm-page-tag">&lt;main&gt;</div>
                <div className="bm-page-heading" />
                <div className="bm-page-copy">
                  <i />
                  <i />
                </div>
                <section className="bm-demo-section">
                  <div className="bm-page-tag">&lt;section&gt;</div>
                  <div className="bm-static-row">
                    <div className="bm-static-card" />
                    <div className="bm-static-card" />
                  </div>
                  <div
                    className={`bm-margin ${hl === "margin" ? "bm-margin--hl" : ""}`}
                    style={{ padding: `${boxValues.margin}px` }}
                    onMouseEnter={() => setHl("margin")}
                    onMouseLeave={() => setHl(null)}
                    onClick={() => setHl(hl === "margin" ? null : "margin")}
                  >
                    <div className="bm-label">margin</div>
                    <div
                      className={`bm-border ${hl === "border" ? "bm-border--hl" : ""}`}
                      style={{ borderWidth: `${boxValues.border}px` }}
                      onMouseEnter={(e) => {
                        e.stopPropagation();
                        setHl("border");
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        setHl(hl === "border" ? null : "border");
                      }}
                    >
                      {/* <div className="bm-label">border</div> */}
                      <div
                        className={`bm-padding ${hl === "padding" ? "bm-padding--hl" : ""}`}
                        style={{ padding: `${boxValues.padding}px` }}
                        onMouseEnter={(e) => {
                          e.stopPropagation();
                          setHl("padding");
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setHl(hl === "padding" ? null : "padding");
                        }}
                      >
                        <div className="bm-label">padding</div>
                        <div
                          className={`bm-content ${hl === "content" ? "bm-content--hl" : ""}`}
                          onMouseEnter={(e) => {
                            e.stopPropagation();
                            setHl("content");
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setHl(hl === "content" ? null : "content");
                          }}
                        >
                          content
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bm-static-wide" />
                </section>
              </main>
            </div>
            <div className="bm-page-footer">&lt;footer&gt;</div>
          </div>
        </div>
        <div>
          <div className="bm-controls interactive" aria-label={s.controlsLabel}>
            {controls.map((control) => (
              <div className="bm-control" key={control.id}>
                <span className="bm-control__name">{control.id}</span>
                <button
                  type="button"
                  onClick={() => changeValue(control.id, -control.step)}
                  disabled={boxValues[control.id] === control.min}
                  aria-label={`${s.decrease} ${control.id}`}
                >
                  −
                </button>
                <output>{boxValues[control.id]}px</output>
                <button
                  type="button"
                  onClick={() => changeValue(control.id, control.step)}
                  disabled={boxValues[control.id] === control.max}
                  aria-label={`${s.increase} ${control.id}`}
                >
                  +
                </button>
              </div>
            ))}
          </div>
          <p className="card__title" style={{ marginBottom: "0.65rem" }}>
            {s.analogyTitle}
          </p>
          <div className="bm-legend interactive">
            {layers.map((l) => (
              <button
                type="button"
                key={l.id}
                className={`bm-legend-item ${hl === l.id ? "bm-legend-item--hl" : ""}`}
                onMouseEnter={() => setHl(l.id)}
                onMouseLeave={() => setHl(null)}
                onClick={() => setHl(hl === l.id ? null : l.id)}
              >
                <strong>{l.title}</strong>
                <span>{l.body}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="prompt">
        <span>✏️</span>
        <span>
          <strong>{s.prompt}</strong> {s.promptQ}
        </span>
      </div>
    </div>
  );
}

export function Slide17() {
  const { t } = useLang();
  const s = t.s17;
  return (
    <div className="slide slide--responsive">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="grid-2">
        <div>
          <CodeBlock
            lang="css"
            code={`.card-header {
  display: flex;
  align-items: center;
  gap: 20px;
}
/* Mobile: stack vertically */
@media (max-width: 600px) {
  .card-header {
    flex-direction: column;
    text-align: center;
  }
}`}
          />
        </div>
        <div className="viewport-demo">
          <div className="viewport-frame">
            <div className="flex-demo">
              <div className="flex-avatar" aria-label={t.personName}>
                {t.personInitials}
              </div>
              <div className="flex-info">
                <h4>{t.personName}</h4>
                <p>{t.personRole}</p>
              </div>
            </div>
          </div>
          <div className="viewport-labels">
            <span>{s.desktop}</span>
            <span>{s.mobile}</span>
          </div>
          <p
            className="card__body"
            style={{ marginTop: "0.75rem", textAlign: "center" }}
          >
            {s.note}
          </p>
        </div>
      </div>
      <div className="mq-notes">
        <div className="card">
          <div className="card__title">{s.flexTitle}</div>
          <div className="card__body">{s.flexBody}</div>
        </div>
        <div className="card">
          <div className="card__title">{s.alignTitle}</div>
          <div className="card__body">{s.alignBody}</div>
        </div>
        <div className="card">
          <div className="card__title">{s.gapTitle}</div>
          <div className="card__body">{s.gapBody}</div>
        </div>
        <div className="card">
          <div className="card__title">{s.mediaTitle}</div>
          <div className="card__body">{s.mediaBody}</div>
        </div>
      </div>
      <div className="prompt">
        <span>✏️</span>
        <span>
          <strong>{s.prompt}</strong> {s.promptQ}
        </span>
      </div>
    </div>
  );
}

export function Slide18() {
  const { t } = useLang();
  const s = t.s18;
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 3), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="grid-2">
        <div>
          <p className="card__title" style={{ marginBottom: "0.5rem" }}>
            {s.toolsTitle}
          </p>
          <CodeBlock
            lang="js"
            code={`// 1. Find an element
const nameEl =
  document.querySelector('h1');
// 2. Read or change its text
nameEl.textContent = 'Hosein Seifi';
// 3. Add or remove a CSS class
nameEl.classList.add('highlight');
nameEl.classList.remove('highlight');`}
          />
          <div className="grid-2" style={{ marginTop: "0.75rem" }}>
            <div className="card">
              <div className="card__title">{s.variable}</div>
              <div className="card__body">
                {s.variableBody} <code>const name = &apos;Hosein&apos;</code>
              </div>
            </div>
            <div className="card">
              <div className="card__title">{s.function}</div>
              <div className="card__body">
                {s.functionBody} <code>function greet() {"{}"}</code>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="dom-tools" style={{ marginBottom: "0.75rem" }}>
            <div className="dom-tool">
              <strong>{s.htmlDom}</strong>
              {s.htmlDomBody}
            </div>
            <div className="dom-tool">
              <strong>{s.query}</strong>
              {s.queryBody}
            </div>
            <div className="dom-tool">
              <strong>{s.update}</strong>
              {s.updateBody}
            </div>
          </div>
          <div className="dom-tree" dir="ltr">
            <div>document</div>
            <div style={{ paddingInlineStart: "1rem" }}>└─ html</div>
            <div style={{ paddingInlineStart: "2rem" }}>└─ body</div>
            <div style={{ paddingInlineStart: "3rem" }}>
              └─{" "}
              <span
                className={`dom-node ${
                  phase === 1
                    ? "dom-node--hl"
                    : phase === 2
                      ? "dom-node--changed"
                      : ""
                }`}
              >
                h1 &quot;{phase === 2 ? "Hosein Seifi" : "Alice"}&quot;
              </span>
            </div>
            <div style={{ paddingInlineStart: "3rem" }}>
              └─ p &quot;Web Developer&quot;
            </div>
          </div>
        </div>
      </div>
      <div className="prompt">
        <span>✏️</span>
        <span>
          <strong>{s.prompt}</strong> {s.promptQ}{" "}
          <code>
            document.querySelector(&apos;h1&apos;).textContent =
            &apos;Hello!&apos;
          </code>{" "}
          {s.promptQ2}
        </span>
      </div>
    </div>
  );
}

export function Slide19() {
  const { t } = useLang();
  const s = t.s19;
  const [following, setFollowing] = useState(false);
  const [likes, setLikes] = useState(0);
  const [dark, setDark] = useState(false);

  return (
    <div className="slide">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <p className="lede">{s.lede}</p>
      <div className="event-loop">
        <div className="event-beat">
          <div className="event-beat__n">01</div>
          <div className="event-beat__t">{s.beat1}</div>
        </div>
        <div className="event-arrow">→</div>
        <div className="event-beat">
          <div className="event-beat__n">02</div>
          <div className="event-beat__t">{s.beat2}</div>
        </div>
        <div className="event-arrow">→</div>
        <div className="event-beat">
          <div className="event-beat__n">03</div>
          <div className="event-beat__t">{s.beat3}</div>
        </div>
      </div>
      <div className="grid-2">
        <div className={`demo-panel interactive ${dark ? "dark" : ""}`}>
          <div className="demo-card">
            <div className="avatar" aria-label={t.personName}>
              {t.personInitials}
            </div>
            <h3>{t.personName}</h3>
            <p className="role">{t.personRole}</p>
            <div className="demo-btns">
              <button
                type="button"
                className={`demo-btn demo-btn--follow ${following ? "is-following" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setFollowing((f) => !f);
                }}
              >
                {following ? t.following : t.follow}
              </button>
              <button
                type="button"
                className={`demo-btn demo-btn--like ${likes > 0 ? "liked" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setLikes((n) => n + 1);
                }}
              >
                ♥ {likes}
              </button>
              <button
                type="button"
                className="demo-btn demo-btn--theme"
                onClick={(e) => {
                  e.stopPropagation();
                  setDark((d) => !d);
                }}
              >
                {dark ? s.light : s.dark}
              </button>
            </div>
          </div>
        </div>
        <div>
          <p className="card__title" style={{ marginBottom: "0.65rem" }}>
            {s.patternTitle}
          </p>
          <div className="pattern-steps">
            <div className="card">
              <div className="card__title">{s.p1}</div>
              <div className="card__body">{s.p1b}</div>
            </div>
            <div className="card">
              <div className="card__title">{s.p2}</div>
              <div className="card__body">{s.p2b}</div>
            </div>
            <div className="card">
              <div className="card__title">{s.p3}</div>
              <div className="card__body">{s.p3b}</div>
            </div>
          </div>
          <CodeBlock
            lang="js"
            code={`button.addEventListener('click', () => {
  // Follow toggle, like++, or theme switch
});`}
          />
        </div>
      </div>
      <div className="prompt">
        <span>✏️</span>
        <span>
          <strong>{s.prompt}</strong> {s.promptQ}{" "}
          <code>console.log(&apos;clicked!&apos;)</code> {s.promptQ2}
        </span>
      </div>
    </div>
  );
}

export function Slide20() {
  const { t } = useLang();
  const s = t.s20;
  const [flipped, setFlipped] = useState({});
  const questions = [
    { q: s.q1, a: s.a1 },
    { q: s.q2, a: s.a2 },
    { q: s.q3, a: s.a3 },
  ];

  return (
    <div className="slide slide--final">
      <p className="kicker">{s.kicker}</p>
      <h1 className="slide-title">{s.title}</h1>
      <div className="final-overview">
        <div className="complete-card">
          <div className="avatar" aria-label={t.personName}>
            {t.personInitials}
          </div>
          <h3>{t.personName}</h3>
          <p className="role">{t.personRole}</p>
          <p className="bio">{t.personBio}</p>
          <ul className="skills">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
          </ul>
          <div className="actions">
            <span>{t.follow}</span>
            <span>{t.contact}</span>
          </div>
        </div>
        <div className="lang-summary stagger">
          <div className="card">
            <div className="card__title">🏗️ HTML</div>
            <div className="card__body">{s.htmlBody}</div>
          </div>
          <div className="card">
            <div className="card__title">🎨 CSS</div>
            <div className="card__body">{s.cssBody}</div>
          </div>
          <div className="card">
            <div className="card__title">⚡ JavaScript</div>
            <div className="card__body">{s.jsBody}</div>
          </div>
        </div>
      </div>
      <p className="section-label">🚀 {s.challengeLabel}</p>
      <div className="challenges">
        <div className="challenge">
          <div className="challenge__n">01</div>
          <div className="challenge__t">{s.c1t}</div>
          <div className="challenge__d">{s.c1d}</div>
        </div>
        <div className="challenge">
          <div className="challenge__n">02</div>
          <div className="challenge__t">{s.c2t}</div>
          <div className="challenge__d">{s.c2d}</div>
        </div>
        <div className="challenge">
          <div className="challenge__n">03</div>
          <div className="challenge__t">{s.c3t}</div>
          <div className="challenge__d">{s.c3d}</div>
        </div>
      </div>
      <p className="section-label">✅ {s.knowledgeLabel}</p>
      <div className="knowledge interactive">
        {questions.map((item, i) => (
          <div
            key={i}
            className={`flip-card ${flipped[i] ? "is-flipped" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              setFlipped((f) => ({ ...f, [i]: !f[i] }));
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFlipped((f) => ({ ...f, [i]: !f[i] }));
              }
            }}
            role="button"
            tabIndex={0}
          >
            <div className="flip-inner">
              <div className="flip-front">
                <div className="q-label">Q{i + 1}</div>
                <p>{item.q}</p>
                <div className="flip-hint">{s.clickReveal}</div>
              </div>
              <div className="flip-back">
                <div className="q-label">{s.answer}</div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
