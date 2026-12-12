---
name: sabe-handover
description: Close or pause a SABE website chat. Saves the work on its branch, writes one Status line in CLAUDE.md (done, left, branch) and gives the line to open the next part. Use when a keep-chats-light trigger happens (a task-list section or ~3 commits done, the chat was summarised, or the topic or folder changes), when Doris says handover or stop here, or at the end of any S, C, D or P chat.
---

# SABE handover

Use this to end or pause a SABE chat so that the next chat can continue without this conversation. Do the steps in order and keep your reply short.

0. **Ask first.** Say in one line which trigger applies: a task-list section or ~3 commits done, the chat was summarised once, or the topic or folder changed. Wait for Doris's OK. Skip this if she asked for the handover herself.

1. **Find this chat's name.** It is the name in the chat's opening message (after `/sabe-start`), for example `S1`, `C.IA (25-26)` or `D1`. If there isn't one, ask Doris.
2. **Stop at a clean point.** Finish or undo any half-done edit, so the site still loads with no script errors. Do not start new work.
3. **Save.** On the branch this chat used (normally `content/2509`), after her OK, commit only this chat's files with the message `<chat>: <what was done> (<YYYY-MM-DD>)` and push that branch for backup.
   - Never push to `main` and never force-push. Publishing happens only through a P chat, after Doris says "publish" and "yes".
   - Never delete files.
4. **Write the Status line.** In `CLAUDE.md`, under `## Status`, add or replace this chat's line, in one line:
   `<YYYY-MM-DD> · <chat>: <done> · Left: <what's left, with source folders> · Branch <branch>`
   - Tick the done items in the to-do list under `## Status`.
   - If a decision Doris made in this chat isn't in `## Decisions` yet, add it there too.
   - Commit and push this change with step 3's commit, or as a second commit.
5. **Give the next step.** If anything is left, give the next part's name by adding "b", then "c": `C.IA (25-26)` → `C.IA (25-26) b`. Reply with:
   - one line on what was saved, and where
   - the exact line to type in a new chat (it starts from the Status line, the to-do list and the branch, not from this conversation): `/sabe-start <next name>` (or "<next name>: continue <chat> from Status in CLAUDE.md")

   If nothing is left, say the chat is finished. When a batch is ready, suggest opening a P chat.
