# Nzixo — token-saving flow for ILMUcode

Goal: rebuild or extend Nzixo in ILMUcode while spending as few credits as possible.
Each stage is one short prompt, one small output, then a **fresh session** (context carries cost on every turn).

## Rules that save the most
1. **Spec once, reuse forever.** Paste only the 12-line SPEC below at the start of each session; never re-explain the project.
2. **Tiny stack.** Static `index.html` + `data.js`. No framework, no build step, no images, no npm install.
3. **Data apart from code.** Content changes touch `data.js` only; the model never re-reads or rewrites the UI.
4. **Ask for diffs.** Say "edit in place, show only changed lines". Never "rewrite the file".
5. **One stage = one session.** Start a new session per stage; the repo is the memory.
6. **Name the files to touch.** "Only edit `data.js`" stops the agent scanning the whole project.
7. **Fix by observation, not by guessing.** Paste the exact error line, not the whole console.

## SPEC (paste at the top of every session)
```
Project: Nzixo — extracurricular learning guide for Malaysia (Hackathon under ILMU YTL).
Audience: children 6-12, teens 13-17, parents, institutions. Parent is the demo user.
Stack: static HTML/CSS/vanilla JS, GitHub Pages. Files: index.html, data.js, README.md.
Languages: EN + BM (UI strings live in data.js -> i18n). Keep zh/ta only as programme language tags.
Data: FICTIONAL only. Currency RM. Free/sponsored shown first.
Design rules: no chatbot for children; parent controls everything; WCAG AA; mobile first.
Output rules: edit in place, show changed lines only, no explanations, no new dependencies.
```

## Stages
| # | Session goal | Prompt (after SPEC) | Touches |
|---|---|---|---|
| 1 | Seed data | "Add 8 fictional offers for Penang, Johor, Sabah, Sarawak to `data.js`, same schema." | `data.js` |
| 2 | Parent journey | "Add a 'child profile' step: parent adds a child (name, age) before browsing." | `index.html` |
| 3 | Real-customer fit | "Add a 'for institutions' form stub: org name, programme, age range, fee, support places (mailto: only)." | `index.html` |
| 4 | BM polish | "Review BM strings in `data.js` i18n for natural Malaysian usage. Replace only wrong strings." | `data.js` |
| 5 | A11y check | "List WCAG AA failures in `index.html` as `line: issue`. Fix them." | `index.html` |
| 6 | Ship | `git add -A && git commit -m "…" && git push` (no model needed) | — |

## Rough budget (estimate, not measured)
Static-file approach keeps each stage to a small read (2 files) and a small write (a diff). Expect a stage to cost a small fraction of one month's RM100 student credit; track real usage in ILMUcode after stage 1 and adjust.

## Publish
GitHub → Settings → Pages → deploy from `main` / root. `.nojekyll` is already included.
