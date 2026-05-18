# Agent Notes

- When making a commit, assign a clear version name or version tag so rollback points are easy to identify.
- When a commit or checkpoint is created, always state the version name in the handoff and final reply.
- Keep a backup copy for every version created in this repo.
- Store each backup in a versioned backup folder and avoid overwriting previous backups.
- Include the timestamp and commit hash in version notes or backup names when possible.
- When rolling back, restore from the matching backup first instead of editing a live version directly.
- Avoid putting large logic blocks into a single component; split substantial logic into smaller components, hooks, or helpers when it starts to grow.
