# AGENTS.md

## Project

Small Stock is a React/Vite prototype for a small organization inventory system.

Main local workspace on this home computer:

```text
D:\new-stock
```

GitHub repo:

```text
https://github.com/cithizen0/new-stock
```

## Start Every Session

When starting work in this repo:

1. Read `PROJECT_NOTES.md`.
2. Read `README.md`.
3. Run `git status --short --branch`.
4. If needed, run `git pull` before editing.

## Before Editing

- Keep changes scoped to the user's current request.
- Prefer the existing React/Vite structure.
- Do not put large mock data back into `src/main.jsx`.
- Keep `src/main.jsx` as the app wiring file only.

Current frontend structure:

```text
src/
  components/
  data/
  pages/
  utils/
  main.jsx
  styles.css
```

## Development Commands

Install dependencies:

```powershell
npm install
```

Run dev server:

```powershell
npm run dev
```

Build check:

```powershell
npm run build
```

## Notes Workflow

After meaningful work, update `PROJECT_NOTES.md` with:

- Current status
- Next tasks
- Decisions made
- Change log entry with the date
- Important commit hash, if a checkpoint was created

This project uses `PROJECT_NOTES.md` as the handoff memory between sessions and machines.

## Git Workflow

After a useful checkpoint:

```powershell
git status
git add .
git commit -m "Short description of the change"
git push
```

If the user says "บันทึกลงคอม", create a local Git commit but do not push unless they also ask to push.

If the user says "push ขึ้น GitHub", push the latest local commit to `origin main`.

## Versioning and Backup

- When making a commit, assign a clear version name or version tag so rollback points are easy to identify.
- When a commit or checkpoint is created, always state the version name in the handoff and final reply.
- Keep a backup copy for every version created in this repo.
- Store each backup in a versioned backup folder and avoid overwriting previous backups.
- Include the timestamp and commit hash in version notes or backup names when possible.
- When rolling back, restore from the matching backup first instead of editing a live version directly.

If the user asks whether everything is saved, check:

```powershell
git status --short --branch
```

Clean and synced means it should show:

```text
## main...origin/main
```

## Safety

- Do not use destructive Git commands unless the user explicitly asks.
- Do not reset or discard user changes.
- Do not commit unrelated files unless they are part of the current requested checkpoint.

## Current Product Direction

Recommended order:

1. Finish Product Database page.
2. Add product create/edit/disable flow.
3. Build Stock Receive page.
4. Build Stock Issue page.
5. Build History and Reports.
6. Add user/role and real database.
7. Prepare deployment to Synology NAS.

