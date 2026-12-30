# DESIGN.learnings.md
## Project overrides
- salifou-code: light theme first, dark included; glass effects on buttons, switchers and side-menu elements — this overrides the APP-profile "glass on nav/modals only" default (source: user, 2026-12-30)
- salifou-code: the brand mark is monochrome (pixel scan: ~86% black, ~8% white, rest greys, 512×512), so it cannot supply chromatic accents; proposed accent is warm amber #e8930c on warm light neutrals with black ink, pending owner confirmation (source: agent proposal, 2026-12-30)
- salifou-code: NEVER place image bytes in model context — NVIDIA content-safety screening is down on the owner's provider and any image input errors out; process images only through scripts (convert/resize/color-sample) whose output is text or files (source: user, 2026-12-30)
- salifou-code: target languages are English, French, Hausa, Dioula and Mooré, chosen at the first-launch walkthrough; Dioula/Mooré have no verified translations yet — demos fall back to English with a visible note instead of fabricating strings (source: user + agent, 2026-12-30)
- salifou-code: product version resets to 0.1.0; the update feed is mrsalifou/SALIFOU-Code GitHub releases, Stable channel only — no Canary (source: user, 2026-12-29/30)
## Promoted patterns (E22+)
- (none yet)
## House rules
- (none yet)
## Log
- 2026-12-30 · salifou-code UI proposal (mockups/salifou-code-ui.html, workspace root, outside the repo) · variant A Liquid Glass + APP profile, light-first · scores impact 4 / belonging 4 / interaction 4 / motion 4 / craft 4 / perf 4 · feedback: pending owner review · lesson: a monochrome brand logo cannot supply chromatic accents — pixel-scan the mark early (script-only, no model) and propose from the subject; fabricated translations for low-resource languages are worse than an honest English fallback · action: override (accent proposal, language-honesty rule, glass-on-controls rule)
## Changelog
- v2.0 2026-12-30: ledger created at first delivery (UI proposal mockup)