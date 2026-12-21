# v1.23.0 · Nightly 6546 → 6559

- Based on [Nightly 6559](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261221.6559).
- Choosing `/fork` from the composer menu leaves drafts with attachments or context intact.
- Model search is faster. **Find in Thread** handles long pasted logs more efficiently.
- With the matching server, direct LAN connections now support file attachments up to 2 GiB each. Agents can also find archived threads when you ask about them.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, slash-command highlighting, per-turn diffs and rewind controls are preserved.

## Other changes

- The Welcome screen shows provider sign-in progress. Thread pop-outs hide the unavailable side panel action.
- Theme changes picked up during the first refresh now reach the interface immediately.
- Read Aloud treats bare file paths in prose like file chips. Copied summaries keep their line breaks.
- More terminal links open files with spaces in their paths, including Lua, PHP, C# and MSVC errors.
- RTF previews show the selected value in a drop-down field. TIFF previews preserve 8-bit palette colors.
- With the matching server, branch browsing is faster in repositories with many remote branches. Find in Thread reuses previous work when searching many long replies.
- With the matching desktop update, WSL terminals open your shell instead of immediately exiting.

All 90 upstream commits are listed once. The ZIP contains the web build. Server, desktop, CLI and mobile changes require their respective updates.

## Web application and tests (24)

- [bdca8190c7](https://github.com/pingdotgg/t3code/commit/bdca8190c76068b57a4b614bdbd24cf95c780dca) fix(terminal-ghostty): link spaced Lua script paths in errors and tracebacks [#61622](https://github.com/pingdotgg/t3code/pull/61622)
- [0fe5621259](https://github.com/pingdotgg/t3code/commit/0fe562125990f12d5e1eeffc2c19526fab56a22a) fix(web,mobile): /fork from the composer menu leaves a draft with attachments or context alone [#61673](https://github.com/pingdotgg/t3code/pull/61673)
- [d56b975a14](https://github.com/pingdotgg/t3code/commit/d56b975a149806a7f0ddddb30b3770c399b6d63e) fix(terminal-ghostty): link spaced C#, F#, VB and MSVC compiler error paths [#61601](https://github.com/pingdotgg/t3code/pull/61601)
- [beceee51e2](https://github.com/pingdotgg/t3code/commit/beceee51e2b8e8d5714095913fbc55901c55e875) fix(i18n): Russian fork toast says ответвление, not Git branch [#61667](https://github.com/pingdotgg/t3code/pull/61667)
- [be5a38b797](https://github.com/pingdotgg/t3code/commit/be5a38b797f0912c97f598478cd2f9a637cbdb38) fix(web): first theme subscriber is told when its resync changes the appearance [#61665](https://github.com/pingdotgg/t3code/pull/61665)
- [2ce0dfc3ba](https://github.com/pingdotgg/t3code/commit/2ce0dfc3ba5af72968752da5d9d6b70c230243c9) fix(terminal-ghostty): link the spaced source of Google Test and doctest failures [#61583](https://github.com/pingdotgg/t3code/pull/61583)
- [277fd0ff1b](https://github.com/pingdotgg/t3code/commit/277fd0ff1bdb5c68dc7e95daa30bc5d378e199da) fix(terminal-ghostty): link the spaced script of a dash error [#61573](https://github.com/pingdotgg/t3code/pull/61573)
- [54086c62a5](https://github.com/pingdotgg/t3code/commit/54086c62a5cc831f2787b2455bc0bebb309e9c01) fix(contracts): reject empty or trailing dot segments in webhook filter paths [#61565](https://github.com/pingdotgg/t3code/pull/61565)
- [aa893fc2cc](https://github.com/pingdotgg/t3code/commit/aa893fc2cc3603255e26c1dc2948b5fcc978c47b) fix(web): show provider sign-in progress on the Welcome screen [#61596](https://github.com/pingdotgg/t3code/pull/61596)
- [a32321ec40](https://github.com/pingdotgg/t3code/commit/a32321ec40795bd311363569e5ddd15956bc5277) fix(shared): keep the line break in a copied details summary [#61562](https://github.com/pingdotgg/t3code/pull/61562)
- [30d33dc386](https://github.com/pingdotgg/t3code/commit/30d33dc3860987b5ac5fdc9df3c88cf50ac47a3a) perf(mobile): streaming replies prepare only the open Markdown block [#61586](https://github.com/pingdotgg/t3code/pull/61586)
- [d87c8b5e07](https://github.com/pingdotgg/t3code/commit/d87c8b5e07aa43e5467a75eca6c6cdb1a33042c1) fix(terminal-ghostty): link PHP error scripts in folders with a space [#61532](https://github.com/pingdotgg/t3code/pull/61532)
- [e42ac9a633](https://github.com/pingdotgg/t3code/commit/e42ac9a633209fac768d177918fc61eb55e4915d) fix(terminal-ghostty): link valgrind frame sources in files or folders with a space [#61537](https://github.com/pingdotgg/t3code/pull/61537)
- [2f5ad6d58b](https://github.com/pingdotgg/t3code/commit/2f5ad6d58be64bd13f34345f417545cf8da3b9a9) fix(shared): read bare file paths in prose aloud as file chips [#61559](https://github.com/pingdotgg/t3code/pull/61559)
- [388327cc29](https://github.com/pingdotgg/t3code/commit/388327cc29b9ab6f20f14360e2a13a84035ccab7) fix(terminal-ghostty): link the spaced script of a groovyc error [#61520](https://github.com/pingdotgg/t3code/pull/61520)
- [37c32c8bce](https://github.com/pingdotgg/t3code/commit/37c32c8bce144e5226bb3122a258f944c1acfe23) fix(web): pointer-dragged browser viewport resizes survive prior commit acks [#61507](https://github.com/pingdotgg/t3code/pull/61507)
- [e8a66f3993](https://github.com/pingdotgg/t3code/commit/e8a66f399335c2ce87895217b34278e6c8021f88) fix(terminal-ghostty): link Raku stack frame scripts in folders with a space [#61500](https://github.com/pingdotgg/t3code/pull/61500)
- [d658bfd40f](https://github.com/pingdotgg/t3code/commit/d658bfd40f11a094adbc5fc39a6a0673a0e7ece4) fix(web): RTF preview shows the chosen entry of a drop-down form field [#61529](https://github.com/pingdotgg/t3code/pull/61529)
- [18c8d04f50](https://github.com/pingdotgg/t3code/commit/18c8d04f5087c70d5edc38a0decfb1524e151e01) fix(web): hide the unavailable side panel action in thread pop-outs [#60972](https://github.com/pingdotgg/t3code/pull/60972)
- [33c9e09a29](https://github.com/pingdotgg/t3code/commit/33c9e09a292f6c7b277a4822fd3b028decea4d26) fix(web): preserve colors in 8-bit palette TIFF previews [#61478](https://github.com/pingdotgg/t3code/pull/61478)
- [38e98df10f](https://github.com/pingdotgg/t3code/commit/38e98df10fcb0d9e5d8229fa739301e7dcadfa69) test(web): cover Word position tabs in RTF previews [#61465](https://github.com/pingdotgg/t3code/pull/61465)
- [dcbac32c38](https://github.com/pingdotgg/t3code/commit/dcbac32c3820c2ead3051a7fb35fbf24fb93861f) fix(terminal-ghostty): link the spaced script of a checkbashisms warning [#61445](https://github.com/pingdotgg/t3code/pull/61445)
- [e5bfba75e0](https://github.com/pingdotgg/t3code/commit/e5bfba75e0689352ae1958f7c301e127ffcc04a4) feat(mobile): open a chat file link in the thread's diff on both mobile clients [#61469](https://github.com/pingdotgg/t3code/pull/61469)
- [704a041d1c](https://github.com/pingdotgg/t3code/commit/704a041d1c21f1ff89fe73b244146fc06b82bde5) feat(mobile): pin, settle and snooze a whole thread group [#61472](https://github.com/pingdotgg/t3code/pull/61472)

## Shared packages and tooling without web changes (28)

- [b4b620e144](https://github.com/pingdotgg/t3code/commit/b4b620e1445f8589d65af3269d372353a6230e51) fix(shared): strip internal attachment path lines from displayed question answers [#61639](https://github.com/pingdotgg/t3code/pull/61639)
- [89bf2d468d](https://github.com/pingdotgg/t3code/commit/89bf2d468dffe74bd5fb11ecad053293dc338201) fix(contracts): preserve edge spaces in source control lookup and publish cwd [#61642](https://github.com/pingdotgg/t3code/pull/61642)
- [8bf648c0d4](https://github.com/pingdotgg/t3code/commit/8bf648c0d4b0154cf5611e3e05accf7ecaf03aa5) fix(client-runtime): unstarted threads with deleted providers send with the default [#61581](https://github.com/pingdotgg/t3code/pull/61581)
- [7fea651170](https://github.com/pingdotgg/t3code/commit/7fea651170103728811ac3046ef460d077095af6) fix(shared): notebook previews hide terminal control strings that span lines [#61638](https://github.com/pingdotgg/t3code/pull/61638)
- [c3b39196a7](https://github.com/pingdotgg/t3code/commit/c3b39196a77bf3b4703a608219dff7f3c4b99aa2) fix(shared): search for bare email addresses in the Browser address bar [#61640](https://github.com/pingdotgg/t3code/pull/61640)
- [6ef04dc1ec](https://github.com/pingdotgg/t3code/commit/6ef04dc1ec7e238810fcfde50066faf2f0b7b1a3) perf(server): Branch Picker pages reuse each ref snapshot's visible remote refs [#61577](https://github.com/pingdotgg/t3code/pull/61577)
- [c18d2abb1f](https://github.com/pingdotgg/t3code/commit/c18d2abb1fe3241e29e8f509ab5b574b04f752ff) fix(shared): map macOS US Option+Shift letter glyphs in shortcut matching [#61567](https://github.com/pingdotgg/t3code/pull/61567)
- [13947a5081](https://github.com/pingdotgg/t3code/commit/13947a50817c17028c2c781fb61be31d961f848d) fix(shared): read full stdout when probing Zed version [#61568](https://github.com/pingdotgg/t3code/pull/61568)
- [9655c02e2f](https://github.com/pingdotgg/t3code/commit/9655c02e2f2c35bcdb42883a96d544ec294bd7c1) fix(web): allow attachments up to 2 GiB on direct LAN connections [#61615](https://github.com/pingdotgg/t3code/pull/61615)
- [a824de05e4](https://github.com/pingdotgg/t3code/commit/a824de05e42e47cb4a9cbe109ce4b30976a2446f) fix(forgejo): ignore null entries in requested_reviewers when listing PRs [#61558](https://github.com/pingdotgg/t3code/pull/61558)
- [18a09fd550](https://github.com/pingdotgg/t3code/commit/18a09fd55004b96c8728eb5933b419b68b7a368f) fix(server): only request Tab suggestions for human prompts [#57956](https://github.com/pingdotgg/t3code/pull/57956)
- [c5fe8878af](https://github.com/pingdotgg/t3code/commit/c5fe8878af8013257c4a1e05222fb9c7ba0e19ef) fix(server): deliver a shared remote answer once per parent thread [#60670](https://github.com/pingdotgg/t3code/pull/60670)
- [fef6b219dc](https://github.com/pingdotgg/t3code/commit/fef6b219dcd1b73ca71940d66c54cad7fb59c2db) perf(client-runtime): speed up model picker search with two-phase slot scoring [#61536](https://github.com/pingdotgg/t3code/pull/61536)
- [22ef9e6b79](https://github.com/pingdotgg/t3code/commit/22ef9e6b790392bb79cf8852801457a40df361fa) perf(shared): skip block-opener regexes on plain Markdown prose lines [#61538](https://github.com/pingdotgg/t3code/pull/61538)
- [26e5ffbe11](https://github.com/pingdotgg/t3code/commit/26e5ffbe117349f6ef12443f35acf2ebcf99aa1a) fix(server): provider handoff keeps Read, Grep and MCP tool calls [#61588](https://github.com/pingdotgg/t3code/pull/61588)
- [1affce7817](https://github.com/pingdotgg/t3code/commit/1affce7817780711bc907ac99b3b4e88fd499645) fix(cursor-origin): accept pull request and commit page URLs in repository lookup [#61587](https://github.com/pingdotgg/t3code/pull/61587)
- [79bf7b20af](https://github.com/pingdotgg/t3code/commit/79bf7b20af7f6d35b8f3bb240e99a449e604a880) perf(client-runtime): skip the import matcher on lines that cannot name a module [#61524](https://github.com/pingdotgg/t3code/pull/61524)
- [0a94ef3cb3](https://github.com/pingdotgg/t3code/commit/0a94ef3cb3f49a26f8dca10017c68766ad422b81) fix(provider-core): slow version checks keep their one-minute retry wait [#61509](https://github.com/pingdotgg/t3code/pull/61509)
- [cb6e605b09](https://github.com/pingdotgg/t3code/commit/cb6e605b0982a285b2168004971273eb1e552e98) fix(terminal): keep Windows PowerShell error paths with spaces in one link [#61477](https://github.com/pingdotgg/t3code/pull/61477)
- [869357d157](https://github.com/pingdotgg/t3code/commit/869357d157f8d3fef2373649517b6e6e67ac6b92) fix(source-control): keep pull requests stacked on a reopened branch [#61490](https://github.com/pingdotgg/t3code/pull/61490)
- [be27b27f1d](https://github.com/pingdotgg/t3code/commit/be27b27f1d8339193361f5ea4d119b28097d65e0) fix(shared): clamp relocated review comment diffs and labels to schema limits [#61473](https://github.com/pingdotgg/t3code/pull/61473)
- [6ad912b1c9](https://github.com/pingdotgg/t3code/commit/6ad912b1c9cf0828bf66d0107c6dcc4a8251bdc1) perf(shared): Find in Thread skips Markdown parsing for bracketed logs [#61480](https://github.com/pingdotgg/t3code/pull/61480)
- [0ec93e8f20](https://github.com/pingdotgg/t3code/commit/0ec93e8f2028d06a5ca0c02c50cb2dc6b36d3c05) fix(client-runtime): localize separators in background work lists [#61058](https://github.com/pingdotgg/t3code/pull/61058)
- [e90f32ed31](https://github.com/pingdotgg/t3code/commit/e90f32ed31e3278443d0f8e339c5970f0e7c2957) fix(provider-acp): html_render shows inline when omp calls it through the tool_call proxy [#61492](https://github.com/pingdotgg/t3code/pull/61492)
- [515803e606](https://github.com/pingdotgg/t3code/commit/515803e60633c8d3af97dd44d176a093cefba1d7) feat(server): agents can list archived threads with t3_thread_list [#61511](https://github.com/pingdotgg/t3code/pull/61511)
- [643ff2525f](https://github.com/pingdotgg/t3code/commit/643ff2525fce1bb82f4716e121c91cd2f001277c) fix(fx): show why fx rejected a prompt [#61070](https://github.com/pingdotgg/t3code/pull/61070)
- [88d03ce99a](https://github.com/pingdotgg/t3code/commit/88d03ce99ab6c046341fe31a84290452a3b15b97) test(shared): reproduce Read Aloud skipping line numbers on reference file links [#61456](https://github.com/pingdotgg/t3code/pull/61456)
- [34cb751696](https://github.com/pingdotgg/t3code/commit/34cb7516963c349e74f7b752a6f9a8d2dca37739) fix(shared): link extensionless file paths with #L line anchors [#61454](https://github.com/pingdotgg/t3code/pull/61454)

## Other upstream changes (38)

- [ab8fb2af94](https://github.com/pingdotgg/t3code/commit/ab8fb2af94ca306e2b1d2b4e85c88a617480b870) fix(mobile): secret cards offer providers only when the secretProviders flag is on [#61676](https://github.com/pingdotgg/t3code/pull/61676)
- [d5e481b55b](https://github.com/pingdotgg/t3code/commit/d5e481b55b7659d55e7e9746bfa096bdec154119) fix(server): T3CODE_LOG_LEVEL=debug no longer crashes the server at startup [#61630](https://github.com/pingdotgg/t3code/pull/61630)
- [921bd0efd6](https://github.com/pingdotgg/t3code/commit/921bd0efd6c9f3e89f499e704e0c48b53a79f1cc) fix(claude): threads follow the model Claude Code uses when the organization restricts the pick [#61609](https://github.com/pingdotgg/t3code/pull/61609)
- [b9a1b43f33](https://github.com/pingdotgg/t3code/commit/b9a1b43f33cba442bc2513985578d19809a92004) fix(server): reset host enrollment fast polling on replacement and stop on refusal [#61560](https://github.com/pingdotgg/t3code/pull/61560)
- [5e8c1d23ac](https://github.com/pingdotgg/t3code/commit/5e8c1d23ac55a6ad2239d397ea059b7ef2b2cb9e) perf(server): skip unneeded lookups when linking created pull requests [#61600](https://github.com/pingdotgg/t3code/pull/61600)
- [bad5d26a5b](https://github.com/pingdotgg/t3code/commit/bad5d26a5b49cc001656b09ddd0d75b2fef404d9) fix(server): usage scans treat incomplete zstd transcripts as failed reads [#61682](https://github.com/pingdotgg/t3code/pull/61682)
- [1c7f143cb8](https://github.com/pingdotgg/t3code/commit/1c7f143cb88db9ee241a68aa25efe9649c2b0fcd) fix(cli): follow chained symlinks when detecting the t3 launcher [#61611](https://github.com/pingdotgg/t3code/pull/61611)
- [9528e0d234](https://github.com/pingdotgg/t3code/commit/9528e0d2342a04286a254194fe3db202ea9ba93f) fix(server): failed Claude commands record their exit code [#61672](https://github.com/pingdotgg/t3code/pull/61672)
- [9b13413232](https://github.com/pingdotgg/t3code/commit/9b134132322dd4dac548c12f177f4ba15c7eb0ce) fix(server): usage estimates price a bare model name at its maker's alias_of rate [#61671](https://github.com/pingdotgg/t3code/pull/61671)
- [31726b96a6](https://github.com/pingdotgg/t3code/commit/31726b96a61b4d84ec39889cf48386e87a1fcd37) fix(server): file:/// image URLs inline the decoded path, not a literal %20 sibling [#61669](https://github.com/pingdotgg/t3code/pull/61669)
- [62da8d8e7c](https://github.com/pingdotgg/t3code/commit/62da8d8e7c7ead75e64a65f70585c222a0df8785) fix(server): keep ODT form radio buttons in attachment text [#61570](https://github.com/pingdotgg/t3code/pull/61570)
- [e951d0e8a5](https://github.com/pingdotgg/t3code/commit/e951d0e8a5d864082c8deca6ad2bce1c3992a860) fix(server): a thread attaching to a shared session keeps it from idling out [#61602](https://github.com/pingdotgg/t3code/pull/61602)
- [ae107c3bcf](https://github.com/pingdotgg/t3code/commit/ae107c3bcfa68fe98365708ef4b55fdbde7e1a57) perf(server): look up startless Electron roots by identity key [#61563](https://github.com/pingdotgg/t3code/pull/61563)
- [7fc5165c6d](https://github.com/pingdotgg/t3code/commit/7fc5165c6d9dee7085c6fb10ef2936986cba8310) fix(server): unlinking T3 Connect no longer sends old thread removals to the next link [#61585](https://github.com/pingdotgg/t3code/pull/61585)
- [58edba4035](https://github.com/pingdotgg/t3code/commit/58edba4035879d308fcfb86c13fc1ce45ceb53a6) perf(server): scan git index flags in-process when UNTR or FSMN extensions are present [#61535](https://github.com/pingdotgg/t3code/pull/61535)
- [34bb4ed832](https://github.com/pingdotgg/t3code/commit/34bb4ed8322f4db3086dcf8de2bd9596fd5e129f) fix(server): read the EPUB fallback when a chapter file is missing [#61531](https://github.com/pingdotgg/t3code/pull/61531)
- [84f3cbc994](https://github.com/pingdotgg/t3code/commit/84f3cbc9945ef71e7ebe80c49d548979b87cd914) fix(desktop): capture inline favicons with wrapped base64 or fragments [#61516](https://github.com/pingdotgg/t3code/pull/61516)
- [51da27124d](https://github.com/pingdotgg/t3code/commit/51da27124d3d332ea04ca23f108dc27eb3900640) fix(server): name preview open endpoint in environment API logs and traces [#61517](https://github.com/pingdotgg/t3code/pull/61517)
- [b091fadcc9](https://github.com/pingdotgg/t3code/commit/b091fadcc958327aab9e29db1ed8de4e1e1b0ccb) fix(server): do not cache failed npm release lookups [#61501](https://github.com/pingdotgg/t3code/pull/61501)
- [8b27095803](https://github.com/pingdotgg/t3code/commit/8b27095803be0c7d8bfbeed92c5c4ba9f23a0c4a) perf(server): agent thread searches read only the fields they score [#61493](https://github.com/pingdotgg/t3code/pull/61493)
- [9950cb66e9](https://github.com/pingdotgg/t3code/commit/9950cb66e972a44c61ba609c5a204cb6e194f4e8) fix(server): keep stalled Chrome detection from blocking Claude startup [#60885](https://github.com/pingdotgg/t3code/pull/60885)
- [d327381872](https://github.com/pingdotgg/t3code/commit/d32738187243115a60de3b63b87e1ddea8137b07) perf(cli): skip apt-cache policy probes for single-choice browser library packages [#61459](https://github.com/pingdotgg/t3code/pull/61459)
- [fa1236bb44](https://github.com/pingdotgg/t3code/commit/fa1236bb4447d72c3754595600a6be5bf04ff283) fix(desktop): SnapShot accessibility omits bounds for elements scrolled out of view [#61534](https://github.com/pingdotgg/t3code/pull/61534)
- [9a08a3d00b](https://github.com/pingdotgg/t3code/commit/9a08a3d00b34dce63f639b52858cbc24c015329a) perf(server): use Git's built-in monitor for local status refreshes [#60956](https://github.com/pingdotgg/t3code/pull/60956)
- [68a2567e1b](https://github.com/pingdotgg/t3code/commit/68a2567e1bfc53b85638bfe2d448e0bdd7ee20e5) fix(server): Antigravity usage survives a deleted conversation database [#61526](https://github.com/pingdotgg/t3code/pull/61526)
- [3cb4a58296](https://github.com/pingdotgg/t3code/commit/3cb4a5829601ba998c8efa5ff52668a335803f41) perf(server): Find in Thread reuses long replies' parses past 32 of them [#61495](https://github.com/pingdotgg/t3code/pull/61495)
- [19c44db7b1](https://github.com/pingdotgg/t3code/commit/19c44db7b192572e47893dfbd709fc46126742c6) test(server): reproduce missing ODT form text field value [#61474](https://github.com/pingdotgg/t3code/pull/61474)
- [c5a0f723eb](https://github.com/pingdotgg/t3code/commit/c5a0f723eb2cf61b40fc5e037bd957843dc70c00) fix(mobile): accept suggested prompts with a full-width space [#61129](https://github.com/pingdotgg/t3code/pull/61129)
- [3d45936ba5](https://github.com/pingdotgg/t3code/commit/3d45936ba5e56ecdd420f55c14e6a1cecd4f7c2b) fix(cli): resolve real paths before warning about shadowed Windows launchers [#61464](https://github.com/pingdotgg/t3code/pull/61464)
- [e973890169](https://github.com/pingdotgg/t3code/commit/e9738901692a84a75e7c71d81f64c99a6c1f8c93) feat(server): agents can rename an environment through t3_environment_preferences_update [#61506](https://github.com/pingdotgg/t3code/pull/61506)
- [6b99bc495a](https://github.com/pingdotgg/t3code/commit/6b99bc495a7d7cfddfbddbe977f7f3ea3a5511a7) fix(server): keep fresh scheduled runs moving after a provider error [#61154](https://github.com/pingdotgg/t3code/pull/61154)
- [16f65b9140](https://github.com/pingdotgg/t3code/commit/16f65b914090aaa6cffa45c16d3abec3c7bc1f8d) test(server): reproduce fork PR watch inheriting stopped parent watch state [#61455](https://github.com/pingdotgg/t3code/pull/61455)
- [8fb78d14fe](https://github.com/pingdotgg/t3code/commit/8fb78d14fed389ee122851c15f74992229840e0a) test(server): cover opening turn two diff after initializing Git [#61461](https://github.com/pingdotgg/t3code/pull/61461)
- [45cb089a3d](https://github.com/pingdotgg/t3code/commit/45cb089a3dda1b09bc47b96562904916c586cb87) fix(mobile): parse legacy review comments with the shared fence-aware scanner [#61450](https://github.com/pingdotgg/t3code/pull/61450)
- [642780fefb](https://github.com/pingdotgg/t3code/commit/642780fefbe2b8b5af3cfbbdf2d8b8dd46427aca) fix(desktop): WSL terminals open the user's shell instead of exiting at once [#61421](https://github.com/pingdotgg/t3code/pull/61421)
- [5958330c20](https://github.com/pingdotgg/t3code/commit/5958330c205fa4c319a2d04ec66af958a3335927) fix(server): keep prior edits out of turn diffs in shared worktrees [#61457](https://github.com/pingdotgg/t3code/pull/61457)
- [41526a5f34](https://github.com/pingdotgg/t3code/commit/41526a5f3477bd5aad6534fa2771fc3479b01b69) fix(server): parallel multi-repo worktree renames pick distinct branch names [#61452](https://github.com/pingdotgg/t3code/pull/61452)
- [d7e740de0d](https://github.com/pingdotgg/t3code/commit/d7e740de0d66f2c037ef629693ab65b979148d71) fix(server): reject unguarded cyclic $ref JSON schemas in runOutput instead of overflowing the stack [#61444](https://github.com/pingdotgg/t3code/pull/61444)
