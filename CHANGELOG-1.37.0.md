# v1.37.0 · Nightly 6885 → 6898

- Updated to [Nightly 6898](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6898).
- The Diff panel keeps refreshing while an agent runs quick commands and stays on the repository you selected. Large diffs open faster when whitespace changes are hidden.
- **Edit from here** sends edited messages immediately while a background command runs. Antigravity messages sent while a turn ends remain visible.
- Agent commands that read standard input no longer hang. Windows reverts protect unrelated files reached through directory junctions.
- The Favorites-first picker, compact composer, task drawer, live working pill, animated traces, per-turn diffs, usage tiles and manual update button carry forward.

## Other changes

- File previews show the final lines with word wrap off. Markdown Find refreshes when host link settings load, begins on an in-view Mermaid diagram and finds matches inside collapsed details.
- EPUB previews show Cairo SVG letters correctly. PDF Find displays loading while typing, clears stale errors and retains its text cache.
- A long-thread message no longer jumps to the top. Shift+Enter before a checked task leaves the task checked.
- The font picker keeps the selected font highlighted after a search. Picture-in-picture video continues across browser tabs.
- CSV and TSV cells copy with their rows and columns intact. The command palette runs typed commands with Enter.

## With the matching desktop and server

- Forked conversations preserve their visible text when moved to another machine.
- Paused temporary worktrees stay protected. Branch switching reports when its worktree folder is gone.
- Claude compaction can be reverted while keeping the compacted state. OpenCode subagents can be opened after starting when the turn has ended.
- Antigravity and provider background work clean up correctly, and delegated waits skip settled tasks and idle provider threads.

All [60 upstream commits](https://github.com/pingdotgg/t3code/compare/8f88ab7b7c497713360bb7b6cd888e9d49809b8a...3d592c3f6405fc5fd3e51c00d76ab255c98f9fb2) appear once below. The ZIP contains the web build. Server, desktop, CLI and mobile changes require their respective updates.

## Web application and tests (22)

- [8f546ee4f4](https://github.com/pingdotgg/t3code/commit/8f546ee4f4e850070ab937a5d10c0401adf80ca0) fix(web): font picker keeps the selected font highlighted after a search [#66856](https://github.com/pingdotgg/t3code/pull/66856)
- [ab6808b817](https://github.com/pingdotgg/t3code/commit/ab6808b8172dc3efe0112e3be959538b7f68c7e1) fix(web): keep pasted code blocks intact in list items [#66876](https://github.com/pingdotgg/t3code/pull/66876)
- [d162f3e2f8](https://github.com/pingdotgg/t3code/commit/d162f3e2f81cc0235a16e57f613b007472dfbdfc) perf(web): skip thread relationship updates for tool-only changes [#66868](https://github.com/pingdotgg/t3code/pull/66868)
- [3633144be6](https://github.com/pingdotgg/t3code/commit/3633144be6d6d7f26581b35a65e9de26253f776e) fix(web): keep the Diff panel on the repository you choose [#66875](https://github.com/pingdotgg/t3code/pull/66875)
- [55a03f783f](https://github.com/pingdotgg/t3code/commit/55a03f783fc8fa3774a084b09d1bd934b83cc3fa) fix(composer): [Bug Hunter] preserve context lines after indented changes in pasted diffs [#66840](https://github.com/pingdotgg/t3code/pull/66840)
- [7eb1069367](https://github.com/pingdotgg/t3code/commit/7eb106936743312df737b3432aed5a712f9e62d8) fix(web): Space and arrow keys control a fullscreen video [#67190](https://github.com/pingdotgg/t3code/pull/67190)
- [815335704c](https://github.com/pingdotgg/t3code/commit/815335704c2feec98ee11f2be8a86c5b55f37aa5) fix(web): Option+Space on macOS works as a shortcut [#67220](https://github.com/pingdotgg/t3code/pull/67220)
- [702b88ef4b](https://github.com/pingdotgg/t3code/commit/702b88ef4b6d683b65f6633e8b0a9a63cff164f8) fix(web): Shift+Enter before a ticked task no longer unticks it [#66919](https://github.com/pingdotgg/t3code/pull/66919)
- [f166243622](https://github.com/pingdotgg/t3code/commit/f1662436223228309529c5bfec697b3137fa9255) fix(web): a message sent in a long thread no longer jumps to the top [#67245](https://github.com/pingdotgg/t3code/pull/67245)
- [ba65b670c3](https://github.com/pingdotgg/t3code/commit/ba65b670c3a2614e3e55f1bd78a295c92eca32c2) fix(clients): the Diff panel keeps up while an agent runs quick commands [#66910](https://github.com/pingdotgg/t3code/pull/66910)
- [5e3d95f452](https://github.com/pingdotgg/t3code/commit/5e3d95f452c6117e1bfee0d60d48f93258be0c40) fix(web): PDF Find shows Loading while typing, clears stale error matches, and keeps its text cache open [#66970](https://github.com/pingdotgg/t3code/pull/66970)
- [2a1dba77ec](https://github.com/pingdotgg/t3code/commit/2a1dba77ec0702a6501e0a125aabad284d2c2b79) fix(web): Read Aloud uses the chosen system voice from the first press [#67259](https://github.com/pingdotgg/t3code/pull/67259)
- [266516981f](https://github.com/pingdotgg/t3code/commit/266516981f565e222208f8f4d743c73c6bb5d3fd) fix(clients): remapped built-in file icons keep their colors [#66979](https://github.com/pingdotgg/t3code/pull/66979)
- [0595d99f49](https://github.com/pingdotgg/t3code/commit/0595d99f4994fca1cd583aad0eb4ea701d6f86d0) fix(test): preview cancel tests no longer flake when the request starts late [#67171](https://github.com/pingdotgg/t3code/pull/67171)
- [ee34ce54be](https://github.com/pingdotgg/t3code/commit/ee34ce54bea70e16b2c8a7894e03f9f24e186f99) fix(web): Markdown Find starts on in-view Mermaid and collapsed details matches [#66973](https://github.com/pingdotgg/t3code/pull/66973)
- [ec58ee7c37](https://github.com/pingdotgg/t3code/commit/ec58ee7c3785c2831f1346747f923f7217ee3d36) fix(clients): a thread titled with your search comes before messages that mention it [#67290](https://github.com/pingdotgg/t3code/pull/67290)
- [75202c88d1](https://github.com/pingdotgg/t3code/commit/75202c88d1d2d232810896ededb55d8cad45c0df) perf(web): large diffs open faster with whitespace changes hidden [#66987](https://github.com/pingdotgg/t3code/pull/66987)
- [783ff2472d](https://github.com/pingdotgg/t3code/commit/783ff2472d2dfb19c86dac989c8086d62eebbf9d) perf(web): typing in drafts with shell variables or math no longer parses every formula's SVG [#66924](https://github.com/pingdotgg/t3code/pull/66924)
- [67a2bf528c](https://github.com/pingdotgg/t3code/commit/67a2bf528ca453181a0af5e7edc0864aee3729ad) fix(web): keep terminal drawer state saved by other browser tabs [#66958](https://github.com/pingdotgg/t3code/pull/66958)
- [52dbe3421e](https://github.com/pingdotgg/t3code/commit/52dbe3421eb907914e4b698a13472f81952ea885) fix(web): announce a side chat result that landed while disconnected [#67305](https://github.com/pingdotgg/t3code/pull/67305)
- [4287487bdc](https://github.com/pingdotgg/t3code/commit/4287487bdc5c3ad6407ffa732b15ec34afd38ad2) fix(web): refresh Markdown Find results when host link settings load [#66976](https://github.com/pingdotgg/t3code/pull/66976)
- [3d592c3f64](https://github.com/pingdotgg/t3code/commit/3d592c3f6405fc5fd3e51c00d76ab255c98f9fb2) fix(web): EPUB previews show the letters in Cairo SVG figures [#67018](https://github.com/pingdotgg/t3code/pull/67018)

## Shared packages, tooling and dependencies (25)

- [089d27e2fc](https://github.com/pingdotgg/t3code/commit/089d27e2fcca2ee0b73716728d0a1d9a0df2bb78) fix(antigravity): a message sent as a turn ends is no longer lost [#66833](https://github.com/pingdotgg/t3code/pull/66833)
- [d33da52cba](https://github.com/pingdotgg/t3code/commit/d33da52cba3cf34bbf74132bd3a79c1c3c63cc24) fix(server): switching to a branch says when its worktree folder is gone [#66837](https://github.com/pingdotgg/t3code/pull/66837)
- [b042d63dae](https://github.com/pingdotgg/t3code/commit/b042d63dae7f9a057592232377feda0ff25bc321) fix(shared): count Markdown in specs folders as docs in diffs [#66811](https://github.com/pingdotgg/t3code/pull/66811)
- [1aaaadc9a6](https://github.com/pingdotgg/t3code/commit/1aaaadc9a6deb183f7738d3d7d7f782814eebf0c) fix(github): show required checks that have not reported yet [#67143](https://github.com/pingdotgg/t3code/pull/67143)
- [f88419e004](https://github.com/pingdotgg/t3code/commit/f88419e00457beb5897f5b6747e23e9b428eb0de) fix(install): install.sh picks the newest release from minified GitHub JSON [#66859](https://github.com/pingdotgg/t3code/pull/66859)
- [b16773e682](https://github.com/pingdotgg/t3code/commit/b16773e682ba4e724caaaf806d060aa6bdf12015) fix(acp): edited messages send after a rewind while a background command runs [#67160](https://github.com/pingdotgg/t3code/pull/67160)
- [063555e85c](https://github.com/pingdotgg/t3code/commit/063555e85ce5d3d890605963195c017486258543) fix(opencode): Stop also ends background work launched while it lands [#66842](https://github.com/pingdotgg/t3code/pull/66842)
- [4c537eb70b](https://github.com/pingdotgg/t3code/commit/4c537eb70b34db5523564722bc7b12cd1b67eb2f) fix(mobile): preserve replies typed during draft restoration [#66916](https://github.com/pingdotgg/t3code/pull/66916)
- [e4e601e684](https://github.com/pingdotgg/t3code/commit/e4e601e6842de4b2a583edfd236ad7bbc50eb10a) fix(forgejo): a pasted README heading link clones the repository [#66909](https://github.com/pingdotgg/t3code/pull/66909)
- [f7fb7a026d](https://github.com/pingdotgg/t3code/commit/f7fb7a026de6a653dddcfd2c60531bda51281420) fix(shared): strip leading Windows dot segments in file link targets [#66853](https://github.com/pingdotgg/t3code/pull/66853)
- [a23a9659a5](https://github.com/pingdotgg/t3code/commit/a23a9659a58f14fdc5c13757305a027eec55141b) fix(shared): count Perl t/*.t files as tests in diffs [#66935](https://github.com/pingdotgg/t3code/pull/66935)
- [c2d370b457](https://github.com/pingdotgg/t3code/commit/c2d370b4573907da8ab8be464a534bc248e15cf9) fix(shared): count Meson, Conan and Android profile .txt files as code in diffs [#66933](https://github.com/pingdotgg/t3code/pull/66933)
- [4a1bb8c7df](https://github.com/pingdotgg/t3code/commit/4a1bb8c7df6c87397025634b72f4b400134b70b1) fix(shared): count Yarn's own committed files as generated in diffs [#66929](https://github.com/pingdotgg/t3code/pull/66929)
- [6c58c15b00](https://github.com/pingdotgg/t3code/commit/6c58c15b007ad56e7ef44357cc4379a471fed904) fix(shared): count Gradle's dependency checksums and Android lint baselines as generated in diffs [#66930](https://github.com/pingdotgg/t3code/pull/66930)
- [ff811f6237](https://github.com/pingdotgg/t3code/commit/ff811f62375dd77f3665d125020e74f11742cf0a) fix(github): clone the repository from pasted stargazer and watcher links [#66925](https://github.com/pingdotgg/t3code/pull/66925)
- [f479a00c36](https://github.com/pingdotgg/t3code/commit/f479a00c36c8fee6d3d9e2f4244631ddc6376f86) fix(shared): count sqlx query metadata as generated in diffs [#66931](https://github.com/pingdotgg/t3code/pull/66931)
- [815e3fdaff](https://github.com/pingdotgg/t3code/commit/815e3fdaff2d6dc15c8418a04d030a5e226e98ff) fix(server): reverting files on Windows no longer deletes files through a junction the turn made [#66901](https://github.com/pingdotgg/t3code/pull/66901)
- [1710147266](https://github.com/pingdotgg/t3code/commit/17101472669ac5870c03115d1e1fccf099753034) fix(forgejo): replies stay in their review conversation and follow its resolved state [#66939](https://github.com/pingdotgg/t3code/pull/66939)
- [84f65e25d6](https://github.com/pingdotgg/t3code/commit/84f65e25d60fa2be6a149007aeff0ac1d624160e) fix(mobile): removing a custom model keeps your other favorites [#67261](https://github.com/pingdotgg/t3code/pull/67261)
- [fb230fa425](https://github.com/pingdotgg/t3code/commit/fb230fa425ef3a065080bdc601bd234de8ab6f6f) fix(copilot): keep sign-in guidance when resuming Auto threads [#66964](https://github.com/pingdotgg/t3code/pull/66964)
- [863aacde62](https://github.com/pingdotgg/t3code/commit/863aacde62436b5d9383a781b4f531c4cb78998e) fix(shared): count integration_test and e2e-tests folders as tests in diffs [#66934](https://github.com/pingdotgg/t3code/pull/66934)
- [f57a389bc1](https://github.com/pingdotgg/t3code/commit/f57a389bc1f5d5661c0ba7ef099fde97b76ce662) fix(acp): let terminal commands that read stdin finish [#67281](https://github.com/pingdotgg/t3code/pull/67281)
- [4203113e35](https://github.com/pingdotgg/t3code/commit/4203113e3578b955481b15cbd09801ef44576a05) fix(mobile): one slow machine no longer holds up everyone else's threads [#66858](https://github.com/pingdotgg/t3code/pull/66858)
- [20bd69230a](https://github.com/pingdotgg/t3code/commit/20bd69230a0189be71c1b5e8ec2d4b1eda135c23) fix(opencode): the agent is told when its background command dies with the OpenCode server [#66961](https://github.com/pingdotgg/t3code/pull/66961)
- [7bf40b41ee](https://github.com/pingdotgg/t3code/commit/7bf40b41eefef8f7f15d6b38824f54346a75ca93) fix(shared): new scheduled tasks keep a hidden default just restored as a custom model [#67300](https://github.com/pingdotgg/t3code/pull/67300)

## Desktop, server, mobile and other changes (13)

- [83a32f0858](https://github.com/pingdotgg/t3code/commit/83a32f08580803a6627efa1a10b3ffdc40e53f66) fix(claude): reverting to a finished /compact keeps the compaction [#66843](https://github.com/pingdotgg/t3code/pull/66843)
- [42c1d0ab70](https://github.com/pingdotgg/t3code/commit/42c1d0ab70afe91798bec3dcad610bc96b0a216e) fix(server): skip renderer reads for preview tool icons [#66872](https://github.com/pingdotgg/t3code/pull/66872)
- [257355f028](https://github.com/pingdotgg/t3code/commit/257355f028a22a8086f97a74ccad988e6953f0df) fix(desktop): a failed update install says why [#66896](https://github.com/pingdotgg/t3code/pull/66896)
- [be686e454f](https://github.com/pingdotgg/t3code/commit/be686e454f21ac164fc843036ee39710a509e55b) fix(mobile): primary-coloured text stays readable in T3 Chat dark [#67178](https://github.com/pingdotgg/t3code/pull/67178)
- [06fa5a2072](https://github.com/pingdotgg/t3code/commit/06fa5a2072bab02fe23ca6a41b96f3f6af110cb7) perf(server): waiting on delegated work skips settled tasks and idle provider threads [#66922](https://github.com/pingdotgg/t3code/pull/66922)
- [70ed1dbc9c](https://github.com/pingdotgg/t3code/commit/70ed1dbc9c568ef22082311d2c18ff7924441c8e) fix(cli): find a project from worktrees of its tracked folders [#66928](https://github.com/pingdotgg/t3code/pull/66928)
- [ca5b8713fa](https://github.com/pingdotgg/t3code/commit/ca5b8713fa9de4ee59509a840237338a124d4547) perf(server): skip private checkpoint refs during Windows status refreshes [#66084](https://github.com/pingdotgg/t3code/pull/66084)
- [fb68ca1786](https://github.com/pingdotgg/t3code/commit/fb68ca17861a54c46271a55c7c97035966e1066f) fix(server): thread moves skip ignored files you stopped tracking [#66941](https://github.com/pingdotgg/t3code/pull/66941)
- [9f4128dd36](https://github.com/pingdotgg/t3code/commit/9f4128dd365bbf058606bf06c9104c3dc0daf72a) fix(server): find symlinks and worktree files from pasted line references [#66926](https://github.com/pingdotgg/t3code/pull/66926)
- [a263641b5a](https://github.com/pingdotgg/t3code/commit/a263641b5a04145f211cf8a0e9af8e3c309b0ffd) fix(server): keep issue numbers at the start of commit messages [#66927](https://github.com/pingdotgg/t3code/pull/66927)
- [a0a80c4911](https://github.com/pingdotgg/t3code/commit/a0a80c4911dea906ad5568e980908c652955c58c) fix(server): delete kept worktree packages when the disk is full [#66957](https://github.com/pingdotgg/t3code/pull/66957)
- [687492c842](https://github.com/pingdotgg/t3code/commit/687492c842d7955eea58f0fef7f34e29f6063429) fix(server): clear finished background work when a provider session closes [#66984](https://github.com/pingdotgg/t3code/pull/66984)
- [9f6598e4f1](https://github.com/pingdotgg/t3code/commit/9f6598e4f136e57cca228cec83577fdc55572282) fix(server): failed Homebrew provider updates show the command that fixes them [#67291](https://github.com/pingdotgg/t3code/pull/67291)
