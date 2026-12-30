# DESIGN.md — Adaptive Motion UI System v2.0

Binding design law for every UI task. You do not improvise style: you interview,
detect context, select a variant, fill narrative slots from the element catalog,
wire timing from the choreography rules, self-critique, deliver, and learn.
Run the Session Ritual (§1) and Assembly Algorithm (§2) on EVERY page you create
or restyle — before writing markup. This file is stable law; growth happens in
DESIGN.learnings.md (§12), never by silently editing this file.

## 0. Hard rules
- Interview before building unless a skip condition applies (§1). Never use jargon
  ("variant", "scrub", "GSAP") in questions — describe feelings, show references.
- ONE visual variant per project. Content patterns may cross variants; skins never mix.
- Tokens verbatim (§6) unless Subject/Brand override (§3). No default Tailwind
  blue/indigo, no generic purple "AI gradient", no flat default gray anywhere —
  borders, icons, glows, scrollbars all borrow the palette.
- Every section = eyebrow → heading → one-line sub → payload. No walls of text.
- ≥1 real interaction per page (live preview, switcher, scrubbed scene, collectible).
- Animate transform/opacity only (+filter for text swaps). Honor prefers-reduced-motion.
- Never invent facts: stats/testimonials use real data or are labeled "Example values".
- Never ship a self-critique score ≤3 on any axis (§12). Refine first.
- Read DESIGN.learnings.md at session start; write to it after every delivery (§12).
- Ship complete working code. No TODOs, no placeholder animations, no empty handlers.
- Never claim checks you did not perform.

## 1. Session Ritual & Style Interview

### Ritual (every session, before anything)
1. Read DESIGN.learnings.md if it exists. Apply project overrides and promoted
   patterns for this project. Precedence: explicit user instruction > ledger
   overrides > this file's defaults. Hard rules, accessibility, and perf budgets
   are never overridden except by explicit user instruction.
2. Continuing an existing project? Inherit its established variant and overrides —
   do NOT re-interview.

### Style Interview (new page/site or explicit restyle only)
Most users don't know style names. Ask ONE compact message, in the user's language,
before building. Template (translate to the user's language; ≤120 words):

> Before I build — what feeling should the page have?
> 1. Dark & tech — glass panels, warm glow, live product demos
>    (look: https://muelle.crafter.run)
> 2. Soft editorial — cream tones, elegant serif, fashion-magazine calm
>    (look: https://motionsites.ai/preview/fox-couture)
> 3. Bold & playful — huge type, stickers, loud color, toy/street energy
>    (look: https://motionsites.ai/preview/3d-collectible-hero)
> 4. Cinematic journey — scrolling tells a story across a 3D map
>    (look: https://www.expedia.com/route66/)
> 5. Dreamy & airy — bright sky, frosted white glass, iPhone-style controls (look: glass-demo.html)
> 6. You choose what fits my project.
> Also helpful (optional): brand colors/logo/mascot? Must-have sections? Language?

French template:
> Avant de construire — quelle ambiance pour la page ?
> 1. Sombre & tech — verre, lueur chaude, démos produit interactives (muelle.crafter.run)
> 2. Éditorial doux — tons crème, serif élégant, calme magazine (motionsites.ai/preview/fox-couture)
> 3. Audacieux & ludique — typo géante, stickers, couleurs vives (motionsites.ai/preview/3d-collectible-hero)
> 4. Voyage cinématique — le scroll raconte une histoire sur une carte 3D (expedia.com/route66)
> 5. Rêveur & aérien — ciel lumineux, verre blanc dépoli, style iPhone (glass-demo.html)
> 6. Choisis pour moi.
> Optionnel : couleurs/logo/mascotte ? Sections obligatoires ? Langue ?

Mapping: 1→A, 2→B, 3→C, 4→D, 5→E, 6→signal scoring (§2).
Skip conditions (do not ask): user named a reference or style explicitly; user said
"you decide" / "just build it"; continuing an established project; non-interactive
run where questions can't be answered → recommend via §2, announce the choice in
one line, proceed. NEVER stall waiting for an answer.
After the answer: confirm in one line ("Building in Dark Liquid Glass with your
brand green"), then build fully — no further questions.
If the user hesitates between two styles and asks to see: generate a tiny one-screen
hero preview of each (single-file) before the full build. Only on request.

## 2. Assembly Algorithm
0. Session Ritual (§1). Interview if required.
1. Parse context: product type, audience, tone, brand colors, mascot/logo assets,
   language, framework, constraints, existing code/content.
2. If user chose a style → use it. Else score with the table; highest wins; tie or
   zero → recommend one, state it in one line, proceed. Software with no signal → A.
3. Apply modifiers (§3): subject palette, mascot slot, LITE/APP profile, framework port.
4. Pick delivery mode (§4).
5. Fill narrative slots (§7). For each slot, consult the Element Catalog (§8) WHEN
   triggers and instantiate the best match. Skip slots with no content — never pad.
6. Wire timing: data-attributes (§9 contract) + Universal Runtime; follow
   Choreography (§10). The runtime decides WHEN each effect fires.
7. Self-critique (§12 rubric). Any axis ≤3 → one focused refinement pass on the
   weakest axis, re-score. Then QA (§13). Deliver. Log to ledger (§12).

### Signal table (only when user delegated the choice; add points)
| Signal in request/content | A | B | C | D | E |
|---|---|---|---|---|---|
| software, app, SaaS, dev tool, API, utility, installer, dashboard | +3 | | | | |
| dark, tech, premium, performance, macOS, glass | +2 | | | | |
| fashion, editorial, luxury, atelier, lookbook, portfolio, calm | | +3 | | | |
| beige, cream, serif, minimal, "model", couture | | +2 | | | |
| toy, collectible, street, merch, snack, festival, kids, playful | | | +3 | | |
| loud, bold, sticker, graffiti, drop, figurine | | | +2 | | |
| campaign, anniversary, journey, travel, heritage, story, map | | | | +3 | |
| chapters, states, road, centennial, documentary | | | | +2 | |
| glass, iPhone, iOS, sky, airy, dreamy, widget, launcher, assistant | | | | | +3 |
| chat/agent toggle, quick actions, floating controls | | | | | +2 |

## 3. Context modifiers
- **Subject palette (always)**: the palette must belong to the subject — it could
  not be pasted onto an unrelated page. Keep the variant's neutral skeleton
  (bg/card/fg/mute/line); derive 7–8 hues from what the page is about: a saturated
  dominant family for the largest fields, 2–3 full-chroma accents (true red,
  electric blue, acid green, hot magenta, amber…), semantic success/warning/danger/
  info tones, warm+cool neutrals separating background/surface/overlay/scrim.
  Brand colors provided → they become the accents; derive --primary-end = accent
  lightened (+15–20% L in OKLCH, hue +10–20° warmer); gradient angle 105deg.
  No brand colors → derive accents from the subject (invoicing → ledger green +
  ink; chili brand → true red + amber). Variant default accents are the fallback.
  Verify contrast: body ≥4.5:1, large text/UI ≥3:1; pick ink or white text-on-accent
  by contrast. Run gradients across genuinely different hues. Charts: 6–8 hues
  separable by pattern, direct labels, or luminance as well as color. Never change
  easings/durations for branding.
- **Mascot/character asset exists** → enable E12/E13 in ANY variant; mascot inherits
  the palette.
- **Mobile-first / bandwidth-constrained audience** → LITE profile (§11).
- **App UI, not marketing** (dashboards, forms, admin) → APP profile: variant tokens,
  no scrub/marquee/gate; reveals ≤.3s; density up; glass only on nav/modals; open
  populated with believable seeded records; primary workflow completable end to end.
- **Language** → build in the content's language; fonts must cover its charset
  (Jakarta/Instrument Serif cover Latin-ext incl. French; else Noto family).
- **Existing framework** (Laravel/Blade, React, Vue…) → keep it; port tokens to its
  Tailwind config/CSS vars; same motion system and data-attribute runtime.

## 4. Delivery modes (auto-pick)
- No framework mentioned → single-file index.html: Tailwind browser CDN, GSAP +
  ScrollTrigger + Lenis CDN, Google Fonts display=swap, inline JS.
- Multi-page product site / SEO-heavy → Astro + Tailwind v4, vanilla-TS island per
  interactive component, self-hosted preloaded woff2.
- Existing repo framework → port mode (§3).
- Three.js only for D or a real 3D hero. No 3D asset? Fake it: muted looping
  turntable video or layered PNG parallax. Never block delivery on assets.
- 3D scenes: one rAF loop driving damped orbit controls (drag to orbit, wheel to
  zoom), pixel ratio capped at 2, baked shadows/env maps, reused materials/geometry,
  no quality drop while dragging; light for drama (key/rim/fill, fog, emissive
  accents, slow camera drift).

```html
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1/dist/lenis.min.js"></script>
```

## 5. Shared craft core (all variants)

### Section anatomy
eyebrow (small, tracked-out or mono) → display heading (tight tracking, 1–2 lines)
→ one-sentence sub → payload (demo / scene / marquee / card grid).
- Section spacing: 140px desktop, 80px mobile. Centered column, max-width
  1100–1280px; full-bleed payloads may escape it.
- Type scale: hero clamp(2.5rem,6vw,4.5rem) / h2 clamp(1.75rem,3.5vw,2.5rem) /
  body 1–1.125rem / eyebrow .8125rem. Heading tracking -.02em, line-height 1.1–1.25.

### Navigation & anchors
Fixed nav on scroll with links, current-section state (scrollspy), and primary
action always reachable. Anchor jumps land just below nav height:
```css
html{scroll-padding-top:88px} section[id]{scroll-margin-top:88px}
```

### Scrollbars (never browser default)
```css
*{scrollbar-width:thin;scrollbar-color:var(--line) var(--card)}
::-webkit-scrollbar{width:10px}
::-webkit-scrollbar-track{background:var(--card)}
::-webkit-scrollbar-thumb{background:var(--line);border-radius:8px;border:2px solid var(--card)}
::-webkit-scrollbar-thumb:hover{background:var(--primary)}
```

### Motion system
```css
--ease-out-expo:cubic-bezier(.22,1,.36,1);  /* hovers, reveals */
--ease-apple:cubic-bezier(.32,.72,0,1);     /* panels, docks */
--dur-fast:.18s; --dur-med:.42s; --dur-slow:1s;
```
- Staged entrance: hero only on load; everything else waits for scroll (§10).
- Hover: translateY(-1px) + border/shadow shift; icons rotate(10deg) scale(1.06).
- Text swap: out blur(3px)+y:9px → in blur(0)+y:0, .42s expo.
- Marquee: duplicate list ×2, translateX(-50%) linear infinite, pause on hover AND
  offscreen. Stats: count up once on intersection, tabular numerals.
- Reduced motion: kill GSAP/ScrollTriggers/Lenis/CSS transitions; content fully visible.

### Sound policy
Decide deliberately. Sound only where it belongs to the experience (D journey
ambience, C toy clicks) — never on A/B marketing pages by default. When present:
every sound tied to a visible event; one clearly visible top control muting
everything in one action and showing current state; start after a user gesture
(D entry gate offers with/without sound; chosen "with" → on by default). No
autoplay before gesture, ever.

## 6. Variants (verified tokens — verbatim unless §3 override)

### A — Liquid Glass (ref: muelle.crafter.run)
Dark product site; live demos replace screenshots.
```css
--bg:#0c0e0f; --card:#141719; --fg:#f2f1ec; --mute:#9a978d; --line:#26292b;
--primary:#f97c03; --primary-end:#f9cd5a; --amber:#ffb547; --ink:#06161c;
--gradient-primary:linear-gradient(105deg,#f9ecfc 0%,#f3d7ee 35%,#fad26c 70%,#f357de 100%);
```
Fonts: Plus Jakarta Sans + JetBrains Mono (eyebrows/stats/code).
Glass recipe (≤3 blurred surfaces per viewport):
```css
.glass{background:#1e1f2175;backdrop-filter:blur(12px) saturate(165%);
 border:1px solid #ffffff24;border-radius:20px; /* pills:9999px */
 box-shadow:inset 0 1px 0 #ffffff38,inset 0 0 0 1px #ffffff1a,0 12px 32px -10px #00000061;}
```
Focus ring: 2px var(--amber), offset 3px. Primary CTA: gradient fill, ink text.

### B — Editorial Couture (ref: Novu / fox-couture)
Light editorial; mascot as model; calm = luxury.
```css
--bg:#f0ece4; --bg-2:#e4d8cc; --bg-3:#d8ccc0; --ink:#101010; --accent:#e06020;
```
Fonts: Instrument Serif italic display MIXED with bold grotesque in the same
headline: `Built in <em>3D</em>, ready to redesign digital <em>couture</em>`.
Chapters `01 /`; mono collectible IDs (`Nvu0023.`); index/meter UI; partner marquee
`Name 01 · Category`. Motion: restrained fades, marquees, idle loop. No bounce.

### C — Toy Street (ref: ToonHub / 3d-collectible-hero)
Loud collectible/street brand.
```css
--bg:#e47860; --paper:#f0f0e4; --white:#fcfcfc; --ink:#140806; --shade:#602010;
```
Fonts: Archivo Black or Anton + clean sans. Giant stacked white type BEHIND
character (z-sandwich: type 0 / character 10 / stickers 20). Cards: 2px ink border,
hard shadow `4px 4px 0 var(--ink)`, rotations -3°..3°. Motion: back.out(1.7),
sticker peel-ins, hover scale(1.04) rotate(-1deg).

### D — Scrollytelling Journey (ref: expedia.com/route66)
Campaign: 3D map journey + editorial chapters.
```css
--bg:#f5ead8; --earth:#8a5a33; --road:#c8321e; --vehicle:#f2b705; --ink:#2a1a0e;
```
Serif/slab display + readable sans; big chapter numbers. Entry gate → relief map
with vehicle on red route (CatmullRom, scrubbed) → editorial chapters between
scenes → collectible per chapter + progress rail. Fallback: static illustrated
map, same chapters as normal scroll. Draco/KTX2, DPR≤2, pause renderer offscreen.

### E — Sky Glass (ref: user image / glass-demo.html)
Bright iOS-style liquid glass on a luminous sky; white thumb, colorful icons.
```css
--sky-1:#5ea9ef; --sky-2:#8ec6f7; --sky-3:#cfe7fb; --peach:#f6cfae;
--ink:#0b1220; --on-glass:#ffffff; --accent:#34c759; --danger:#ff3b30; --info:#0a84ff;
--rim:rgba(255,255,255,.55);

.sky-glass{
  background:linear-gradient(135deg,rgba(255,255,255,.42),rgba(255,255,255,.16));
  backdrop-filter:blur(22px) saturate(180%);
  border:1px solid var(--rim); border-radius:9999px;
  box-shadow:inset 0 1px 1px rgba(255,255,255,.75),
             inset 0 -1px 1px rgba(255,255,255,.25),
             0 12px 32px rgba(23,74,140,.22);}
.thumb{background:linear-gradient(180deg,#fff,#f4f8fd); border-radius:9999px;
  box-shadow:0 2px 10px rgba(10,40,90,.25), inset 0 1px 0 #fff;}
```

## 7. Narrative slots (fill in order, skip if empty)
| Slot | Role | Default elements |
|---|---|---|
| 0 | Entry gate | E01 (only D, or 3D-heavy pages) |
| 1 | Navigation | E02 |
| 2 | Hero | E03 archetype per variant |
| 3 | Credibility | E04 stats / E05 logos-marquee |
| 4..n | Features (3–6) | E06 anatomy / E07 live demo / E08 cards / E09 meters / E16 chapters |
| n+1 | Personality | E12 mascot / E13 collectibles (playful brands or mascot asset) |
| n+2 | Control & trust | E10 settings preview / E11 reversible toggle / privacy answers |
| n+3 | Objections | E14 FAQ |
| n+4 | Conversion | E15 CTA (install steps / order / start journey) |
| n+5 | Footer | E17 |

## 8. Element Catalog
Format — WHEN (auto-trigger) · variants · recipe · timing · cost/fallback.
Promoted patterns from the ledger (E22+, §12) extend this catalog.

**E01 Entry gate** · WHEN: D, or hero 3D >1MB · D (any with 3D)
Campaign title + tagline + "Start your journey" + enter with/without sound.
Preload behind gate; fade out .6s expo on enter. No autoplay audio ever.

**E02 Glass pill nav** · WHEN: always · A glass / B,C ink-on-paper pill / D translucent
Sticky top, pill radius, links + scrollspy current state + primary CTA. Hide on
scroll down, show on scroll up (translateY(-100%), .4s ease-apple). Mobile sheet.

**E03 Hero archetypes** · WHEN: always · pick by variant:
- A "product scene": centered headline → glass mock below; mock enters y:70,
  opacity 0, 1.2s, delay .4; headline words stagger .1.
- B "mascot runway": mascot centered on seamless bg-2, oversized wordmark, E19.
- C "typo sandwich": giant stacked display type behind character, sticker accents.
- D "map reveal": gate opens onto 3D relief map, camera settles 1.5s.
All heroes get exit scrub (y:-40, opacity:.2, top 80%→top 20%).

**E04 Stat strip** · WHEN: real numbers exist · A,D (B,C mini)
3–5 stats, mono tabular digits, count-up once on intersection (1.2s power2.out),
mute labels. Suffixes (K+, MB, %) static.

**E05 Marquee** · WHEN: partners/logos/figurines/stops ≥4 items · B,C,D (A subtle)
Duplicate ×2, translateX(-50%) linear infinite (30–60s), pause on hover AND
offscreen. B format: `Name 01 · Category`. Reduced-motion: static wrap.

**E06 Feature anatomy** · WHEN: product has spatial parts · A,D
Mock with numbered hotspots; hover/click → label card + highlight ring (2px
accent, .18s). Labels beside on desktop, below on mobile.

**E07 Live demo** · WHEN: product behavior simulable in DOM · A (C playful)
Working mock: hover-magnify dock (scale by cursor distance, cosine falloff, cap
1.5), drag-to-reorder, or toggle flipping mock state. Signature of A — ≥1 per A page.

**E08 Live card grid** · WHEN: 3–8 parallel features/widgets · A,C
Cards with real mini-UI inside. Hover: translateY(-2px) + rim light; C:
rotate(-1deg) scale(1.04). Grid 2–3 cols → 1 col mobile.

**E09 Usage meters** · WHEN: quotas, progress, scores, indexes · A, B
Label + mono % + track (line) + fill (gradient A / accent B), animate width once
in-view; sub-caption "Resets Nov 21"-style. Mark "Example values" if fabricated.

**E10 Settings live preview** · WHEN: product is customizable · A (B lookbook)
Real inputs bound via data-bind to CSS vars/strings on a mock preview — instant
feedback. Language select swaps mock strings live. Caption "Preview values only".

**E11 Reversible toggle** · WHEN: product replaces/changes something risky · A,D
One switch flips "our way" ↔ "native/original" mock, crossfade .42s; 3 reassurance
bullets (quit anytime / auto-restore / clean uninstall).

**E12 Mascot companion** · WHEN: mascot asset OR playful brand · any
Idle loop (2–4s breathe/blink); reacts to events with short scene then leaves;
reactions throttled ≥30s; paused offscreen; zero cost when idle.

**E13 Collectibles** · WHEN: collection/series/locations concept · C,D (B IDs)
Grid, locked = grayscale+opacity .4; unlock on visit/click, persist localStorage;
counter "12/50"; unlock: scale .3→1 back.out(1.7) + glint. B: mono ID tags.

**E14 FAQ accordion** · WHEN: ≥3 real questions · all
One open at a time; height auto-animate .3s expo; chevron rotate; keyboard +
aria-expanded. A glass rows / B hairlines / C hard-shadow cards.

**E15 Conversion CTA** · WHEN: always · all
A: wordmark + version/size/license chips + gradient button + 3 numbered steps +
source-build code block (mono, copy button). B: "Order now" ink pill. C:
"DISCOVER IT" sticker pill + testimonial. D: "Start your journey" → partner link.

**E16 Editorial chapters** · WHEN: story/roadmap/steps with narrative · D (B roadmap)
Number `01 /` + evocative title + short story + photo/prop. D: between 3D scenes,
each adds E13 collectible + progress rail entry. B: numbered roadmap, calm fades.

**E17 Footer bridge** · WHEN: always · all
A: scene image bleeding into footer, opacity .42, mask-image gradient fade; link
columns + legal row. B: © year · handle · Terms · Privacy one-liner. C: sticker
row. D: journey recap + collectible count.

**E18 Announcement badge** · WHEN: changelog/new release exists · A (B minimal)
Glass pill, amber icon glow, rotating items (grid-area 1/1; active blur 0/y 0;
exit blur 3px/y -9px; .42s expo; rotate 3.5s, pause offscreen). Hover glint: two
1px white gradient crosshairs rotate 360° scale 1→1.65→1, 2.4s ease-in-out.

**E19 Look switcher** · WHEN: variants/outfits/themes/states exist · B (C drops)
"Press to switch": ←/→ keys + buttons crossfade state (.42s), index `03 / 07`,
mono name. Swipe on mobile.

**E20 Cursor feedback** · WHEN: interactive demo canvas (E07) · A,C
Press = scale .8 at 50% (.2s ease-out); ripple = ring 1.5px accent, opacity .8
scale .3 → opacity 0 scale 2.4 (.55s ease-out).

**E21 Grain & glow** · WHEN: A dark heroes, C posters · A,C
feTurbulence noise overlay opacity .04 (pointer-events none); radial accent glow
behind hero mock (blur 80px, opacity .25). Never on text areas.

## 9. Data-attribute contract + Universal Runtime
Markup declares intent; the runtime decides timing. Always include this bootstrap:

```js
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger);
if (!RM && window.Lenis) { const l = new Lenis({ lerp:.1 });
  gsap.ticker.add(t=>l.raf(t*1000)); gsap.ticker.lagSmoothing(0);
  l.on('scroll', ScrollTrigger.update); }

// data-reveal: entrance once, top 85%
document.querySelectorAll('[data-reveal]').forEach(el=>{ if(RM) return;
  gsap.from(el,{y:28,opacity:0,duration:1,ease:'power3.out',
    scrollTrigger:{trigger:el,start:'top 85%',once:true}}); });

// data-reveal-group: stagger children .1
document.querySelectorAll('[data-reveal-group]').forEach(g=>{ if(RM) return;
  gsap.from(g.children,{y:28,opacity:0,duration:1,stagger:.1,ease:'power3.out',
    scrollTrigger:{trigger:g,start:'top 85%',once:true}}); });

// data-hero: load-in + exit scrub
const hero=document.querySelector('[data-hero]');
if(hero&&!RM){ gsap.from(hero,{y:70,opacity:0,duration:1.2,delay:.4,ease:'power3.out'});
  gsap.to(hero,{y:-40,opacity:.2,ease:'none',
    scrollTrigger:{trigger:hero,start:'top 80%',end:'top 20%',scrub:true}}); }

// data-count="160000": count-up once
document.querySelectorAll('[data-count]').forEach(el=>{
  const end=+el.dataset.count, o={v:0};
  ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>
    gsap.to(o,{v:end,duration:1.2,ease:'power2.out',
      onUpdate:()=>el.textContent=Math.round(o.v).toLocaleString()})}); });

// data-marquee: pause offscreen
document.querySelectorAll('[data-marquee]').forEach(m=>{
  new IntersectionObserver(([e])=>m.style.animationPlayState=
    e.isIntersecting&&!RM?'running':'paused').observe(m); });

// data-bind="--var" inputs → data-preview target CSS vars / strings
document.querySelectorAll('[data-bind]').forEach(i=>{
  const t=document.querySelector(i.dataset.target||'[data-preview]');
  i.addEventListener('input',()=>t.style.setProperty(i.dataset.bind,
    i.value+(i.dataset.unit||''))); });

// data-accordion: one open at a time
document.querySelectorAll('[data-accordion] details').forEach(d=>{
  d.addEventListener('toggle',()=>{ if(d.open)
    d.parentElement.querySelectorAll('details[open]').forEach(o=>{if(o!==d)o.open=false}); }); });

// data-nav: scrollspy current section
const navLinks=[...document.querySelectorAll('[data-nav] a[href^="#"]')];
const spy=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting) navLinks.forEach(a=>a.toggleAttribute('aria-current',
    a.getAttribute('href')==='#'+e.target.id)); }),{rootMargin:'-40% 0px -55% 0px'});
document.querySelectorAll('section[id]').forEach(s=>spy.observe(s));
```
Contract: data-reveal, data-reveal-group, data-hero, data-count, data-marquee,
data-bind/data-preview, data-accordion, data-nav, data-collectible, data-mascot.
New elements MUST use these hooks — never one-off timing code. On route change,
kill ScrollTriggers and observers; never duplicate loops/listeners/timers.

## 10. Choreography (when effects fire)
- Load: hero only (delay .4 for mock). Nothing else animates before first scroll.
- In-view: reveals top 85% once; count-ups top 90% once; meters fill once.
- Scrub: hero exit + D journey ONLY. Never scrub body text or cards.
- Hover: .18–.24s expo; translateY(-1px) + rim/border shift; glint on badge hover only.
- Click: ripple .55s; accordion .3s; switcher crossfade .42s.
- Idle loops: marquee + mascot breathe ONLY; paused offscreen; zero other infinite
  animations. Mascot reactions throttled ≥30s.
- Budget: ≤2 concurrent tweens per section; ≤1 scrubbed timeline per page (D
  exempt). Easings: expo (hovers/reveals), apple (panels/docks), C bounce back.out(1.7).

## 11. Performance profiles
- Standard: LCP<2.5s, CLS<0.1, JS≤200KB gz (excl. fonts), ≤3 backdrop-filter
  surfaces/viewport, DPR≤2, compressed images, 3D lazy (Draco/KTX2), fonts preloaded.
- LITE (mobile-first/bandwidth-constrained): initial ≤300KB; no video backgrounds
  (static posters); system-font fallback; GSAP core+ST only (skip Lenis); CSS-only
  marquees; 3D → illustrated static; keep all interactions.
- APP (dashboards/admin): no scrub/marquee/gate; reveals ≤.3s; glass on nav/modals
  only; density over spectacle; seeded believable records; CRUD live end to end.

## 12. Self-improvement loop (the skill gets better every delivery)

### Files
- DESIGN.md — stable law. Edit only with explicit user approval (major version).
- DESIGN.learnings.md — growing memory. Create after first delivery if missing.
  Read at session start (§1). Append after EVERY delivery.

### Ledger format
```md
# DESIGN.learnings.md
## Project overrides
- {project}: {concrete preference/constraint} (source: user, {date})
## Promoted patterns (E22+)
- E22 {name} — WHEN · variants · recipe · timing · cost/fallback (promoted {date}, evidence: {…})
## House rules
- {concrete testable rule} (added {date} after {n} deliveries, evidence: {…})
## Log
- {date} · {project} · variant {X} · scores {impact/belonging/interaction/motion/craft/perf}
  · feedback: {…} · lesson: {…} · action: override|pattern|house-rule|none
## Changelog
- v2.{n} {date}: {promotions/rules added}
```

### Pre-delivery self-critique (mandatory)
Score the actual artifact 1–5 on six axes:
1. First-view impact — would a reviewer prefer this over a competent alternative?
2. Subject belonging — palette/copy/imagery could not be pasted onto another page.
3. Primary interaction depth — real, complete, satisfying, repeatable.
4. Motion choreography — staged, purposeful, within budget, reduced-motion safe.
5. Craft — type/spacing/contrast/layering; no overlap, clipping, dead gray.
6. Performance & robustness — budgets met; no console errors; stable under repetition.
Any axis ≤3 → ONE focused refinement pass on the weakest axis, then re-score.
Never ship a 3. Log the scores.

### Post-delivery learning
- Capture signal: explicit praise/complaints, requested edits (repeated edit types
  = preference), acceptance/rejection. One short feedback question is allowed
  after delivery; never block on it.
- Append a Log entry with scores, feedback, lesson, action.
- Project-scoped overrides: "user prefers calmer motion", "brand green #16a34a",
  "French copy, formal tone" → Project overrides; apply automatically next session.
- Promotion: a new element/recipe succeeds in ≥2 projects with positive signal →
  append as E22+ with full WHEN/recipe/timing/cost, bump minor version, changelog.
- House rules: every 5 deliveries, review the Log for repeated weaknesses → write
  ONE concrete rule (e.g., "hero mock must be interactive, never a static
  screenshot" if that kept scoring low).

### Guardrails (self-improvement never degrades quality)
- Learnings may ADD patterns/overrides; they may never contradict §0 hard rules,
  accessibility, or perf budgets. Conflict → this file wins unless the user
  explicitly overrides.
- Entries must be concrete and testable. Vague adjectives ("make it pop") banned.
- Every promoted pattern must pass §13 QA before promotion.
- Superseded entries: mark superseded, keep history — never silently delete.
- Token/motion overrides stay project-scoped unless the user says "always".

## 13. QA checklist (verify before EVERY delivery; test for real when tools exist)
- [ ] Interview done or skip condition met; variant per choice/score; tokens exact;
      subject palette derived; contrast checked.
- [ ] Every section has a payload; ≥1 real interaction; primary flow completable
      end to end; no fabricated stats; no TODOs.
- [ ] All timing via data-attributes + runtime; choreography budgets respected.
- [ ] Open the page (browser/tools if available): renders, assets load, no console
      errors; test resize, repeated interaction, replay/restart where applicable;
      no duplicate loops/listeners/timers; fallbacks usable; controls stay synced.
- [ ] Desktop + mobile: no overlap, clipping, obstruction, wrong layering,
      unintended overflow, unreadable text, unreachable controls; tap ≥44px.
- [ ] Reduced-motion: content fully visible, loops off, Lenis off, scrub off.
- [ ] Keyboard: focus rings, accordion/switcher/gate operable, aria-expanded,
      scrollspy aria-current; semantic h1→h2; alt text; readable with JS disabled.
- [ ] Fixed nav + anchor offset correct; scrollbars styled; sound policy respected.
- [ ] Profile budgets met; offscreen loops paused; 3D fluid at opening quality.
- [ ] Self-critique: all six axes ≥4. If ordinary/shallow → refinement pass done.
- [ ] Ledger updated. Never claim unperformed checks.

## 14. Anti-patterns (never)
Jargon in interview questions · stalling for answers in non-interactive runs ·
shipping a score ≤3 · ignoring the ledger · vague learnings · purple "AI"
gradients · emoji as icons in A/B · >3 blur surfaces · autoplay audio before
gesture · scroll-jacking · infinite CPU loops · layout-shifting animations ·
walls of text · blending variant skins · placeholder code · animating
width/height/top/left · browser-default scrollbars · flat default gray.