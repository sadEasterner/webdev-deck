# BRIEF — "From Computer to Website" interactive presentation

## Goal
Build a polished, animated, single-page web presentation (React + Vite) covering TWO
lesson decks as one continuous course in two acts. Deploy it as a static build.

Source content is in this folder:
- `content/packet.txt`  → ACT I  ("From Computer to Website", 10 slides)
- `content/profile.txt` → ACT II ("Build Your First Interactive Profile Card", 10 slides)

Read BOTH files completely before writing any code. Every slide's text, code sample,
and "Try it" prompt must be carried across. Do not invent new lesson content and do not
drop content to save effort — 20 slides total.

## Audience
Absolute beginners learning web development. Delivered live by a teacher on a projector,
then shared as a link for self-study. Clarity beats cleverness.

## Design system — match the existing sibling deck exactly

This must look like it belongs to the same series as our existing presentation.
Dark, warm, editorial — like a well-printed book, not a corporate slide deck.

```
--bg:        #0E0D0B   /* page background, warm near-black */
--surface:   #1a1814   /* raised cards */
--surface-2: #0c0b09   /* recessed wells, code blocks */
--text:      #F1ECE0   /* primary cream */
--text-dim:  #C9C2B2   /* secondary */
--muted:     #7A7568   /* captions, slide numbers */
--amber:     #E8B98A   /* primary accent */
--tan:       #D4A574   /* secondary accent */
--brick:     #A53A2E   /* alerts, "lost packet", errors */
--slate:     #8FA4B0   /* cool accent, network/data */
```

Fonts — load from Google Fonts in `index.html`:
- Display / headings: **Fraunces**, Georgia, serif
- Body copy: **Newsreader**, Georgia, serif
- Code + terminal: **JetBrains Mono**, ui-monospace, monospace

Primary easing: `cubic-bezier(0.2, 0.7, 0.2, 1)`. Secondary: `cubic-bezier(0.55, 0, 0.7, 1)`.

## Technical constraints (non-negotiable)

- **React 18 + Vite**, plain CSS (CSS modules or a single stylesheet + CSS custom properties).
- **No Tailwind. No framer-motion, GSAP, three.js, or any animation library.** All motion is
  hand-written CSS `@keyframes` + transitions, exactly like the sibling deck. This keeps the
  bundle small and the aesthetic consistent.
- Base path must be `/` and the build must work when served as a static folder by nginx.
- Target bundle ≤ ~400 KB JS. It is a slide deck, not an app.
- Must work offline after first load — no runtime CDN calls except the Google Fonts stylesheet.
- No external images. Every visual is CSS or inline SVG that you author.

## Navigation & UX

- One slide fills the viewport. Advance with **→ / Space / click-right**, back with **← / click-left**.
- **Home** jumps to slide 1, **End** to the last slide.
- Thin progress bar pinned to the top showing position through all 20 slides.
- Slide counter bottom-right (`07 / 20`), and the act name bottom-left ("Act I — From Computer to Website").
- Press **O** to toggle a slide-overview grid; clicking a thumbnail jumps to it. **Esc** closes it.
- Deep-linking: the URL hash reflects the slide (`#/7`) so a refresh keeps your place.
- Fully responsive: readable on a phone; on screens < 700px, multi-column slide layouts stack
  to a single column and font sizes scale down. Never let text overflow or clip.
- Respect `prefers-reduced-motion: reduce` — replace all movement with simple fades.
- Slide content animates in on entry (staggered, ~60–90ms apart), and animations re-run when
  you return to a slide.

## Per-slide custom visuals — this is the important part

Do NOT render 20 slides of bullet points. Each slide gets a purpose-built, animated diagram
built from CSS/SVG. Specifically:

**ACT I**
1. **Title** — the journey Computer → OS → Network → Internet → Website as an animated line that
   draws itself left-to-right, nodes lighting up in sequence.
2. **Inside a Computer** — four cards (CPU/RAM/Storage/Software) with the restaurant-kitchen analogy;
   stagger them in.
3. **The Operating System** — OS as manager in the centre, hardware/files/programs orbiting or
   connected by animated lines.
4. **How a Program Runs** — 4-step pipeline (Open File → OS Creates Process → Instructions Run →
   Result Appears) that advances with a travelling highlight; include the JS example in a code block.
5. **Files, Folders & Terminal** — a file tree that types itself out, beside a faux terminal that
   types the `pwd / ls / cd` commands with a blinking cursor.
6. **Network Basics** — Device → Router → ISP → Internet, with a pulse travelling along the path.
7. **The Life of a Packet** — the centrepiece. "HELLO" visibly splits into labelled packets
   (HE·LL·O), they scatter along different routes, arrive out of order, then reassemble in order.
   This should be the most memorable animation in the deck.
8. **TCP vs UDP** — side-by-side columns. TCP: packet 2 is lost, gets re-requested, arrives, photo
   completes. UDP: update B is lost, playback continues to C without stalling. Use `--brick` for loss.
9. **DNS, Clients & Servers** — typing `google.com` → DNS lookup → IP `142.250.80.46` → request →
   server responds. Show the address-book metaphor.
10. **Browser Builds the Page** — HTML skeleton → CSS paint → JS spark, layering into a tiny
    rendered card. Include the three mini code samples.

**ACT II**
11. **Title** — HTML/CSS/JS as three pillars assembling into a profile card.
12. **Three Languages** — house analogy: structure → decoration → electricity, built up in layers.
13. **First HTML Page** — code block with the boilerplate; annotate DOCTYPE/head/body with callouts
    that highlight the matching code line on hover or in sequence.
14. **Profile Structure** — the semantic HTML for the card beside a live-rendered wireframe of that
    same markup, with nesting depth made visible.
15. **Style with CSS** — show selector → property → value anatomy; a live preview card that visibly
    gains border-radius, shadow, and colour as the rules apply one by one.
16. **The Box Model** — interactive nested box: content → padding → border → margin, each layer
    labelled with its analogy (product / bubble wrap / box / space between boxes). Let hovering a
    layer highlight it.
17. **Layout & Responsive** — Flexbox row that reflows into a column as an animated viewport frame
    narrows past the 600px breakpoint. Show the media query.
18. **JavaScript & the DOM** — the DOM as a tree that builds from HTML, with `querySelector`
    highlighting a node and `textContent` visibly changing it.
19. **Events** — click → listener runs → page updates, as a three-beat loop. Include three genuinely
    working demo buttons (Follow toggle, Like counter, Dark-mode switch) the teacher can click live.
20. **Complete Card + Recap** — the finished profile card, the three challenges, and the three
    knowledge-check questions as cards that flip or expand to reveal answers.

Slide 19's demo buttons and slide 16's box model must be **genuinely interactive**, not simulated —
the teacher will click them in front of the class.

## Quality bar
- No placeholder text, no "TODO", no lorem ipsum, no commented-out stubs.
- No console errors or React warnings.
- Every code sample must be syntactically valid and correctly highlighted (write a tiny
  token-based highlighter; do not pull in a syntax-highlighting dependency).
- Typography: generous line-height, max ~68ch measure for prose, real hierarchy.

## Deliverable
1. Project at `/root/projects/webdev-deck`.
2. `npm install && npm run build` completes with no errors.
3. Production build output copied to **`/var/www/webdev`**.
4. Report the final bundle size and slide count when done.

Do NOT touch nginx, ufw, docker, x-ui, s-ui, marzban, or anything outside
`/root/projects/webdev-deck` and `/var/www/webdev`. The nginx vhost is already handled.
