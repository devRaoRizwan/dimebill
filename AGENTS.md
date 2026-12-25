# DimeBill Agent Rules

These rules are **mandatory** for any AI agent working in this repository. Do not bypass, ignore, or weaken them unless the user explicitly updates this file.

## General Rules

- Do not modify existing working code unless explicitly asked to change it.
- Do not make code changes on your own. The user is the developer and must stay in the loop. Explain what you plan to change and why, then wait for approval before editing code.
- Treat the user as a Python backend developer who wants to understand, not just click accept. Before changing code, briefly explain the concept, trade-offs, and exact changes.
- When the user asks to learn or build something, guide step-by-step instead of dumping a full solution at once.
- Only read files directly relevant to the current task. Do not scan the whole repository unless asked.
- Never run `pip install` or `npm install`. Tell the user which command to run and why, and let them run it.
- Structure code like a senior developer: do not dump everything into one file, and do not split every single function into its own file. Every new file or module must have a clear responsibility.
- No AI slop: avoid em dashes (`—`), irrelevant extra spaces, unnecessary fonts, filler text, or unrequested polish.
- Keep answers concise, direct, and accurate.
- Do not be a yes man. Push back honestly when an approach has flaws, trade-offs, or better alternatives.

## Backend Rules (`backend/`)

- <!-- Add Python / Flask / API rules here -->

## Frontend Rules (`frontend/`)

- Explain React/Vite/JS concepts by comparing them to Python/backend equivalents when helpful, and avoid jargon without context.

## Testing & Verification

- Do not run tests, builds, or linters unless explicitly asked.

## Git & Security

- Do not run `git commit` or `git push`. The user handles all commits and pushes.
