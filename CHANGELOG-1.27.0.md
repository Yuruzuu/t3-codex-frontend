# v1.27.0 · Nightly 6600 → 6614

- Based on [Nightly 6614](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261222.6614).
- Animated thinking rows follow the latest completed heading, even in long responses or while a tool runs.
- If the default machine cannot run a new thread, T3 can choose a connected machine with a ready provider. Model and folder searches now find accented names when you type without accents.
- File previews show saved SVG diagrams in notebooks, equations in Word documents and hatch patterns in PowerPoint slides.
- The compact composer still opens **Favorites** first when compatible favorites exist. The manual **Check for updates** button, slash-command highlighting, per-turn diffs and rewind controls are preserved.

## Other changes

- The matching desktop and server builds support direct connections over LAN or Tailscale. Messages start faster in long threads, and Claude’s development servers keep running through compaction and Tab suggestions.
- On Windows, minimized windows reopen on their previous monitor. The desktop updater pauses background downloads on metered connections.
- Add provider lists registry agents even when their runner is missing. Azure DevOps merge and auto-merge options reflect the target branch policy.
- The server extracts SmartArt text from Word and PowerPoint attachments. Dictation warns when the microphone is already muted.
- Thread search, label pickers and the command palette handle right-to-left text more consistently. Thread group lines keep a uniform thickness at fractional zoom.

All 72 upstream commits are listed once. The ZIP contains the web build. Server, desktop, CLI and mobile changes require their respective updates.

## Web application and tests (23)

- [6aaa08a8fb](https://github.com/pingdotgg/t3code/commit/6aaa08a8fb9e4bf9f6818975a238a64a5aff6ae1) fix(web): Word equations and PowerPoint hatching show properly in file previews [#62882](https://github.com/pingdotgg/t3code/pull/62882)
- [b755b7b3f5](https://github.com/pingdotgg/t3code/commit/b755b7b3f5b19d57659c963b348c6407fc560de1) fix(web,mobile): mostly right-to-left label descriptions read right to left in label pickers [#62866](https://github.com/pingdotgg/t3code/pull/62866)
- [caa2dad49e](https://github.com/pingdotgg/t3code/commit/caa2dad49e878e67fa3beab16734d8b520b4c785) fix(web): provider model filtering finds names typed without accents [#62719](https://github.com/pingdotgg/t3code/pull/62719)
- [8f67db2c2c](https://github.com/pingdotgg/t3code/commit/8f67db2c2cbb038529c31faf5eff10db4deef9d1) fix(web): paged pull request file count uses the right noun form in Russian and Polish [#62864](https://github.com/pingdotgg/t3code/pull/62864)
- [2ffdd162c0](https://github.com/pingdotgg/t3code/commit/2ffdd162c01380632ae2cba914f1811ef92d7f47) fix(web): command palette rows keep their prefix before a right-to-left name [#62873](https://github.com/pingdotgg/t3code/pull/62873)
- [d880bd60f5](https://github.com/pingdotgg/t3code/commit/d880bd60f5b165c64abae5ea4e8fe8def9df94f0) refactor(terminal-ghostty): drop link rules that only fit one tool [#62871](https://github.com/pingdotgg/t3code/pull/62871)
- [ce5940ef3e](https://github.com/pingdotgg/t3code/commit/ce5940ef3e6ec1f07e2dfb0c9a7519f20d898229) fix(web): EPUB chapter titles keep a binomial's two numbers apart [#62846](https://github.com/pingdotgg/t3code/pull/62846)
- [0c85e7fd34](https://github.com/pingdotgg/t3code/commit/0c85e7fd348404b085454b1660986ef4d57e2266) fix(web): notebook previews draw saved SVG diagrams and figures [#62685](https://github.com/pingdotgg/t3code/pull/62685)
- [8c32c7b9bd](https://github.com/pingdotgg/t3code/commit/8c32c7b9bd910e89405fc0a426e8de130c60ab55) fix(client-runtime): live thought preview follows the latest heading [#62774](https://github.com/pingdotgg/t3code/pull/62774)
- [c44c3cf16a](https://github.com/pingdotgg/t3code/commit/c44c3cf16a29410c617dff795030f3e52715508e) fix(clients): new threads open on a machine with a usable provider [#62732](https://github.com/pingdotgg/t3code/pull/62732)
- [aa8f53cd7e](https://github.com/pingdotgg/t3code/commit/aa8f53cd7edd262eb5af118dc2b800cd3753c8fe) fix(web): show route file names like `[slug]/page.tsx` in chat code block headers [#62666](https://github.com/pingdotgg/t3code/pull/62666)
- [2c78c48f54](https://github.com/pingdotgg/t3code/commit/2c78c48f5403d2d67f31a49f709aabccf0c290b7) fix(terminal-ghostty): link webpack errors that carry an error code to their line [#62655](https://github.com/pingdotgg/t3code/pull/62655)
- [5c265eea17](https://github.com/pingdotgg/t3code/commit/5c265eea17e3e42a471f0f33083a0139c19811c8) fix(connect): your devices connect over LAN and Tailscale without any setup [#62720](https://github.com/pingdotgg/t3code/pull/62720)
- [34882ba7d0](https://github.com/pingdotgg/t3code/commit/34882ba7d07f0d0f3d07267d660466efedb4b233) fix(terminal-ghostty): open spaced paths that follow a parenthesised note [#62696](https://github.com/pingdotgg/t3code/pull/62696)
- [31ac790196](https://github.com/pingdotgg/t3code/commit/31ac790196f926a1f63f3b2dbcc9718b44658850) fix(web): thread group lines keep one thickness at fractional zoom [#62638](https://github.com/pingdotgg/t3code/pull/62638)
- [940e9fbf54](https://github.com/pingdotgg/t3code/commit/940e9fbf5483b6481622ccd3d7346f3ad94878b1) fix(web): settings search finds Opening threads by its section title [#62639](https://github.com/pingdotgg/t3code/pull/62639)
- [0283c42bdf](https://github.com/pingdotgg/t3code/commit/0283c42bdfb5a1d675c86241dff30e1e4f50cccf) fix(web): preserve RTL reading order in thread search results [#48223](https://github.com/pingdotgg/t3code/pull/48223)
- [8c3abb859b](https://github.com/pingdotgg/t3code/commit/8c3abb859bcdcca69aeb9da72c2d234f43333da9) fix(server): preserve RTF line breaks when table properties follow the text [#62569](https://github.com/pingdotgg/t3code/pull/62569)
- [11a46f02b5](https://github.com/pingdotgg/t3code/commit/11a46f02b56a10a6474a6964187438bc8cd16410) fix(web): right-to-left text reads in order by default [#62568](https://github.com/pingdotgg/t3code/pull/62568)
- [857c1f11e9](https://github.com/pingdotgg/t3code/commit/857c1f11e906b02d490d63b99e3ca11ba36f94d6) fix(web): EPUB chapter titles no longer show gaps inside raised or lowered numbers [#62618](https://github.com/pingdotgg/t3code/pull/62618)
- [03dad8e8c2](https://github.com/pingdotgg/t3code/commit/03dad8e8c2d570cf01ee49e7391584e4368a26e0) fix(shared): keep a details summary in the rich text copy [#62349](https://github.com/pingdotgg/t3code/pull/62349)
- [2623dbd0db](https://github.com/pingdotgg/t3code/commit/2623dbd0db00159e7a35cfc05083456140dd3a5b) fix(web): dictation reports a mic that is already muted when recording starts [#62609](https://github.com/pingdotgg/t3code/pull/62609)
- [d542563275](https://github.com/pingdotgg/t3code/commit/d542563275e8b0e01c6d253de3405c503846e0f5) fix(shared): read aloud highlights the right word after table cells, line breaks and links [#62505](https://github.com/pingdotgg/t3code/pull/62505)

## Shared packages and tooling without web changes (17)

- [6064eee725](https://github.com/pingdotgg/t3code/commit/6064eee725b89448cdd7916b81de731dde33a1d8) fix(server): t3 doctor restarts the service when its terminal closes [#62867](https://github.com/pingdotgg/t3code/pull/62867)
- [ec15386e3a](https://github.com/pingdotgg/t3code/commit/ec15386e3acedaaffedfe271ba5e939a188c6390) fix(web): folder browse finds names typed without accents [#62723](https://github.com/pingdotgg/t3code/pull/62723)
- [8a79f7582c](https://github.com/pingdotgg/t3code/commit/8a79f7582c8bb78b9a095d214b2f0148ecaac2ea) fix(cursor): discover ancestor skills up to the Git root [#62722](https://github.com/pingdotgg/t3code/pull/62722)
- [c8b2dae88a](https://github.com/pingdotgg/t3code/commit/c8b2dae88a696f37ce72a8442de6c949ea54e01b) fix(shared): count Rust tests.rs modules as tests in diffs [#62689](https://github.com/pingdotgg/t3code/pull/62689)
- [bc3610ed29](https://github.com/pingdotgg/t3code/commit/bc3610ed293fbf0e8360137b36e4aa99f900716b) fix(scripts): mobile benchmarks wait for the server to finish starting [#62460](https://github.com/pingdotgg/t3code/pull/62460)
- [14b78cada2](https://github.com/pingdotgg/t3code/commit/14b78cada2d6aafcfd0c1d64904655839499c854) fix(azure-devops): pull requests merge with the types the branch policy allows [#62806](https://github.com/pingdotgg/t3code/pull/62806)
- [b1146eb97c](https://github.com/pingdotgg/t3code/commit/b1146eb97c9d5a70b0105d4e717c6384bf0510c3) fix(shared): keep Send button hover readable on imported VS Code themes [#62677](https://github.com/pingdotgg/t3code/pull/62677)
- [3700a24c42](https://github.com/pingdotgg/t3code/commit/3700a24c42424ec980518e561fc58584024f6093) fix(shared): ignore footnote syntax inside Markdown image alt text [#62667](https://github.com/pingdotgg/t3code/pull/62667)
- [eec38283f8](https://github.com/pingdotgg/t3code/commit/eec38283f8e91170c0e6283e17e561664b1b93f0) fix(shared): message search finds two-character words in decomposed kana [#62657](https://github.com/pingdotgg/t3code/pull/62657)
- [19fcd0ed0b](https://github.com/pingdotgg/t3code/commit/19fcd0ed0beb35b232385b0c47b51dfec141c4fe) fix(acp-registry): list registry agents whose npm or uv runner is missing [#62643](https://github.com/pingdotgg/t3code/pull/62643)
- [90c16cee02](https://github.com/pingdotgg/t3code/commit/90c16cee028ef5d498073b8b7fcb5120f53af2df) fix(cursor): turns no longer repeat a finished answer until Stop [#62651](https://github.com/pingdotgg/t3code/pull/62651)
- [cdaa4e3e17](https://github.com/pingdotgg/t3code/commit/cdaa4e3e17b140302b4ce2b8220ddcecb27c945e) fix(desktop): detect Linux low power mode for host telemetry [#62557](https://github.com/pingdotgg/t3code/pull/62557)
- [54ecf18e3d](https://github.com/pingdotgg/t3code/commit/54ecf18e3dd80cd6916ff5f1c8b5735261557c70) fix(forgejo): render emoji shortcodes in pull request comments and descriptions [#62620](https://github.com/pingdotgg/t3code/pull/62620)
- [3543a8a436](https://github.com/pingdotgg/t3code/commit/3543a8a4362a0072be1a5eeeba6d5207f5f6ccc4) fix(shared): Find in Thread matches a dotted capital I stored as two characters [#62635](https://github.com/pingdotgg/t3code/pull/62635)
- [e6bedfe69d](https://github.com/pingdotgg/t3code/commit/e6bedfe69d82ce65cf82671a7a226bae7327cb7c) perf(mobile-nitro): minute ticks no longer refresh every Home thread row [#62217](https://github.com/pingdotgg/t3code/pull/62217)
- [3afe831ee3](https://github.com/pingdotgg/t3code/commit/3afe831ee38983a7d0b274a099c6d159d169eb35) fix(server): refreshing no longer looks up versions for disabled providers [#62591](https://github.com/pingdotgg/t3code/pull/62591)
- [3eb0d1f974](https://github.com/pingdotgg/t3code/commit/3eb0d1f974ce4cecf1fd99241f8527ad396dc42d) fix(shared): preserve JSX and custom element names in attached code [#62578](https://github.com/pingdotgg/t3code/pull/62578)

## Other upstream changes (32)

- [e5de248689](https://github.com/pingdotgg/t3code/commit/e5de24868934f335f1857b00bcbe1cf544199680) fix(server): the Settled shelf no longer counts hidden workflow steps [#62716](https://github.com/pingdotgg/t3code/pull/62716)
- [580b410f37](https://github.com/pingdotgg/t3code/commit/580b410f3785acec503cdcae80573d2ec8317069) fix(mobile-nitro): HTML renders no longer crash the app under Material You [#62704](https://github.com/pingdotgg/t3code/pull/62704)
- [fadb184762](https://github.com/pingdotgg/t3code/commit/fadb18476218cbc5b8c9d9b9cf0d0000accdb1ae) fix(server): allow messages after moving a thread with a failed worktree [#62701](https://github.com/pingdotgg/t3code/pull/62701)
- [46506b0893](https://github.com/pingdotgg/t3code/commit/46506b089366d8d838b339708ecf79e67ff7cbef) perf(server): background fetches that move no refs no longer reset status polling [#62247](https://github.com/pingdotgg/t3code/pull/62247)
- [d6b131ec64](https://github.com/pingdotgg/t3code/commit/d6b131ec643e9c9268874c0c5dc7193cad6b1687) fix(server): keep SmartArt text in Word and PowerPoint attachments [#62683](https://github.com/pingdotgg/t3code/pull/62683)
- [22e0cb8046](https://github.com/pingdotgg/t3code/commit/22e0cb8046b1c3c3a09f8c0354f3e0692f49c1cc) perf(server): queued messages start without rereading a long thread's runs [#62802](https://github.com/pingdotgg/t3code/pull/62802)
- [a6acf1510b](https://github.com/pingdotgg/t3code/commit/a6acf1510b8e206b4f8ad5eabcb8061829e1a830) perf(server): idle compaction check no longer walks every turn item [#62773](https://github.com/pingdotgg/t3code/pull/62773)
- [05b5721bc2](https://github.com/pingdotgg/t3code/commit/05b5721bc28676f9867bba9fc8793f0e2c836ba5) perf(server): steers and goal checks no longer read a thread's whole history [#62775](https://github.com/pingdotgg/t3code/pull/62775)
- [2feec9a0c0](https://github.com/pingdotgg/t3code/commit/2feec9a0c0c7cb99395892aa4fa8d5a5319f046f) perf(server): batch ACP session listing ownership and shell lookups [#62670](https://github.com/pingdotgg/t3code/pull/62670)
- [92ad0e69fd](https://github.com/pingdotgg/t3code/commit/92ad0e69fd5b585be3c54539e54649e816b3b215) perf(server): storage cleanup finds deleted threads through an index [#62764](https://github.com/pingdotgg/t3code/pull/62764)
- [eb6ef8a562](https://github.com/pingdotgg/t3code/commit/eb6ef8a5627118b0462f3e554177817d77c6066f) fix(server): keep checkpoint index in sync with unpopulated submodule bumps [#62671](https://github.com/pingdotgg/t3code/pull/62671)
- [19aad4eca2](https://github.com/pingdotgg/t3code/commit/19aad4eca2274fe67f52822ee7112d3a1d5ab9c8) perf(server): t3_thread_send no longer reads every past provider turn [#62759](https://github.com/pingdotgg/t3code/pull/62759)
- [ae3f14f27c](https://github.com/pingdotgg/t3code/commit/ae3f14f27c84505a49d90210f9a8c6c8af484691) fix(desktop): updates stop downloading in the background on metered connections [#60533](https://github.com/pingdotgg/t3code/pull/60533)
- [178eae8f07](https://github.com/pingdotgg/t3code/commit/178eae8f07b5b40f8243873bbdf18ebc3f0bd19e) perf(mobile): stop idle thread arrangement frames [#62652](https://github.com/pingdotgg/t3code/pull/62652)
- [58bc331d9d](https://github.com/pingdotgg/t3code/commit/58bc331d9de49cf427bc391fc807abc078efef2d) fix(claude): compaction and Tab suggestions no longer stop the agent's dev servers [#62607](https://github.com/pingdotgg/t3code/pull/62607)
- [5367637c20](https://github.com/pingdotgg/t3code/commit/5367637c204d7ac51f0f0dc64a3609ae1be48af3) revert(server): messages no longer wait for a folder snapshot (#61232, #61457) [#62672](https://github.com/pingdotgg/t3code/pull/62672)
- [f98e3e58dd](https://github.com/pingdotgg/t3code/commit/f98e3e58ddefe0e6850a2a5dec563f3b07acf94c) perf(server): sending to a thread no longer checks every finished delegated task [#62669](https://github.com/pingdotgg/t3code/pull/62669)
- [f40ecbe89c](https://github.com/pingdotgg/t3code/commit/f40ecbe89c613a739d1a32bdde43dc8434186885) fix(mobile-nitro): disarm ConfirmRow when disabled [#62613](https://github.com/pingdotgg/t3code/pull/62613)
- [70cb0d701a](https://github.com/pingdotgg/t3code/commit/70cb0d701a57e626635054b5ea1bb5f4a0464084) fix(server): keep Wingdings check boxes and ticks in DOCX attachment text [#62631](https://github.com/pingdotgg/t3code/pull/62631)
- [08b1b9986d](https://github.com/pingdotgg/t3code/commit/08b1b9986d6426f17d224fdc1e675b9674c2a550) fix(server): preserve completed parent run status when settling delegated completions [#62630](https://github.com/pingdotgg/t3code/pull/62630)
- [5d4647a0de](https://github.com/pingdotgg/t3code/commit/5d4647a0de9de93b8dfd881fb66b0f74339b9b8a) fix(mobile-nitro): Android 8 and 9 no longer crash when a dialog has a text field [#62602](https://github.com/pingdotgg/t3code/pull/62602)
- [5f4335e726](https://github.com/pingdotgg/t3code/commit/5f4335e72670e86e5cf657d33b69a312935461b3) fix(server): PowerPoint text decodes Symbol characters when the font is inherited [#62623](https://github.com/pingdotgg/t3code/pull/62623)
- [90d5cf0ab8](https://github.com/pingdotgg/t3code/commit/90d5cf0ab8f239835093af3803aaef9ec1834703) fix(server): macOS launchd service install and restart from inside T3 no longer leave the service stopped [#62333](https://github.com/pingdotgg/t3code/pull/62333)
- [940dc6b5b3](https://github.com/pingdotgg/t3code/commit/940dc6b5b3dba7af8973a2a19a341f63099e6a62) fix(server): keep raised and lowered Symbol font digits in attachment text [#62636](https://github.com/pingdotgg/t3code/pull/62636)
- [bbe4e2e16f](https://github.com/pingdotgg/t3code/commit/bbe4e2e16f4d694546dd6b329cdbf44523577099) fix(server): a new Claude waits until the old one of its conversation has exited [#62600](https://github.com/pingdotgg/t3code/pull/62600)
- [9b7e660fe1](https://github.com/pingdotgg/t3code/commit/9b7e660fe130801d0498ff0ebb9bdf129e7ce0e9) fix(server): PR watches skip Codex review progress without findings [#62603](https://github.com/pingdotgg/t3code/pull/62603)
- [0e6d4946ef](https://github.com/pingdotgg/t3code/commit/0e6d4946ef5180eb46f222b31e3c1130f6fa6acf) fix(server): HTML renders keep image tags as text in a self-closed textarea inside SVG [#62624](https://github.com/pingdotgg/t3code/pull/62624)
- [ad93931a6e](https://github.com/pingdotgg/t3code/commit/ad93931a6e4e5b08b475045a3e5c2af9d57f144d) fix(server): find fork PRs when the remote name starts with refs/remotes/ [#62549](https://github.com/pingdotgg/t3code/pull/62549)
- [ef91a3471a](https://github.com/pingdotgg/t3code/commit/ef91a3471aaf4ccae85f694a77b435998750e911) fix(server): keep task list checkboxes in ODT attachment text [#62586](https://github.com/pingdotgg/t3code/pull/62586)
- [c227f08438](https://github.com/pingdotgg/t3code/commit/c227f08438bd9d1ac7eb06267eb8260e9e10f3d9) fix(server): t3_theme_read says none when no theme is published [#62589](https://github.com/pingdotgg/t3code/pull/62589)
- [e64c9c4be9](https://github.com/pingdotgg/t3code/commit/e64c9c4be9981c4e1e6eb3adad94b2bb8ae53264) fix(desktop): restoring a minimized Windows window stays on its previous display [#62539](https://github.com/pingdotgg/t3code/pull/62539)
- [2de08ea3d5](https://github.com/pingdotgg/t3code/commit/2de08ea3d59335ca32245cb51bab5e19b6a70802) fix(server): turn starts stay fast in threads with old delegated results [#62590](https://github.com/pingdotgg/t3code/pull/62590)
