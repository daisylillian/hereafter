# Continuing Hereafter in a new thread

Everything a new thread needs is in this repository and in the claude.ai project "Interactive Macbeth Resource". Nothing depends on remembering an old conversation.

## Start the thread
1. Open a new task **inside the "Interactive Macbeth Resource" project**, so the project docs come with it. If you can, choose the repository **daisylillian/hereafter** when starting. If not, the prompt below asks Claude to attach it.
2. Paste this as your first message, and change the last line to what you want done:

```
We're continuing Hereafter, my interactive Macbeth site.
1. Attach the GitHub repository daisylillian/hereafter and read CLAUDE.md, docs/HANDOFF.md and docs/ROADMAP.md.
2. Read the live artifact https://claude.ai/artifact/6gbjgX2du3sFfGMkfE2eti and check that it matches dist/hereafter.html (use tools/from-artifact.py). If it doesn't, commit the live copy first, as live-copy.html, and do not copy it over dist/.
3. Run npm install and npm run check to confirm everything passes before changing anything.
Then: start the next unticked item on the roadmap (docs/ROADMAP.md says which one).
```

## What Claude will do each time
Claude edits the right piece in `src/`, builds `dist/hereafter.html`, runs the checks, tests the change in a browser, commits and pushes, and then republishes the live link. Finally it updates `docs/HANDOFF.md`, `docs/ROADMAP.md` and the README's Versions table. The rules it follows are in `CLAUDE.md`. They include British English and keeping every illustration and animation.

## If something goes wrong
- **A change breaks the page:** every published version is a commit (see the README's Versions table). Ask Claude to "republish the version from commit `<hash>`".
- **Someone edited the live page outside the repository:** step 2 of the prompt catches this. The live version is committed before anything else happens.
- **The copy in your Macbeth folder** is a snapshot for reference, not the working copy. The repository is the master. Ask Claude to refresh the folder copy whenever you want one.
