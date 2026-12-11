---
name: sabe-handover
description: Close or pause a SABE website chat. Saves the work on its branch, writes one Status line in CLAUDE.md (done, left, branch) and gives the line to open the next part. Use when Doris says handover, stop here, the chat is too long, or at the end of any S, C, D or P chat.
---

# SABE handover

Use this to end or pause a SABE chat so that the next chat can continue without this conversation. Do the steps in order and keep your reply short.

1. **Find this chat's name.** It is the name in the chat's opening message (after `/sabe-start`), for example `S1`, `C.IA (25-26)` or `D1`. If there isn't one, ask Doris.
2. **Stop at a clean point.** Finish or undo any half-done edit, so the site still loads with no script errors. Do not start new work.
3. **Save.** On the branch this chat used (normally `content/2509`), commit only this chat's files with the message `<chat>: <what was done> (<YYYY-MM-DD>)` and push that branch for backup.
   - Never push to `main`. That is the P chat's job, on Doris's "publish".
   - Never delete files.
4. **Write the Status line.** In `CLAUDE.md`, under `## Status`, add or replace this chat's line, in one line:
   `<chat> · <short title>: <done>. Left: <what's left, with source folders>. Branch <branch>. (<YYYY-MM-DD>)`
   - If a decision Doris made in this chat isn't in `## Decisions` yet, add it there too.
   - Commit and push this change with step 3's commit, or as a second commit.
5. **Give the next step.** If anything is left, give the next part's name by adding "b", then "c": `C.IA (25-26)` → `C.IA (25-26) b`. Reply with:
   - one line on what was saved, and where
   - the exact line to type in a new chat: `/sabe-start <next name>` (or "<next name>: continue <chat> from Status in CLAUDE.md")

   If nothing is left, say the chat is finished. When a batch is ready, suggest opening a P chat.
