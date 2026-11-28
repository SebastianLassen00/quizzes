# Quizzes

Small, fun quiz games for Sebastian's own use. Nothing here is part of Standard Botanical, and none
of its rules (issues, worktrees, i18n, tests, emulator) apply. Keep it simple.

## Shape
- One folder per quiz with its own `index.html`, e.g. `capitals/index.html`. Add a link to it on the
  root `index.html`.
- Plain HTML, CSS and JavaScript. No build step, no npm, no frameworks. A quiz is usually one file.
- Every page carries `<meta name="robots" content="noindex">`.
- Should work on a phone. Any language is fine.
- `example/` is the starting point: copy it for a new quiz.

## Publishing
GitHub Pages serves the `main` branch of SebastianLassen00/quizzes at
https://sebastianlassen00.github.io/quizzes/ . Pushing to `main` publishes, about a minute later.
Committing and pushing straight to `main` is fine. `.nojekyll` keeps Pages from running Jekyll.

The repo is public, so nothing secret or personal goes in it.

Never link to these pages from standardbotanical.com, and never add a custom domain here without
asking: it would need a DNS record at Porkbun.
