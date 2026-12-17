---
name: sabe-start
description: Start or continue a SABE website chat by name, for example /sabe-start C.IA (25-26), or /sabe-start H for a questions-only help chat. Reads CLAUDE.md, finds that chat's task or Status line, checks the branch and says in two lines where it starts. Use at the start of any S, C, D or P chat.
---

# SABE start

The argument is the chat's name: `S1`, `C.AR (25-26)`, `C.IA Older b`, `D1`, `P` and so on. If none is given, ask for it. Keep the first reply to two or three lines.

**If the name is `H` (help):** read `CLAUDE.md` and `DESIGN.md`, then answer Doris's questions by looking at the files.
- Change nothing: no edits, commits, pushes or downloads.
- If an answer needs a change, name the chat to open (S, C, D or P) and the exact line to type.
- Skip steps 2–4 below.

1. **Read the notes.** Read `CLAUDE.md` in full: rules, folders, file names, decisions and Status. Read `DESIGN.md` too if this is a D chat or S chat.
2. **Find the task.**
   - For a part two or later (a name ending in " b" or " c"), take the Status line of the earlier part and carry on from its "Left:".
   - For a new chat, take its entry in the to-do list under `## Status`.
   - If neither exists, ask Doris what this chat should do, then add its entry.
3. **Check that it can start.** Check the to-do order.
   - Content chats need S1 done. "Older" chats also need S2. Design chats need S4 done.
   - If a step it needs isn't done, say so and stop.
4. **Check the files.**
   - In the local copy of the repo (the folder `sabe`), use the branch named in Status (normally `content/2509`). Pull it, and make sure `git status` shows nothing unexpected.
   - If the chat needs the SSD (`/Volumes/DQ Archive`), check it is connected.
5. **Say where you start**, in two lines: the task, then the first thing you'll do. Then begin.

**While working**
- Follow the rules in `CLAUDE.md`.
- Ask before adding photos or text, before deleting anything, and before publishing.
- Work only in this chat's folders:
  - C chats: `data/` and `img/`
  - D chats: `css/`
  - S chats: `js/`, plus `data/` structure
- When the chat ends or grows long, run `/sabe-handover`.
