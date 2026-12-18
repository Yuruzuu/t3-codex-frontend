# v1.12.0 · Nightly 6386 → 6399

- Based on [Nightly 6399](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261218.6399). Review detected API keys in the composer and choose **Secure all** for multiple keys. Clicking the **Tab** hint accepts a suggested prompt again.
- Find in thread now opens matching answered question cards while keeping the custom collapse animation. On supported machines, the sidebar can offer to move an eligible thread when the current machine is overloaded.
- The manual **Check for updates** button remains visible on an up-to-date desktop with updates enabled. The compact composer and picker, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus are preserved.

## Other changes

- Pasting into a focused preview no longer fills the chat composer. Switching projects keeps a draft containing only pending keys.
- Terminal selection and clipboard handling are more reliable. Ctrl+C cancels delayed clipboard reads, and Shift-drag keeps the selection local in mouse-tracking terminals.
- Terminal links recognize more diagnostics, including cpplint, pydocstyle, Docutils and checkbashisms.
- File previews, terminal views, Git actions and the settings model picker skip unnecessary renders when only provider check times change.
- Menu tooltips work on consecutive rows. Screen readers announce when a diff file path has been copied.

All 81 upstream commits are listed once. The ZIP contains the web build. Use a matching desktop and server for key storage, thread search and machine handoff. Desktop, server and mobile changes require their respective hosts.

## Web application and tests (29)

- [a547990295](https://github.com/pingdotgg/t3code/commit/a5479902953166f9f65a77d378acf67fd26452c1) fix(web): keep local Shift-drags local in mouse-tracking terminals [#58826](https://github.com/pingdotgg/t3code/pull/58826)
- [7bd064634c](https://github.com/pingdotgg/t3code/commit/7bd064634c0d3aa81095e44b9534ee329082393f) fix(web): clamp terminal mouse reports to the shared PTY width [#58825](https://github.com/pingdotgg/t3code/pull/58825)
- [f8fc5c19c4](https://github.com/pingdotgg/t3code/commit/f8fc5c19c494ba124aa18258337d06cefb7f982b) fix(web): end the terminal multi-click sequence after a selection drag [#58822](https://github.com/pingdotgg/t3code/pull/58822)
- [35019a2b95](https://github.com/pingdotgg/t3code/commit/35019a2b95c9a3ce4f6a2fdf94ae2b4ab500a762) fix(web): cancel delayed terminal clipboard reads on Ctrl+C [#58823](https://github.com/pingdotgg/t3code/pull/58823)
- [ecb7fc99b4](https://github.com/pingdotgg/t3code/commit/ecb7fc99b468cb580a4c632382c929f194d361ae) fix(web): allow single supplementary Unicode letters to start a chat draft [#58828](https://github.com/pingdotgg/t3code/pull/58828)
- [530b4b1887](https://github.com/pingdotgg/t3code/commit/530b4b18878847adc8972d18afaa2a1cb8b9e551) fix(web): terminal links open the file of a cpplint error at its line [#58834](https://github.com/pingdotgg/t3code/pull/58834)
- [7b02aeeb62](https://github.com/pingdotgg/t3code/commit/7b02aeeb62d758b5665e3986ab9ba32d219bb06c) perf(web): skip file preview renders when only provider check times change [#58836](https://github.com/pingdotgg/t3code/pull/58836)
- [0fdb3ad841](https://github.com/pingdotgg/t3code/commit/0fdb3ad841ac051a2a8364c3990efe350322ce78) test(web): held side tooltip test no longer races the badge's hover shift [#58855](https://github.com/pingdotgg/t3code/pull/58855)
- [de9987056d](https://github.com/pingdotgg/t3code/commit/de9987056d5bddf151126f0ae96a3c7dfa261efd) fix(web): let terminal programs receive modified Ctrl+C with selected text [#58821](https://github.com/pingdotgg/t3code/pull/58821)
- [b8c023b5be](https://github.com/pingdotgg/t3code/commit/b8c023b5be73c1ea83c67f89c782772697407a9b) feat(web): review pasted API keys inline and secure them together [#57906](https://github.com/pingdotgg/t3code/pull/57906)
- [7896ac5192](https://github.com/pingdotgg/t3code/commit/7896ac5192c865fcb96ff69414291470131ab3ba) fix(web): terminal links open the Python file of a pydocstyle message at its line [#58852](https://github.com/pingdotgg/t3code/pull/58852)
- [5e780c5af9](https://github.com/pingdotgg/t3code/commit/5e780c5af91be50f4137dd1e9d5424d820c11a9e) fix(web): avoid reading the clipboard for unrelated modified paste chords [#58824](https://github.com/pingdotgg/t3code/pull/58824)
- [7d2714f3b1](https://github.com/pingdotgg/t3code/commit/7d2714f3b10793c4ad00ef5cfa95860aed1c40f3) fix(web): menu item tooltips no longer skip every other row [#58859](https://github.com/pingdotgg/t3code/pull/58859)
- [48cbeb4833](https://github.com/pingdotgg/t3code/commit/48cbeb48331c9d2560030aa72560f1ec7e928f1e) fix(web): cancel SnapShot recorder on second click and warn on unmodified keys [#58557](https://github.com/pingdotgg/t3code/pull/58557)
- [34adb059c0](https://github.com/pingdotgg/t3code/commit/34adb059c0ac5651997237e4119a58fcb5459ba4) fix(web): preserve discarded draft backup when Undo refuses new content [#58564](https://github.com/pingdotgg/t3code/pull/58564)
- [e6a453d4c7](https://github.com/pingdotgg/t3code/commit/e6a453d4c75bf7c2e80684b9b3ff2fce888899e3) perf(web): stop scanning PR findings after the handoff excerpt [#58901](https://github.com/pingdotgg/t3code/pull/58901)
- [81feb3421c](https://github.com/pingdotgg/t3code/commit/81feb3421ce91d737007717e045d63c3525a3649) revert(web): restore clicking the Tab hint to accept a prompt suggestion [#58910](https://github.com/pingdotgg/t3code/pull/58910)
- [9e33bae4c2](https://github.com/pingdotgg/t3code/commit/9e33bae4c2972552b209b7f4a9b6e32eed226f74) perf(web): skip terminal viewport renders when only provider check times change [#58875](https://github.com/pingdotgg/t3code/pull/58875)
- [26c673dcb7](https://github.com/pingdotgg/t3code/commit/26c673dcb7abc14e9ad08e6386207e92fa6d0467) perf(web): resolve shortcut menu labels once per command during sorting [#58903](https://github.com/pingdotgg/t3code/pull/58903)
- [fca4aa1763](https://github.com/pingdotgg/t3code/commit/fca4aa1763cf0508b229961c1745059229b48696) fix(web): switching projects keeps a draft holding only pasted API keys [#58912](https://github.com/pingdotgg/t3code/pull/58912)
- [069b922659](https://github.com/pingdotgg/t3code/commit/069b922659b6b481b907f013cecca63d449168dc) perf(web): skip git actions renders when only provider check times change [#58936](https://github.com/pingdotgg/t3code/pull/58936)
- [d5145a741a](https://github.com/pingdotgg/t3code/commit/d5145a741a916f2cef7892b6b15702903a9e8f7b) fix(web): pasting into a focused preview panel no longer fills the composer [#58919](https://github.com/pingdotgg/t3code/pull/58919)
- [f75463bcaf](https://github.com/pingdotgg/t3code/commit/f75463bcaf183c7f845046b2ec575ee8f0f6e8aa) fix(server): find in thread matches answered question cards [#58965](https://github.com/pingdotgg/t3code/pull/58965)
- [fd984a5221](https://github.com/pingdotgg/t3code/commit/fd984a52213a027cbe6713fbd8408e4e2e38d5ea) fix(web): keep right-panel tab controls clickable in macOS fullscreen [#56050](https://github.com/pingdotgg/t3code/pull/56050)
- [096b36f5d7](https://github.com/pingdotgg/t3code/commit/096b36f5d75b38b2bda807f3f493d50a06432f62) fix(web): terminal links open the file of a Docutils message at its line [#58962](https://github.com/pingdotgg/t3code/pull/58962)
- [eab4a27cb2](https://github.com/pingdotgg/t3code/commit/eab4a27cb2335b9b227542dd5919ece0603bf0fc) feat: offer to move heavy threads off an overloaded machine [#46872](https://github.com/pingdotgg/t3code/pull/46872)
- [e2e3d179da](https://github.com/pingdotgg/t3code/commit/e2e3d179da9027b7c916db118df2e0540b2fb0f3) perf(web): skip settings model picker renders when only provider check times change [#58960](https://github.com/pingdotgg/t3code/pull/58960)
- [6b6a9f2955](https://github.com/pingdotgg/t3code/commit/6b6a9f29557b458376e78f22c38bb745c604dfb3) fix(web): screen readers hear when a diff file path was copied [#58988](https://github.com/pingdotgg/t3code/pull/58988)
- [7a4d5dd03c](https://github.com/pingdotgg/t3code/commit/7a4d5dd03c472a4ba92e2c796e0532de7a78a775) fix(web): terminal links open the script of a checkbashisms warning at its line [#58991](https://github.com/pingdotgg/t3code/pull/58991)

## Shared packages and tooling without web changes (14)

- [66c281a22a](https://github.com/pingdotgg/t3code/commit/66c281a22a1829d8392218d98a32f08151f021d4) fix: evict compile caches unused for 14 days [#58837](https://github.com/pingdotgg/t3code/pull/58837)
- [131ebff959](https://github.com/pingdotgg/t3code/commit/131ebff959e05b84eec008c9215613177ab02915) fix(client-runtime): order changed ES modules before importers that use URL fragments [#58829](https://github.com/pingdotgg/t3code/pull/58829)
- [517e7e8b35](https://github.com/pingdotgg/t3code/commit/517e7e8b3524b5b7beb39b4d0b04b9e7dd65f9ce) fix(acp-registry): prune old npm installs after upgrades [#58818](https://github.com/pingdotgg/t3code/pull/58818)
- [e8ddc97a87](https://github.com/pingdotgg/t3code/commit/e8ddc97a87fe806abec8d92cd044238b1ccea967) fix(cli): reinstall when the npm runtime marker outlives its executable [#58845](https://github.com/pingdotgg/t3code/pull/58845)
- [80af522f9d](https://github.com/pingdotgg/t3code/commit/80af522f9daf0b1b4d266b49a0e918bdd976af13) fix(release): exclude mobile-only fixes from desktop summary counts [#58864](https://github.com/pingdotgg/t3code/pull/58864)
- [6421523bad](https://github.com/pingdotgg/t3code/commit/6421523badf9d0f37f422349d6673a53f7c79382) perf(shared): speed up binary detection in file previews [#58899](https://github.com/pingdotgg/t3code/pull/58899)
- [bb92de1485](https://github.com/pingdotgg/t3code/commit/bb92de1485852bd79a6347a57cb3e022384c3b1f) fix(server): delegated worktree children skip a broken discovered repository in folders with more than 8 [#58937](https://github.com/pingdotgg/t3code/pull/58937)
- [40a6a44675](https://github.com/pingdotgg/t3code/commit/40a6a446757b2af9413e49ee37adde5c6f762499) fix(shared): preview build.zig.zon attachments as text [#58946](https://github.com/pingdotgg/t3code/pull/58946)
- [0289da44c1](https://github.com/pingdotgg/t3code/commit/0289da44c11dba35b48c0ac9ec76ecaf2254be83) fix(forgejo): required checks with brace or class patterns no longer stay pending [#58854](https://github.com/pingdotgg/t3code/pull/58854)
- [631e689d32](https://github.com/pingdotgg/t3code/commit/631e689d325da1a0235066c1a97b148dc9b045ed) fix(mobile): show and edit thread group icons and colors [#58658](https://github.com/pingdotgg/t3code/pull/58658)
- [f07ce912c2](https://github.com/pingdotgg/t3code/commit/f07ce912c20e6133c856726da4080d26c62a800f) fix(shared): Read Aloud starts after an Arabic question mark with no space [#58940](https://github.com/pingdotgg/t3code/pull/58940)
- [4a22bb1bbc](https://github.com/pingdotgg/t3code/commit/4a22bb1bbc2c1b4a4c705179641ec37e52887e8d) fix(scripts): make the untranslated copy audit report counts again [#58982](https://github.com/pingdotgg/t3code/pull/58982)
- [53262fd9d9](https://github.com/pingdotgg/t3code/commit/53262fd9d93d66b8480df150d8f15e8f6f5d9667) fix(client-runtime): allow snoozing until the second 1:30 when clocks fall back [#58981](https://github.com/pingdotgg/t3code/pull/58981)
- [9a28527d9b](https://github.com/pingdotgg/t3code/commit/9a28527d9b539fd3430e1997c6c33f3b7fdb5180) fix(bitbucket): honor a confirmed development branch named null [#46498](https://github.com/pingdotgg/t3code/pull/46498)

## Other upstream changes (38)

- [fa09434ba9](https://github.com/pingdotgg/t3code/commit/fa09434ba93234fad31e18f3eda1a18001233916) fix(server): keep MathML rows and cells separate in EPUB attachments [#58820](https://github.com/pingdotgg/t3code/pull/58820)
- [518c7dbf42](https://github.com/pingdotgg/t3code/commit/518c7dbf420e82db7a9d17006a5d7086fc76f6b9) fix(server): keep literal backslashes in nested worktree search [#58832](https://github.com/pingdotgg/t3code/pull/58832)
- [1a1bc32091](https://github.com/pingdotgg/t3code/commit/1a1bc32091ba9f7fdc2fa06421b030b1f095a3e3) fix(server): distinguish literal text from EPUB MathML cell separators [#58848](https://github.com/pingdotgg/t3code/pull/58848)
- [ffa0796301](https://github.com/pingdotgg/t3code/commit/ffa07963018e0201ceb53bde9715f4b8e685902e) fix(mobile-nitro): stop atomic chip deletion from eating adjacent text on Android [#58843](https://github.com/pingdotgg/t3code/pull/58843)
- [ad2abec02f](https://github.com/pingdotgg/t3code/commit/ad2abec02f05daf741620c0c62fed71e36ad0131) fix(mobile): show recent searches inline without the clock icon [#58783](https://github.com/pingdotgg/t3code/pull/58783)
- [bef271f859](https://github.com/pingdotgg/t3code/commit/bef271f85943a0e73cd9e4fefdb1ec4ae27de280) fix(server): deduplicate in-flight workspace search watcher subscriptions [#58847](https://github.com/pingdotgg/t3code/pull/58847)
- [b1da1a87ab](https://github.com/pingdotgg/t3code/commit/b1da1a87abf01a75731d6b549c9c47384a4b86c1) fix(server): preserve equation delimiters in Word and PowerPoint attachments [#58876](https://github.com/pingdotgg/t3code/pull/58876)
- [e488274998](https://github.com/pingdotgg/t3code/commit/e4882749985fb533c9e6682ed6a494f8b4daaca1) fix(mobile): ruby readings no longer run into the word they annotate [#58881](https://github.com/pingdotgg/t3code/pull/58881)
- [3a78b7b6ac](https://github.com/pingdotgg/t3code/commit/3a78b7b6ac99281576fbd4d9567f125d458a4c04) fix(server): holding a queued agent run on Stop settles its delegated parent [#58871](https://github.com/pingdotgg/t3code/pull/58871)
- [50f2cc63d9](https://github.com/pingdotgg/t3code/commit/50f2cc63d97d46b89c3d9e8cb88faf8e4bf293dd) fix(server): keep raised digits in ODP slide text [#58884](https://github.com/pingdotgg/t3code/pull/58884)
- [cffefc4b0f](https://github.com/pingdotgg/t3code/commit/cffefc4b0f5b6d64725639712bae8efee70c1a13) fix(mobile): add bottom safe-area padding to iOS KeyboardSheetBody toolbar [#58549](https://github.com/pingdotgg/t3code/pull/58549)
- [232bf49154](https://github.com/pingdotgg/t3code/commit/232bf49154be9fc3fef80574b38907b2d9aaeada) fix(mobile-nitro): add hysteresis to device preview shake detector [#58546](https://github.com/pingdotgg/t3code/pull/58546)
- [b833fec49a](https://github.com/pingdotgg/t3code/commit/b833fec49a8717be92130b8057c2832cdce1fa24) perf(speech): collect read-aloud word offsets in one pass [#58897](https://github.com/pingdotgg/t3code/pull/58897)
- [9351c4ed7a](https://github.com/pingdotgg/t3code/commit/9351c4ed7aa1b0bf88e69dc4c63268c4829b633a) perf(workspace): avoid decoding ASCII prefixes for search highlights [#58898](https://github.com/pingdotgg/t3code/pull/58898)
- [e9e30e9811](https://github.com/pingdotgg/t3code/commit/e9e30e9811e0ca145c5eaee67b90205ea759e0d4) fix(server): keep sums, products and integrals in Word and PowerPoint text [#58893](https://github.com/pingdotgg/t3code/pull/58893)
- [638fb16235](https://github.com/pingdotgg/t3code/commit/638fb1623583cd27d155c996c001740ad77047eb) perf(server): read only the first line when deriving imported session titles [#58894](https://github.com/pingdotgg/t3code/pull/58894)
- [ec71cfd1fc](https://github.com/pingdotgg/t3code/commit/ec71cfd1fc510ce28af476d415ffa68b74e4f45a) fix(speech): keep duplicate hints from displacing dictionary terms [#58904](https://github.com/pingdotgg/t3code/pull/58904)
- [d9108a3d1a](https://github.com/pingdotgg/t3code/commit/d9108a3d1a7a9269e16ab8d3f2d7d3bf6ba67174) perf(server): skip temporary arrays when finding model switches [#58895](https://github.com/pingdotgg/t3code/pull/58895)
- [60c3797527](https://github.com/pingdotgg/t3code/commit/60c37975270154aeed68a76e5ca50d0f5e238637) fix(desktop): prevent double-press Cmd+Q from bypassing Hold to Quit [#58552](https://github.com/pingdotgg/t3code/pull/58552)
- [82048b4755](https://github.com/pingdotgg/t3code/commit/82048b4755b851b91bb434351d22f9df8da747b9) perf(workspace): avoid repeated Unicode normalization in ASCII branch searches [#58900](https://github.com/pingdotgg/t3code/pull/58900)
- [5adc151070](https://github.com/pingdotgg/t3code/commit/5adc151070aa31604183e1900130844f1b3cafff) fix(server): keep desktop power updates ordered after clock changes [#58858](https://github.com/pingdotgg/t3code/pull/58858)
- [95077eb0a1](https://github.com/pingdotgg/t3code/commit/95077eb0a1c5cef6545fe34249a8734f786f50a6) fix(server): imported Claude threads no longer show other agents' messages as yours [#58896](https://github.com/pingdotgg/t3code/pull/58896)
- [75c65966ab](https://github.com/pingdotgg/t3code/commit/75c65966ab171327dae0f43f04ed208c54b6d3a6) fix(server): worktree handoff includes every repository in folders with more than 8 [#58918](https://github.com/pingdotgg/t3code/pull/58918)
- [d7d9993e91](https://github.com/pingdotgg/t3code/commit/d7d9993e911135b7012babeb737cc492bb8033d2) fix(server): retain Grok turn totals when model counts are all zero [#58925](https://github.com/pingdotgg/t3code/pull/58925)
- [3114cf0c6c](https://github.com/pingdotgg/t3code/commit/3114cf0c6cf93fcdfbf2fcf691a4f17088875bb2) fix(server): omit invisible MathML padding from EPUB attachment text [#58930](https://github.com/pingdotgg/t3code/pull/58930)
- [5ad3975b9e](https://github.com/pingdotgg/t3code/commit/5ad3975b9e143c7157ae26d34d249817d8a1af74) fix(server): Calc attachments keep styled superscripts and subscripts and drop hidden spans [#58941](https://github.com/pingdotgg/t3code/pull/58941)
- [5383e4ef42](https://github.com/pingdotgg/t3code/commit/5383e4ef423a8ffb510f74824984458479e9e750) fix(server): /compact no longer recreates a removed worktree left with dependency folders [#58922](https://github.com/pingdotgg/t3code/pull/58922)
- [3dd1fc0488](https://github.com/pingdotgg/t3code/commit/3dd1fc048866bb68661a88944133071e3b972c94) fix(mobile-nitro): Restore glass on the iOS Lock Screen Live Activity [#55285](https://github.com/pingdotgg/t3code/pull/55285)
- [e2b8d72fe4](https://github.com/pingdotgg/t3code/commit/e2b8d72fe4a547c2ae380e92b409707ea4ff5e5a) fix(server): Word captions holding a text box no longer drop the document text [#58945](https://github.com/pingdotgg/t3code/pull/58945)
- [588073aadb](https://github.com/pingdotgg/t3code/commit/588073aadb2fb90675e3dbf40f6bad688f32544c) fix(server): ACP MCP stdio bridge sends 2026-07-28 protocol and method headers [#58956](https://github.com/pingdotgg/t3code/pull/58956)
- [05e40ecf02](https://github.com/pingdotgg/t3code/commit/05e40ecf026fe6fa74349dfed431d9729b73fb0d) fix(server): omit hidden equation padding from Word and PowerPoint text [#58955](https://github.com/pingdotgg/t3code/pull/58955)
- [1cca1f9136](https://github.com/pingdotgg/t3code/commit/1cca1f9136ff41461a178b72c56a1bf02f84a047) fix(mobile-nitro): show unsent new threads in Chats after going back [#58639](https://github.com/pingdotgg/t3code/pull/58639)
- [22dc361d7e](https://github.com/pingdotgg/t3code/commit/22dc361d7e810c74cee5fab58fa4bdf21c97478f) fix(desktop): Browser Back on a tab's first page no longer shows a blank page [#58908](https://github.com/pingdotgg/t3code/pull/58908)
- [011236d964](https://github.com/pingdotgg/t3code/commit/011236d964f9ccaac0fcc6415885d383b93aae3c) fix(server): preserve equation accents in Word and PowerPoint text [#58971](https://github.com/pingdotgg/t3code/pull/58971)
- [8514e45b25](https://github.com/pingdotgg/t3code/commit/8514e45b257ffa39ee6d78a6eb1af4f1bd829870) fix(server): keep separate SVG labels distinct in EPUB attachment text [#58984](https://github.com/pingdotgg/t3code/pull/58984)
- [3ebb719383](https://github.com/pingdotgg/t3code/commit/3ebb7193832f95cc690ccea19bdbbe94b0b8773d) fix(server): usage-limit cancel test no longer misses events that commit before its watch subscribes [#58989](https://github.com/pingdotgg/t3code/pull/58989)
- [18b5412706](https://github.com/pingdotgg/t3code/commit/18b54127068faf0d235e7df4ee9c640ebd3840c8) fix(server): preserve operator limits in EPUB equations [#58994](https://github.com/pingdotgg/t3code/pull/58994)
- [d79d8e93f3](https://github.com/pingdotgg/t3code/commit/d79d8e93f32996f6c5fc4f9e6c1780609230f58d) fix(server): reset PR watch rebase state when a push starts recomputing merge status [#58983](https://github.com/pingdotgg/t3code/pull/58983)
