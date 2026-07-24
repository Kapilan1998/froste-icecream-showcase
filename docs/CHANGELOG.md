# Changelog / Agent Work Log

This file is a running log of work done on this project across different agent sessions.
Whenever you (an agent) finish a unit of work, add a new entry at the **top** of the list below,
using this template:

```
## YYYY-MM-DD — short title
**Agent/session:** (tool name, e.g. Claude Code)
**Changed:**
- bullet list of what was changed
**Why:**
- short reason / who asked
**Follow-ups for next agent:**
- anything left undone, known issues, or suggestions
```

---

## 2026-07-24 — Repo hygiene + agent documentation
**Agent/session:** Claude Code
**Changed:**
- Added `.gitignore` at the git root (`froste-icecream-showcase/.gitignore`) covering
  `node_modules/`, build output, env files, logs, and editor/OS junk. Verified nothing was
  previously committed, so no untracking was needed.
- Added `docs/AGENTS.md` describing project purpose, folder structure, tech stack, and key
  architectural patterns (flavor theming via CSS custom properties, Lenis smooth-scroll
  singleton, toast system, section anchor IDs).
- Added this `docs/CHANGELOG.md` for cross-session continuity.
**Why:**
- User wants to continue this project across multiple future agent sessions and needed a
  reliable onboarding doc plus a place to track what's been done.
**Follow-ups for next agent:**
- No initial git commit has been made yet — repo currently has only untracked files.
- No test suite or CI exists yet.
- `src/assets/` only contains a placeholder README — no real images/fonts checked in yet.
