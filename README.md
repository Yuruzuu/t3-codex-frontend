# Personal chat frontend

An unofficial customization of [T3 Code](https://github.com/pingdotgg/t3code) for personal use. This project is independent of T3 Tools, Inc.

**Nightly 7171 with Astra Midnight** · [Download the current branch](https://github.com/Yuruzuu/t3-codex-frontend/archive/refs/heads/main.zip) · [Previous releases](https://github.com/Yuruzuu/t3-codex-frontend/releases)

**Windows setup**

1. Download the current branch ZIP and choose **Extract All**.
2. In T3 Code Nightly 7171 or a compatible build, press **Alt** to reveal the menu and select **View → Use Custom Frontend…**.
3. Browse to the extracted **frontend** folder containing `index.html` and select **Trust and Use**.
4. For the matching dark theme, open **Settings → Appearance → Add theme** and import [astra-midnight.json](astra-midnight.json). Select **Astra Midnight**.

Keep the extracted folder in place. **View → Restore Bundled Frontend** switches back. No Node.js or build step is required.

Built from [v0.1.19-nightly.20270102.7171](https://github.com/pingdotgg/t3code/tree/4b9174cb5add2854acd315a84799a54c1c206486). The [Clawd Nyx theme](https://github.com/Yuruzuu/t3-themes/blob/main/Clawd/t3-clawd-nyx.json) is also available separately.

The folder contains the web interface only. The installed desktop app supplies the server, sign-in, settings, providers, and conversations. Use a compatible desktop build and save unsent work before switching. A custom frontend runs with your desktop permissions.

If you already cloned this repository, select its `frontend` directory directly. [SHA256SUMS](SHA256SUMS) covers the [v1.49.0 release ZIP](https://github.com/Yuruzuu/t3-codex-frontend/releases/download/v1.49.0/t3-codex-frontend-v1.49.0.zip) for Nightly 7157.

## Included changes

- Nightly 7171 adds a compact composer with attachments on the left and model and access controls on the right. Activity and Tasks open above the input without moving the conversation.
- The chat scrollbar ends above the fade and follows the composer as it grows.
- Thread Details uses a compact, opaque card in Astra Midnight. Expand the provider row to see segmented usage meters and pace markers beneath each label.
- Astra Midnight groups threads under colored project folders, highlights inline code in blue, and gives the reasoning slider a pixel pattern. The edited-files summary keeps totals and actions on one line when space allows.

- Updated to [Nightly 7157](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20270102.7157).
- **T3 Captains** can take over threads on linked machines and accept a whole group at once on compatible hosts.
- Font previews show the font name and its characters. You can try your own text before choosing a font.
- Dictation survives a lost connection or an approval prompt. **Find in Thread** highlights the matching answer.
- You can rename this machine from the Environments list or map. New projects use the folder selected for **Add project**.
- The Refurnish composer, working pill, task drawer, animated traces, per-file diffs, usage tiles, Favorites-first picker and manual update button carry forward.
- [Complete 7146 to 7157 change list](CHANGELOG-1.49.0.md)

- Updated to [Nightly 7146](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20270101.7146), including [7137](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20270101.7137).
- **T3 Captains** in Labs lets one thread manage other threads on a compatible host. The Captain status line takes over from the custom working pill while detailed activity is hidden.
- The composer preserves inline backticks and draft text when cutting and pasting attachments. Copied commands keep their line breaks.
- Side chats stay marked as running during background work. Rewinding retains pasted text and Snap Shot metadata.
- Sidebar filtering is faster with many projects selected. **Update everything** reports failed checks instead of showing “Up to date”.
- The Refurnish composer, working pill, task drawer, animated traces, per-file diffs, usage tiles, Favorites-first picker and manual update button carry forward.
- [Complete 7124 to 7146 change list](CHANGELOG-1.48.0.md)

- Updated to [Nightly 7124](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20270101.7124).
- **Find in Thread** scrolls to matches inside long messages. Reopened threads hold their position as history loads.
- **Delete** preserves the final blank line in the composer. Hidden models stay out of @ suggestions, and saving a draft in another tab keeps your side chat open.
- The goal timer counts from the start of the goal. The “Message not sent” warning clears after delivery.
- The Refurnish composer, working pill, task drawer, animated traces, per-file diffs, usage tiles, Favorites-first model picker and manual update button carry forward.
- [Complete 7111 to 7124 change list](CHANGELOG-1.47.0.md)

- Updated to [Nightly 7111](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20270101.7111), including [7098](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261231.7098).
- Popped-out threads keep following new messages and loading history when the main window is hidden.
- You can use **Scroll to end** while searching a thread, including from the Refurnish working pill.
- Undo restores cleared custom CSS. Usage filters saved in another tab stick, and returning to a diff comment preserves your selection.
- The compact composer, Favorites-first picker, task drawer, animated traces and per-file diffs carry forward.
- [Complete 7085 to 7111 change list](CHANGELOG-1.46.0.md)

- Updated to [Nightly 7085](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261231.7085).
- OpenCode reconnect and usage-limit fixes, guest request recovery, GitLab issue navigation, preview behavior, scrolling, side chats and task progress are refreshed.
- The Refurnish composer, working pill, task drawer, animated traces, per-file diffs, usage tiles and tested multi-page model picker carry forward.
- [Complete 7071 to 7085 change list](CHANGELOG-1.45.0.md)

- Updated to [Nightly 7071](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261231.7071), including [7058](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261231.7058).
- Audio alerts, file-link handling, queued messages, snoozed-thread wakeups, model-picker keyboard handling and timeline performance are refreshed.
- The Refurnish composer, working pill, task drawer, animated traces, per-file diffs, usage tiles and tested multi-page model picker carry forward.
- [Complete 7045 to 7071 change list](CHANGELOG-1.44.0.md)

- Updated to [Nightly 7045](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261230.7045), including [7032](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261230.7032).
- Current sidebar, provider settings, diff, task, notification, preview and Markdown-link fixes are included.
- The Refurnish composer, working pill, task drawer, animated traces, per-file diffs, usage tiles and tested multi-page model picker carry forward.
- [Complete 7019 to 7045 change list](CHANGELOG-1.43.0.md)

- Updated to [Nightly 7019](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261230.7019).
- The latest composer, Markdown link handling, timeline, notifications and translation fixes are included.
- The Refurnish composer, working pill, task drawer, animated traces, per-file diffs, usage tiles and tested multi-page model picker carry forward.
- [Complete 7005 to 7019 change list](CHANGELOG-1.42.0.md)

- Updated to [Nightly 7005](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261230.7005), including [6978](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261229.6978) and [6992](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261229.6992).
- The refreshed timeline minimap, diff panel, reading-position handling, task details, notifications and translations are included.
- Composer links, slash-command decorations, task steps and file-edit summaries are included alongside the Refurnish composer and working pill.
- The Favorites-first model picker keeps its tested multi-page navigation while using the latest Nightly model data and accessibility updates.
- [Complete 6965 to 7005 change list](CHANGELOG-1.41.0.md)

- Updated to [Nightly 6965](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261229.6965), including [6952](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261228.6952).
- Press **Ctrl+F** or **Cmd+F** to search inside an attachment preview. Copying inline code with surrounding spaces leaves out the backticks.
- Long model names can wrap in the compact picker. Dictation keeps your first choice of Steer or Queue, and voice notes stay with their drafts.
- The right panel leaves room for chat when you resize the window. Escape dismisses the usage limits notice before it can stop a running turn.
- The Favorites-first picker, Refurnish composer and working pill, task drawer, animated traces, per-file diffs, usage tiles and manual update button carry forward.
- [Complete 6939 to 6965 change list](CHANGELOG-1.40.0.md)

- Updated to [Nightly 6939](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261229.6939), including [6924](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261228.6924).
- Create sharing links and QR codes from the server addresses available when T3 Connect is enabled.
- Copilot subagent assignments and replies persist when you give a subagent more work. Context, comments and terminal excerpts follow a thread moved to another machine.
- Windows worktrees delete safely through read-only files, nested repositories and loaded libraries. Reverts preserve local files affected by ignore-rule changes.
- The Favorites-first picker, compact composer, task drawer, live working pill, animated traces, per-turn diffs, usage tiles and manual update button carry forward.
- [Complete 6911 to 6939 change list](CHANGELOG-1.39.0.md)

- Updated to [Nightly 6911](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261228.6911).
- T3 Connect now reports outages through status.t3.codes, links machines without waiting on slow DNS, and stays responsive under database load.
- Interrupted compaction resumes and queued messages send after a server restart. Linux services restart without killing applications opened from T3 Code.
- Large repositories can save checkpoints after Git LFS preparation times out. Slow Windows disk writes no longer freeze the server.
- The Favorites-first picker, compact composer, task drawer, live working pill, animated traces, per-turn diffs, usage tiles and manual update button carry forward.
- [Complete 6898 to 6911 change list](CHANGELOG-1.38.0.md)

- Updated to [Nightly 6898](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6898).
- The Diff panel keeps refreshing while an agent runs quick commands and stays on the repository you selected. Large diffs open faster when whitespace changes are hidden.
- **Edit from here** sends edited messages immediately while a background command runs. Antigravity messages sent while a turn ends remain visible.
- Agent commands that read standard input no longer hang. Windows reverts protect unrelated files reached through directory junctions.
- The Favorites-first picker, compact composer, task drawer, live working pill, animated traces, per-turn diffs, usage tiles and manual update button carry forward.
- [Complete 6885 to 6898 change list](CHANGELOG-1.37.0.md)

- Updated to [Nightly 6885](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6885), including [6872](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6872).
- Adding a light theme keeps your chosen dark theme. Long sidebar lists skip animations for rows outside the window.
- The compact composer keeps attachments in order when some load slowly. The @ picker keeps model matches when a search by provider or ID continues after a space.
- Search for `fix login` in the Diff panel to find `fix-login`. The last lines of a file stay visible with word wrap off.
- The Favorites-first picker, task drawer, live working pill, animated traces, per-turn diffs, usage tiles and manual update button carry forward.
- [Complete 6859 to 6885 change list](CHANGELOG-1.36.0.md)

- Updated to [Nightly 6859](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6859).
- Find your shared threads and stop sharing them from **Settings → Sharing & access** on each machine.
- **Settings → Labs → Fold background updates** can tuck short subagent and pull request updates under the work duration once a newer answer replaces them. Expand the duration to read them again. This setting starts off and Zen mode ignores it.
- Shift-click selection works across chat history. Failed edits no longer count as changed files, and update checks retry and identify machines that could not check.
- The compact composer, Favorites-first model picker, live working pill, task drawer, animated traces, per-turn file edits, usage tiles and manual update button carry forward. Nightly now includes the same in-app context menu behavior on Windows and Linux.
- [Complete 6846 to 6859 change list](CHANGELOG-1.35.0.md)

- Updated to [Nightly 6846](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261226.6846), including [6833](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261226.6833).
- The compact composer keeps the workspace strip visible for projects with one Git repository or several. New drafts follow changes to the default workspace until you pick one.
- Large diffs reuse parsed results, and the Diff panel remembers which folders you collapsed. Streaming tool updates reuse unchanged activity rows.
- Long answers stay visible when a delegated task finishes. Running timers account for differences between your clock and the host's.
- The Favorites-first model picker, live working pill, task drawer, animated traces, per-turn file edits, usage tiles and manual update button carry forward.
- [Complete 6820 to 6846 change list](CHANGELOG-1.34.0.md)

- Updated to [Nightly 6820](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261226.6820), including 6787, 6800, 6803 and 6805.
- Move a thread using the project picker. When you send to several models, each keeps its own effort setting.
- Large completed turns open again. The timeline uses a single width measurement for the chat column and keeps the custom expand and collapse animations.
- Find T3 Code Wrapped 2026 and the redesigned provider settings. About now reads the running desktop version when you use a custom frontend.
- The compact composer, Favorites-first model picker, task drawer, live working pill, per-turn diffs, usage tiles and manual update button carry forward.
- [Complete 6774 to 6820 change list](CHANGELOG-1.33.0.md)

- Based on [Nightly 6774](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261225.6774), including the changes in 6717, 6720, 6733, 6746 and 6761.
- First release with the compact composer and live working pill adapted from [Refurnish](https://github.com/maria-rcks/refurnish). Long chats also scroll more smoothly while an agent works.
- Typing no longer stutters while unsent drafts hold screenshots. Attachments keep the order you added them in.
- With the matching server, **GitHub Copilot** is a built-in provider. Sign in and out from T3 Code and see its past token use and API costs.
- **Settings → Sharing & access** switches change every environment in scope. The layers menu can apply a setting to every environment.
- The compact picker still opens **Favorites** first when compatible favorites exist, and now shows model notices. The manual **Check for updates** button, task drawer, thinking animation, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6701 to 6774 change list](CHANGELOG-1.32.0.md)

- The source and built folder include a compact composer and live working pill adapted from [Refurnish](https://github.com/maria-rcks/refurnish/tree/3865f026663c5c205d9ff96d4464e92bef11dde3) by maria-rcks ([MIT license](frontend/REFURNISH-LICENSE.txt)). The workspace and model controls sit below the prompt. While a command runs, click the pill to see it and press Escape to close the details.
- While an agent works, scrolling through long chats no longer makes the browser recalculate styles across the entire timeline for each new row, re-render mounted rows on streamed chunks, re-parse file-edit diffs on scroll, or run mid-scroll layout/caret probes (`timelineViewport`, `preserveReadingPosition`, `observeLaneWidth`, and `TimelineMinimap` marks). The controls below the prompt keep their own background at lower glass opacity.
- Multiline drafts expand across the composer. Model selection still starts on compatible Favorites, and the existing task drawer, approvals and voice controls remain available.

- Based on [Nightly 6701](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261223.6701).
- **Settings → Sharing & access** shows who has access across environments. You can revoke a lost device across them in one place.
- Edit a project's MCP servers directly in Settings. Each argument has its own row.
- Pressing Enter just after opening the model picker keeps your current model. The compact picker still opens **Favorites** first when compatible favorites exist.
- Release notes stay clear of the install dialog. The manual **Check for updates** button, task drawer, thinking animation, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6683 to 6701 change list](CHANGELOG-1.31.0.md)

- Based on [Nightly 6683](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261223.6683), including the changes in [6670](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261223.6670).
- Turns you expand stay open when the next run starts. The custom thinking animation uses the new shimmer effect for running tools.
- Find in Thread searches HTML visuals and highlights typeset formulas. The sidebar shows the active project filter and lets you clear it in one click.
- **Update everything** shows Nightly release notes. The manual **Check for updates** button remains available.
- The compact picker still opens **Favorites** first when compatible favorites exist. The task drawer, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6656 to 6683 change list](CHANGELOG-1.30.0.md)

- Based on [Nightly 6656](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261223.6656), including the changes in [6640](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261222.6640) and [6652](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261223.6652).
- Open file links from agent messages in a dialog while keeping the current diff, terminal or browser in place. Double-click inline code to select the whole snippet.
- Dismissing a question returns your typed answer and attachments to the composer. Failed replies retain their indentation.
- In popped-out threads, typing starts where you clicked, and line numbers select lines in files and diffs.
- The compact picker still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, animated thinking rows, task drawer, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6627 to 6656 change list](CHANGELOG-1.29.0.md)

- Based on [Nightly 6627](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261222.6627).
- Open the source thread directly from a message, agent launch or notice. Clicking the sender’s name leaves the message folded.
- Settings now has a telemetry level selector. Cancelled and unsent messages show their status above the message.
- The compact model picker respects the available window width and still opens **Favorites** first when compatible favorites exist.
- The manual **Check for updates** button, animated thinking rows, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6614 to 6627 change list](CHANGELOG-1.28.0.md)

- Based on [Nightly 6614](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261222.6614).
- Animated thinking rows follow the latest completed heading, even in long responses or while a tool runs.
- If the default machine cannot run a new thread, T3 can choose a connected machine with a ready provider. Model and folder searches now find accented names when you type without accents.
- File previews show saved SVG diagrams in notebooks, equations in Word documents and hatch patterns in PowerPoint slides.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6600 to 6614 change list](CHANGELOG-1.27.0.md)

- Based on [Nightly 6600](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261222.6600).
- The matching server adds **Claude Opus 5.6** and **Sonnet 5.6**. Opus 5.6 is the new default for Claude.
- Typing in an open file no longer silently overwrites an agent’s edits. A message sent during a reconnect stays sent instead of returning to the composer.
- Large diffs load multiple files at once. Opening a pull request that rewrites a large file no longer freezes the app.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, animated thinking rows, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6587 to 6600 change list](CHANGELOG-1.26.0.md)

- Based on [Nightly 6587](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261221.6587).
- With the matching server, tool calls appear while the agent writes arguments or applies a patch.
- The custom animated thinking rows keep the opening words of right-to-left previews visible, including when a tool is running below them.
- Editing drafts in another tab keeps saved voice recordings intact. Saving a pull request review preserves other drafts that could not be restored.
- Queued messages show models by name. Terminal output streams more smoothly, and more file paths with spaces are clickable.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6574 to 6587 change list](CHANGELOG-1.25.0.md)

- Based on [Nightly 6574](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261221.6574).
- The compact composer still opens **Favorites** first when compatible favorites exist. Searching for an exact model ID puts it ahead of partial matches, including favorites.
- Large Git diffs scroll more smoothly. Long threads show tool activity and catch up faster after reconnecting.
- Dragging to select text in a conversation no longer selects your composer draft. Find in Thread lands on the right match when rows are hidden or forwarded.
- Review T3 Connect machine join requests from desktop notifications with the matching desktop and server updates.
- The manual **Check for updates** button, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6559 to 6574 change list](CHANGELOG-1.24.0.md)

- Based on [Nightly 6559](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261221.6559).
- Choosing `/fork` from the composer menu leaves drafts with attachments or context intact.
- Model search is faster. **Find in Thread** handles long pasted logs more efficiently.
- With the matching server, direct LAN connections now support file attachments up to 2 GiB each. Agents can also find archived threads when you ask about them.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6546 to 6559 change list](CHANGELOG-1.23.0.md)

- Based on [Nightly 6546](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261220.6546).
- In **Settings → General**, enable **Only when a thread needs you** to skip completed-turn notifications while keeping requests for approval, requests for input and failure alerts.
- Search transcription models by language name or code in **Voice** settings.
- Replies stay visible when a delegated task reports back. Split diffs restore your position using the top visible line.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, slash-command highlighting, per-turn diffs and rewind controls are preserved.
- [Complete 6533 to 6546 change list](CHANGELOG-1.22.0.md)

- Based on [Nightly 6533](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261220.6533).
- Use `/secret` or the attachment menu to add a secret without putting its value in the message text. The custom composer highlights the command at the start of a prompt when it’s available.
- Exact project names come first in the **@** menu. Long prompts take less work to process as you type.
- Pasting an edited file keeps it alongside a same-named attachment restored after reload. Images with a generic file type are recognized as images.
- With the matching server, **Diff** shows changes made during a failed turn.
- The model picker still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, per-turn diffs and rewind controls are preserved.
- [Complete 6517 to 6533 change list](CHANGELOG-1.21.0.md)

- Based on [Nightly 6517](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261220.6517).
- Starting dictation with the entire draft selected preserves the draft. While an edit to a queued message is saving, you can’t accidentally switch or cancel it and lose attachments.
- When a worktree setup script fails, its details show the exit status and the last lines of output.
- Reopening a large cached diff no longer crashes the thread. **Move to project** shows project icons alongside names.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, per-turn diffs and rewind controls are preserved.
- [Complete 6504 to 6517 change list](CHANGELOG-1.20.0.md)

- Based on [Nightly 6504](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261220.6504).
- Saved voice recordings can recover if you reload during an upload. Clicking outside the composer closes the command menu.
- File search distinguishes results with identical paths. Diff previews refresh when the Git commit changes even if the totals stay the same.
- With the matching server, long threads open faster and a slow Codex resume no longer blocks turns in other Codex threads.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, per-turn diffs, rewind controls and other customizations are preserved.
- [Complete 6491 to 6504 change list](CHANGELOG-1.19.0.md)

- Based on [Nightly 6491](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261219.6491).
- Select several pinned threads and unpin them with one confirmation. If a filter hides every thread, **Show all environments** brings them back.
- Use `/fork` in a side chat. Media links in that chat now open in the parent panel using the side chat’s folder.
- Issue filters list every label and assignee. Dictation warns you when your microphone is muted or audio capture has stopped.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, per-turn diffs, rewind controls and other customizations are preserved.
- [Complete 6478 to 6491 change list](CHANGELOG-1.18.0.md)

- Based on [Nightly 6478](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261219.6478), including [Nightly 6465](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261219.6465).
- Click the model name in the compact effort slider to open **Favorites**. If there are no compatible favorites, the picker opens the current provider. This release includes the picker update previously available on the main branch.
- **Fork from this response** now works directly in a side chat. The fork stays in the original project. Moving a thread to another machine keeps your unsent message.
- The composer shows the right **Queue** or **Steer** action after a paste. Unread steering messages stay below ongoing work, and context compaction rows show token counts again.
- The manual **Check for updates** button remains visible on an up-to-date desktop with updates enabled. The compact composer, slash-command highlighting, searchable question cards, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus are preserved.
- [Complete 6451 to 6478 change list](CHANGELOG-1.17.0.md)

- Based on [Nightly 6451](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261219.6451), the same source commit as [v0.1.17](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17). This build keeps the Nightly version.
- **Update everything** starts each server update as soon as that machine's provider updates and download are ready. Your manual **Check for updates** button remains visible when the desktop is up to date and updates are enabled.
- Side chat links open the right file in the parent thread's panel. The first message in a new worktree waits for the base branch to load. Voice input fixes distortion on 24 kHz and 44.1 kHz microphones.
- The compact composer and picker, slash-command highlighting, searchable question cards, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus are preserved.
- [Complete 6431 to 6451 change list](CHANGELOG-1.16.0.md)

- Based on [Nightly 6431](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261218.6431). Use `/fork` to open a new thread with the conversation through the last completed agent reply. The custom composer highlights the command when a reply is available to fork.
- Open **Projects → All environments** beside Search to hide machines from the sidebar, drafts and search results. This device remembers your selection.
- Unsaved edits to queued messages survive a reload or crash. Fully opaque glass stops applying blur while the custom composer keeps its rounded corners.
- The manual **Check for updates** button stays visible on an up-to-date desktop with updates enabled. The compact picker, searchable question cards, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus are preserved.
- [Complete 6418 to 6431 change list](CHANGELOG-1.15.0.md)

- Based on [Nightly 6418](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261218.6418). Choose a GitHub login for an owner under **Settings → Source control & issues → GitHub**. To override it for one repository, use the project's **Source control** settings. Supported agents such as Codex and Claude use the selected account on a matching server.
- New pairing links open their sharing panel automatically. Text attachments with unfamiliar extensions and `.rest` request files can open in the preview.
- Timestamps stay aligned when tool names wrap. Terminal links handle spaces in Go and TypeScript paths and jump to the right line for Ruby ERB errors.
- The manual **Check for updates** button remains visible on an up-to-date desktop with updates enabled. The compact composer and picker, slash-command highlighting, searchable question cards, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus are preserved.
- [Complete 6412 to 6418 change list](CHANGELOG-1.14.0.md)

Update the server and all connected clients before setting GitHub account overrides. An older client can discard them when changing the host account. A saved token or `GH_TOKEN` takes precedence.

- Based on [Nightly 6412](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261218.6412). On desktop, **Ctrl+Tab** and **Ctrl+Shift+Tab** follow sidebar order. To switch by recency, assign shortcuts to `thread.recent.next` and `thread.recent.previous` in **Settings → Keybindings**.
- Turn on **Settings → Appearance → Shared panel width** to keep the same right panel width across threads.
- **Settings → Labs → Broadcast mode** masks detected emails, IP addresses and API keys on screen. It can miss sensitive details. Copied and sent text stays unchanged.
- The sidebar still shows **Check for updates** when the desktop is up to date and updates are enabled. The compact composer and picker, searchable question cards, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus are preserved.
- [Complete 6399 to 6412 change list](CHANGELOG-1.13.0.md)

- Based on [Nightly 6399](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261218.6399). Review detected API keys in the composer and choose **Secure all** for multiple keys. Clicking the **Tab** hint accepts a suggested prompt again.
- Find in thread now opens matching answered question cards while keeping the custom collapse animation. On supported machines, the sidebar can offer to move an eligible thread when the current machine is overloaded.
- The manual **Check for updates** button remains visible on an up-to-date desktop with updates enabled. The compact composer and picker, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus are preserved.
- [Complete 6386 to 6399 change list](CHANGELOG-1.12.0.md)

- **Check for updates** is back at the bottom of the desktop sidebar, including before the first check and when the app is up to date. It uses the built-in updater and respects disabled updates and managed policies. [Upstream change](https://github.com/pingdotgg/t3code/pull/55313).
- Based on [Nightly 6386](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261217.6386). Recent searches appear inline in the sidebar, sent skill mentions keep their chips after a reload, and GitHub artifacts appear alongside pull request changes on compatible hosts.
- Preserves slash command highlighting, the compact picker and composer, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus.
- [Complete 6373 to 6386 change list](CHANGELOG-1.11.0.md)

- Based on [Nightly 6373](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261217.6373). Git actions are hidden by default unless you saved a preference. To show them, right-click Thread Details and turn on **Git actions**, or go to **Settings → Appearance → Thread details**.
- Clicking a suggested prompt with a mouse focuses the composer. Press **Tab** to accept the suggestion. The sidebar thread menu has more room on Windows and still uses the custom web menu.
- The compact composer and picker, task drawer, centered chat, pinned Thread Details, animated traces, per-file diffs and usage tiles are preserved.
- [Complete 6360 to 6373 change list](CHANGELOG-1.10.0.md)

- Based on [Nightly 6360](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261217.6360). Choose **Details** on a background task to expand it below the thread status line. Choose **Hide** to collapse it.
- Follow-ups can send as soon as the previous run finishes. A single tool call near the end of a long reply no longer collapses the answer. Pasting Windows text into the terminal keeps the original line breaks.
- The compact composer and model picker, task drawer, centered chat, pinned Thread Details, per-file diffs, animated traces, usage tiles and web menus are preserved.
- [Complete 6347 to 6360 change list](CHANGELOG-1.9.0.md)

- Based on [Nightly 6347](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261217.6347). Right-click a file in the Files tree and choose **Open in new tab** to keep it open. The command palette shows more shortcuts, and provider updates show progress for each machine.
- Streaming replies reuse finished Markdown blocks. Your leading slash commands stay highlighted, and resizing the composer keeps chat centered beside pinned Thread Details. The compact picker, task drawer, usage tiles, animated traces, per-file diffs and web menus are preserved.
- Nightly removed the audio-reactive effect from the chat minimap. Navigation remains available.
- [Complete 6329 to 6347 change list](CHANGELOG-1.8.0.md)

- Based on [Nightly 6329](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261216.6329). Bind shortcuts for Previous Turn and Next Turn, hide the terminal from its toolbar, and expand long commands in the tool trace. Pop-out threads handle caret movement, image sizing and PR review shortcuts more reliably.
- The compact picker now distinguishes accounts with matching initials and recognizes Fast and Ultrafast across translated speed labels. Command completions group within the active turn while edited files keep their individual diff rows. The centered layout, task drawer, usage tiles, animated traces and web menus are preserved.
- [Complete 6316 to 6329 change list](CHANGELOG-1.7.0.md)

- Based on [Nightly 6316](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261216.6316). Type a colon in the composer to insert local skill instructions. Settings → Tools now shows project MCP servers and sign-in. Drop files onto an unsent draft in the sidebar to attach them.
- The custom picker gives provider logos and account initials separate space. Chat stays centered beside pinned Thread Details as the right panel moves. The compact composer, task drawer, animated traces, per-file diffs, usage tiles and web menus are preserved.
- [Complete 6303 to 6316 change list](CHANGELOG-1.6.0.md)

- Based on [Nightly 6303](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261216.6303). Sidebar rows show subfolder project names. Clicking the current thread keeps the composer focused. Markdown previews support Space to scroll and Select All to copy the whole file. Terminal links recognize more diagnostics.
- Keeps the compact composer, provider picker, task drawer, animated traces, per-file diffs, usage tiles and centered layout. Web menus now follow thread pop-outs on Windows too. Thread Details stays pinned while the chat settles as the panel closes.
- [Complete 6288 to 6303 change list](CHANGELOG-1.5.0.md)

- Based on [Nightly 6288](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261215.6288). Includes pull request sorting, Home Screen widget cards, chat minimap updates, draft image recovery across tabs, Escape handling and expanded terminal file links.
- Keeps the compact composer and provider picker, task drawer, animated traces, per-file diffs, centered layout, usage tiles and web context menus. Account initials use the updated compact badge.
- [Complete 6275 to 6288 change list](CHANGELOG-1.4.0.md)

- Based on [Nightly 6275](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261215.6275). Includes editable dictation, macOS IME selection fixes, thread read status shortcuts, attachment recovery, and improvements to file links, diffs and previews.
- Retains the compact composer, provider rail, reasoning and speed controls, task drawer, animated traces, edited-file cards, centered conversation, usage tiles and web context menus.
- [Complete 6253 to 6275 change list](CHANGELOG-1.3.0.md)

- Updated the full frontend base to [Nightly 6253](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261215.6253), including streaming, scroll anchoring, composer undo and Windows terminal paste fixes.
- Kept the custom model picker, composer, task drawer, thinking traces, per-file changes, web menus and centered layout. The usage tiles now include Nightly’s weekly account summaries.
- Kept the timeline pinned during a question resize that reveals an earlier reply.

- T3 actions on desktop now use the web context menu, including thread, file, link and tab actions. System editing menus and embedded browser menus remain native.

- Thread Details groups usage by provider and account. Collapse a group to keep just the percentages visible. Expanded tiles show quota and pace side by side, with reset details on hover. Adapted from [#55118](https://github.com/pingdotgg/t3code/pull/55118).

- Expanded thinking traces now show a single vertical guide, including inside a group of tool calls.
- A live reasoning summary replaces the generic Thinking label. Expand it for details. A separate running tool still has its own status.
- Opening and closing the task drawer avoids repeated chat renders while keeping the reading position steady.
- Threads with only side chats hide empty Lineage and keep Disconnect in the Side chats menu. If Side chats is hidden, Lineage retains the action. Adapted from [#31975](https://github.com/pingdotgg/t3code/pull/31975).

- Task updates now share one expandable drawer above the composer. It shows the current step and completion count, keeps the full checklist scrollable, and clears when the next turn starts. Views without a composer keep task updates in the timeline.

- Each completed edit in the trace shows the filename and its own green additions and red deletions when counts are available. Select the name or numbers to open the file. Deleted files open their recorded diff.
- Permissions stay on the composer without a duplicate control in model options.

- The model options button now responds to a press and the picker animates into settings and back. The transition respects reduced motion.
- The composer is shorter with rounder corners and still expands for multiline drafts.

- Provider-aware model picker with reasoning effort, speed controls, and a compact composer.
- A permissions popup with visible descriptions, provider limits and a checkmark for the active mode. The composer keeps its original icon.
- Blue links and site icons in rich-text drafts, adapted from [#22437](https://github.com/pingdotgg/t3code/pull/22437). For supported public domains without a built-in icon, the editor requests the favicon from Google using the hostname while you type.
- Recognized leading slash commands in blue in drafts and sent messages, adapted from [#28071](https://github.com/pingdotgg/t3code/pull/28071). The command list follows the active provider.
- Centered chat layout.
- Animated trace expansion and collapse that preserves the bottom scroll position.
- An edited-files summary with four visible rows and focused per-file diffs.
- Thread Details stays at the right edge when the workspace panel opens and closes.

## Rebuild from source

[frontend.patch](frontend.patch) contains the complete source changes against the pinned upstream revision, including new files and regression tests. To rebuild from this repository's root with Git and [Vite+](https://github.com/pingdotgg/t3code/blob/946f06c6b57dc8ea6ae98dc3aa133d4745ea2133/docs/operations/00_development.md) installed, run the following commands.

```sh
git clone --depth 1 --branch v0.1.19-nightly.20270102.7171 https://github.com/pingdotgg/t3code.git t3code
cd t3code
git apply --check ../frontend.patch
git apply ../frontend.patch
vp i
cd apps/web
APP_VERSION=0.1.19-nightly.20270102.7171 T3CODE_WEB_SOURCEMAP=0 vp build
```

The resulting folder is `t3code/apps/web/dist`. Leave `VITE_HTTP_URL` and `VITE_WS_URL` unset so the desktop app supplies the connection.

See the [upstream license](LICENSE) and [third-party notices](frontend/third-party-licenses.json).
