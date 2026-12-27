# v1.35.0 · Nightly 6846 → 6859

- Updated to [Nightly 6859](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6859).
- Find your shared threads and stop sharing them from **Settings → Sharing & access** on each machine.
- **Settings → Labs → Fold background updates** can tuck short subagent and pull request updates under the work duration once a newer answer replaces them. Expand the duration to read them again. This setting starts off and Zen mode ignores it.
- Shift-click selection works across chat history. Failed edits no longer count as changed files, and update checks retry and identify machines that could not check.
- The compact composer, Favorites-first model picker, live working pill, task drawer, animated traces, per-turn file edits, usage tiles and manual update button carry forward. Nightly now includes the same in-app context menu behavior on Windows and Linux.

## Other changes

- In HTML previews, the Cite shortcut follows your selection after clicking in chat. Escape and scrolling dismiss the Cite menu.
- Read Aloud highlights text in popped-out threads. Notebook previews fall back to saved text when a chart image is damaged.
- One mouse wheel notch moves one row in terminal apps. Grok Build replaces Cursor in the editor picker.
- The change that exposed usage limits to agents with permission was reverted in this Nightly. Both commits appear in the history.

## With the matching desktop and server

- Link machines over HTTP on a private LAN. A server restart preserves delegated results that the parent has yet to read.
- With GitHub Copilot, custom models offer their reasoning levels and a failed answer lets background agents finish.
- Claude background summaries handle long turns and ongoing work. Threads blocked on an action can ask for your attention.
- Checkpoints avoid repeatedly storing large changing files. macOS updates relaunch the app even when its label changes.

All [85 upstream commits](https://github.com/pingdotgg/t3code/compare/8ff118a4fd562d6cf56dbee217ed4ff0f3609ca5...e642c1fa8fc2a4ee34376427185afc6b5859538d) appear once below. The ZIP contains the web build. Server, desktop, CLI and mobile changes require their respective updates.

## Web application and tests (27)

- [9d472bc8c7](https://github.com/pingdotgg/t3code/commit/9d472bc8c7b29ad97e394e8d179d03239a069ed0) fix(web): one mouse wheel notch moves one row in terminal apps [#66657](https://github.com/pingdotgg/t3code/pull/66657)
- [21c421c0cd](https://github.com/pingdotgg/t3code/commit/21c421c0cd24dd2641ab004bbd19989fa28216a4) fix(web): settings search finds Unload now in every language [#66128](https://github.com/pingdotgg/t3code/pull/66128)
- [286bb97e13](https://github.com/pingdotgg/t3code/commit/286bb97e135310ecb297694938547b5ed54331a6) fix(desktop): agent screenshots no longer make a hidden window reload everything [#66110](https://github.com/pingdotgg/t3code/pull/66110)
- [5c83aab974](https://github.com/pingdotgg/t3code/commit/5c83aab974c15be95b2d3b5c0464128c733f4010) feat(web): replace Cursor with Grok Build in the editor picker [#66669](https://github.com/pingdotgg/t3code/pull/66669)
- [47044cf42f](https://github.com/pingdotgg/t3code/commit/47044cf42f7903a502ba9c7915fd2d958915154d) fix(web): project filters show the icon set on another checkout [#66723](https://github.com/pingdotgg/t3code/pull/66723)
- [a122eab3b2](https://github.com/pingdotgg/t3code/commit/a122eab3b2d48c7b3ce1162f65063f233b9e0200) fix(web): Read Aloud highlights the spoken text in popped-out threads [#66197](https://github.com/pingdotgg/t3code/pull/66197)
- [3dbb3cfe75](https://github.com/pingdotgg/t3code/commit/3dbb3cfe75b4db425b8bbc4723cf7199cf8c05d0) fix(web): [Bug Hunter] settings search finds Language, Time format and Show usage consumed under Display [#66234](https://github.com/pingdotgg/t3code/pull/66234)
- [fa0ad82bbc](https://github.com/pingdotgg/t3code/commit/fa0ad82bbc8b50dcec93f6699048fa50f9033769) fix(web): tooltips open on hover after their trigger changes element [#66746](https://github.com/pingdotgg/t3code/pull/66746)
- [832d706c49](https://github.com/pingdotgg/t3code/commit/832d706c492296471d40cebe76e3dfc4734b8316) fix(web): notebook previews show saved text when a chart image is damaged [#66241](https://github.com/pingdotgg/t3code/pull/66241)
- [f8cbeddab8](https://github.com/pingdotgg/t3code/commit/f8cbeddab85969ee095ce46eee15789b68a9f107) fix(web): [Bug Hunter] find all four Threads settings by the Text generation heading [#66262](https://github.com/pingdotgg/t3code/pull/66262)
- [088ebb6e88](https://github.com/pingdotgg/t3code/commit/088ebb6e88d16c8e43071b4a562f4ddda1ba0b39) fix(web): [Bug Hunter] find Only when a thread needs you by searching Notifications [#66272](https://github.com/pingdotgg/t3code/pull/66272)
- [e4312fda74](https://github.com/pingdotgg/t3code/commit/e4312fda74c2073160bbd440bd5a256bd83f4cf4) fix(web): EPUB chapter titles keep spaces between math letters [#66254](https://github.com/pingdotgg/t3code/pull/66254)
- [b0125a90be](https://github.com/pingdotgg/t3code/commit/b0125a90be06e15c37480f239ee3d0b06498a4e4) fix(web): keep guest requests from scrolling the whole chat [#66275](https://github.com/pingdotgg/t3code/pull/66275)
- [bbe9bc3ef4](https://github.com/pingdotgg/t3code/commit/bbe9bc3ef4824a964edb0d5611d46ab78ac17970) fix(web): Escape closes the Cite menu on an inline HTML preview [#66788](https://github.com/pingdotgg/t3code/pull/66788)
- [b49280be49](https://github.com/pingdotgg/t3code/commit/b49280be49865295f9892894caadcfbfef943aa6) feat: agents can see usage limits when you allow it [#66778](https://github.com/pingdotgg/t3code/pull/66778)
- [149f3afc8e](https://github.com/pingdotgg/t3code/commit/149f3afc8e307cbc74caf1c0cd26b54b4a21a981) feat(chat): a Labs toggle folds background updates once a newer reply replaces them [#63592](https://github.com/pingdotgg/t3code/pull/63592)
- [8ac8ac307a](https://github.com/pingdotgg/t3code/commit/8ac8ac307a8708bde015ac7539fca1cacbf531ca) revert: agents can see usage limits when you allow it [#66778](https://github.com/pingdotgg/t3code/pull/66778) [#66815](https://github.com/pingdotgg/t3code/pull/66815)
- [188e86eae4](https://github.com/pingdotgg/t3code/commit/188e86eae400b4fd73b11440f23ac1925c2b1de4) fix(web): preserve Shift-click selection across chat history [#66290](https://github.com/pingdotgg/t3code/pull/66290)
- [033208fda1](https://github.com/pingdotgg/t3code/commit/033208fda1df3fb645655aebd13b3d846dd91891) fix(claude): a thread that stopped on a blocked action now asks for you [#64565](https://github.com/pingdotgg/t3code/pull/64565)
- [e4214de6b5](https://github.com/pingdotgg/t3code/commit/e4214de6b54d9673c54cbac0d8992a37c30af3b8) fix(web): Cite's shortcut quotes text from an HTML preview after a click in the chat [#66822](https://github.com/pingdotgg/t3code/pull/66822)
- [3aa34451ca](https://github.com/pingdotgg/t3code/commit/3aa34451ca8a5ae0bb284e0a760768a2b555bd47) feat(guest-links): find shared threads and stop sharing them from Settings [#66787](https://github.com/pingdotgg/t3code/pull/66787)
- [c736b8d356](https://github.com/pingdotgg/t3code/commit/c736b8d356af875b8f8c4d2723eb9a00e2f330a9) fix(desktop): Windows and Linux use the in-app context menu, like macOS [#66789](https://github.com/pingdotgg/t3code/pull/66789)
- [d62fdb7578](https://github.com/pingdotgg/t3code/commit/d62fdb7578d49ee3969b2c36c026edf292e2bf4c) fix(web): scope details chevron rotation to the disclosure icon [#66339](https://github.com/pingdotgg/t3code/pull/66339)
- [d8e25f390d](https://github.com/pingdotgg/t3code/commit/d8e25f390d01ffa77e1cbaa92ff47e892d3cea6d) fix(server): checkpoints stop saving large changing files again every turn [#50132](https://github.com/pingdotgg/t3code/pull/50132)
- [7a2c738511](https://github.com/pingdotgg/t3code/commit/7a2c738511d7f4bcad34b660077f9a1c5c995aa3) fix: update checks retry, and say which machines could not check [#64432](https://github.com/pingdotgg/t3code/pull/64432)
- [c7ab84e450](https://github.com/pingdotgg/t3code/commit/c7ab84e450fed4264f640793ac1269644363dfb7) fix(client-runtime): failed edits are no longer counted as changed files [#66250](https://github.com/pingdotgg/t3code/pull/66250)
- [d3a5b3a83c](https://github.com/pingdotgg/t3code/commit/d3a5b3a83c96060a0efab82e913e1172e8f601cd) fix(web): Cite menu closes when an HTML preview scrolls while the menu has focus [#66834](https://github.com/pingdotgg/t3code/pull/66834)

## Shared packages, tooling and dependencies (33)

- [58a3ea81c9](https://github.com/pingdotgg/t3code/commit/58a3ea81c97b140f661be2aed8f1796674c23d15) fix(shared): count Gradle and Maven wrapper scripts as generated in diffs [#66130](https://github.com/pingdotgg/t3code/pull/66130)
- [67a7cddffb](https://github.com/pingdotgg/t3code/commit/67a7cddffbc4af5d6d8e05e66f67f6b74e71db29) fix(copilot): a failed answer no longer stops its background agents [#66119](https://github.com/pingdotgg/t3code/pull/66119)
- [72bf97e659](https://github.com/pingdotgg/t3code/commit/72bf97e6590413d779cf2661d72e6cea8bb31107) fix(shared): count Unity .meta files as generated in diffs [#66132](https://github.com/pingdotgg/t3code/pull/66132)
- [ca663b8855](https://github.com/pingdotgg/t3code/commit/ca663b8855b70dd657fef1c01f6d70a13fbfc9c8) fix(shared): count Room schema exports as generated in diffs [#66129](https://github.com/pingdotgg/t3code/pull/66129)
- [3efdfba083](https://github.com/pingdotgg/t3code/commit/3efdfba0830cd30b31e8eda35ba597b45e5407e9) fix(shared): strip .git only once from single-segment remote URLs [#66142](https://github.com/pingdotgg/t3code/pull/66142)
- [56312e075d](https://github.com/pingdotgg/t3code/commit/56312e075d3c28abfda35e699689886599184210) fix(shared): count Next.js and Wrangler type files as generated in diffs [#66131](https://github.com/pingdotgg/t3code/pull/66131)
- [f154f498ca](https://github.com/pingdotgg/t3code/commit/f154f498ca13bcd199478f19e17ad646ad90493d) fix(github): pasted label, milestone, security and insights pages clone the repository [#66157](https://github.com/pingdotgg/t3code/pull/66157)
- [5de45ade1e](https://github.com/pingdotgg/t3code/commit/5de45ade1e6f1c5f9b31d1c65c314d421d97ca4e) fix(shared): count F# test files as tests in diffs [#66158](https://github.com/pingdotgg/t3code/pull/66158)
- [e11712344d](https://github.com/pingdotgg/t3code/commit/e11712344df348a863ba36802bb6e60c33dac1ae) fix(copilot): your own models offer their reasoning levels [#66716](https://github.com/pingdotgg/t3code/pull/66716)
- [938fbfa6d5](https://github.com/pingdotgg/t3code/commit/938fbfa6d5eb9c4a35b3ba42dead70fe9483832a) fix(tailscale): omit HTTP Tailscale IP when Tailscale Serve owns the backend port [#66124](https://github.com/pingdotgg/t3code/pull/66124)
- [15ec66ce6b](https://github.com/pingdotgg/t3code/commit/15ec66ce6b618377861d1240af64b223c713164b) fix(clients): refreshing Git status no longer hides a running pull or commit [#66127](https://github.com/pingdotgg/t3code/pull/66127)
- [ae6273d66a](https://github.com/pingdotgg/t3code/commit/ae6273d66aafb7877763dc54bc658655773268e3) fix(server): grouped slash commands run after a provider switch [#66724](https://github.com/pingdotgg/t3code/pull/66724)
- [c4dcad82fc](https://github.com/pingdotgg/t3code/commit/c4dcad82fc5e88530404cacdacff6d3748a6cf8a) fix(opencode): one damaged image no longer fails the whole turn [#66721](https://github.com/pingdotgg/t3code/pull/66721)
- [2e7d2a3910](https://github.com/pingdotgg/t3code/commit/2e7d2a39108578d6aa5ab50011b6aface86598a7) fix(github): hidden GitHub comments no longer show on issues [#66201](https://github.com/pingdotgg/t3code/pull/66201)
- [cbaa5325c4](https://github.com/pingdotgg/t3code/commit/cbaa5325c4a4d3519fa77bb5fe35cce6767de4e6) fix(github): issue forms with blank options or repeated keys are no longer dropped [#66212](https://github.com/pingdotgg/t3code/pull/66212)
- [4194f6c8c4](https://github.com/pingdotgg/t3code/commit/4194f6c8c4d8c56b16d2693eddf4102e76bcbbd2) fix(server): Stop reaches OpenCode subagents while a turn starts [#66086](https://github.com/pingdotgg/t3code/pull/66086)
- [d6694735c1](https://github.com/pingdotgg/t3code/commit/d6694735c1ff127d4ae425ef75ff93b6380e2429) fix(bitbucket): a pasted downloads page clones the repository [#66227](https://github.com/pingdotgg/t3code/pull/66227)
- [3cf7991fde](https://github.com/pingdotgg/t3code/commit/3cf7991fde408335be7181b3ea3193c817e93349) perf(clients): text deltas look up their target through the id index [#66167](https://github.com/pingdotgg/t3code/pull/66167)
- [c5385ef1ac](https://github.com/pingdotgg/t3code/commit/c5385ef1acea8fcc27d69e7c8fa2313374adc44f) fix(terminal): release large command logs after trimming output [#66162](https://github.com/pingdotgg/t3code/pull/66162)
- [257e5636db](https://github.com/pingdotgg/t3code/commit/257e5636db7daa3a30ffbbecf9db2a85f2454dcf) fix(claude): background summaries survive long turns and running background work [#64555](https://github.com/pingdotgg/t3code/pull/64555)
- [286c8274cc](https://github.com/pingdotgg/t3code/commit/286c8274ccc9c1699fc4e0360aa2c84e42fb05c7) fix(opencode): failed titles and commit messages say which limit you hit [#66812](https://github.com/pingdotgg/t3code/pull/66812)
- [64af73326a](https://github.com/pingdotgg/t3code/commit/64af73326ace46c85153d8de5d01823ba8eb7599) fix(contracts): saving chat attachments is capped like sending them [#66305](https://github.com/pingdotgg/t3code/pull/66305)
- [c220681eaf](https://github.com/pingdotgg/t3code/commit/c220681eaf2387f715491ad1e455583bedfd2559) fix(opencode): a thread no longer stays at Working after a follow-up is lost [#66804](https://github.com/pingdotgg/t3code/pull/66804)
- [7d112cc039](https://github.com/pingdotgg/t3code/commit/7d112cc03943034bad6b6995c68655a819bf92c0) fix(desktop): resume interrupted installer downloads [#66273](https://github.com/pingdotgg/t3code/pull/66273)
- [4e05371bc5](https://github.com/pingdotgg/t3code/commit/4e05371bc5d4e57fe704a094b2badfaaf8883a21) fix(codex): native subagents keep the model and effort they start with [#66318](https://github.com/pingdotgg/t3code/pull/66318)
- [e2bef4ea3e](https://github.com/pingdotgg/t3code/commit/e2bef4ea3ea4f01f19fcdafe29662dc93f00b20c) fix(cli): t3 pair --tailscale says when Tailscale is stopped [#66819](https://github.com/pingdotgg/t3code/pull/66819)
- [594b8235ec](https://github.com/pingdotgg/t3code/commit/594b8235ecd35413b4d22474095818587d2b8c85) fix(server): a delegated result is no longer lost when the server restarts before the parent reads it [#66786](https://github.com/pingdotgg/t3code/pull/66786)
- [b88fd6aa11](https://github.com/pingdotgg/t3code/commit/b88fd6aa11a2ee3a020978833735c68aa9afc131) fix(copilot): /init suppress completes without a model prompt [#66320](https://github.com/pingdotgg/t3code/pull/66320)
- [a2ecda97d5](https://github.com/pingdotgg/t3code/commit/a2ecda97d58776b020a57e102f2db9f4713e8dec) fix(client-runtime): ZIPs made by Windows PowerShell open with their folders [#66343](https://github.com/pingdotgg/t3code/pull/66343)
- [b3f67f3f4a](https://github.com/pingdotgg/t3code/commit/b3f67f3f4a578ae3a1cce787db02703744419132) fix(acp): reopening a long thread no longer times out while its history is still loading [#66261](https://github.com/pingdotgg/t3code/pull/66261)
- [9ec1fca9cd](https://github.com/pingdotgg/t3code/commit/9ec1fca9cdef2089976036f8a723a5e97e3fca5c) fix(opencode): keep a follow-up above its answer when its read event was missed [#66821](https://github.com/pingdotgg/t3code/pull/66821)
- [adbbc667e0](https://github.com/pingdotgg/t3code/commit/adbbc667e05813d9b35d8014f59a2625c2252e30) fix(shared): count vendored Go modules as generated in diffs [#66354](https://github.com/pingdotgg/t3code/pull/66354)
- [4f5e7456fb](https://github.com/pingdotgg/t3code/commit/4f5e7456fb7a99a535d687375bf1b915d5dd84f1) fix(shared): count Tapioca's Ruby type files as generated in diffs [#66355](https://github.com/pingdotgg/t3code/pull/66355)

## Desktop, server, mobile and other changes (25)

- [9849e2f6d3](https://github.com/pingdotgg/t3code/commit/9849e2f6d355b2852246b7f99d305a4089dc7cd3) fix(mobile): Android thread rows no longer draw an old status under the new one [#66036](https://github.com/pingdotgg/t3code/pull/66036)
- [7ede9d09be](https://github.com/pingdotgg/t3code/commit/7ede9d09be5db77e123d0b4b3c9fc57b5c5de023) fix(mobile): no alert for a thread you are already reading [#66069](https://github.com/pingdotgg/t3code/pull/66069)
- [3ef84c63f2](https://github.com/pingdotgg/t3code/commit/3ef84c63f2435be376c969f42d4aa7edcf3ddd43) fix(claude): rolling back to a turn stopped before any reply works [#66116](https://github.com/pingdotgg/t3code/pull/66116)
- [5abe2b9b71](https://github.com/pingdotgg/t3code/commit/5abe2b9b71bd720e124ce6bfbcf84b2d3a781954) test(server): storage cleanup tests show Git's reason when a setup step fails [#66679](https://github.com/pingdotgg/t3code/pull/66679)
- [1f18c56534](https://github.com/pingdotgg/t3code/commit/1f18c56534b92180c83cbb4fae44f2e0a4cb37f5) fix(server): messages no longer stick in starting after several lost stopped prompts [#66684](https://github.com/pingdotgg/t3code/pull/66684)
- [fddbef314e](https://github.com/pingdotgg/t3code/commit/fddbef314e37cc27f54667ebbf555ed9931800cf) perf(server): return free database space in fewer, larger batches [#66665](https://github.com/pingdotgg/t3code/pull/66665)
- [c247b83906](https://github.com/pingdotgg/t3code/commit/c247b8390662f6d0a2662a0cf590bcd048623d8e) fix(server): slow stall log writes no longer block other requests [#66133](https://github.com/pingdotgg/t3code/pull/66133)
- [ca6965d25b](https://github.com/pingdotgg/t3code/commit/ca6965d25b015e1b608226a9550d36f6b3802b07) fix(server): format a large activity item once when sizing a thread read [#66163](https://github.com/pingdotgg/t3code/pull/66163)
- [880225e713](https://github.com/pingdotgg/t3code/commit/880225e7134564432b237723e36e6048890eaf1c) fix(skills): launch-video 3D phone command renders as inline code [#66730](https://github.com/pingdotgg/t3code/pull/66730)
- [5a9bad0689](https://github.com/pingdotgg/t3code/commit/5a9bad068991ebd9c19ec8e0151a983fcc92b06e) fix(server): a retried delegate_task returns its task after the model is delisted [#66237](https://github.com/pingdotgg/t3code/pull/66237)
- [b4a76e2123](https://github.com/pingdotgg/t3code/commit/b4a76e2123e6483994cc00f67762ef5c1208753d) fix(server): create_threads retries return the same thread after a model is delisted [#66752](https://github.com/pingdotgg/t3code/pull/66752)
- [524fdb6245](https://github.com/pingdotgg/t3code/commit/524fdb62457c1212eae311c7ca78fcc0cede9772) fix(server): link machines over plain http on a private LAN [#52416](https://github.com/pingdotgg/t3code/pull/52416)
- [4c4b9c6614](https://github.com/pingdotgg/t3code/commit/4c4b9c6614fa3c061e093ef76de8fc988a9c9c44) fix(desktop): macOS updates relaunch the app even when its label changes [#23028](https://github.com/pingdotgg/t3code/pull/23028)
- [e752ecbf41](https://github.com/pingdotgg/t3code/commit/e752ecbf41500ba978cf7a51c562cb68c23e3038) fix(server): a hook that prints a lot no longer stops a push or fails a branch switch [#66251](https://github.com/pingdotgg/t3code/pull/66251)
- [eeb6ebe4e9](https://github.com/pingdotgg/t3code/commit/eeb6ebe4e9e49fe6284b4f5381874a60566fe8c9) perf(server): delegated waits on one thread share their queued reads [#66153](https://github.com/pingdotgg/t3code/pull/66153)
- [2667740c54](https://github.com/pingdotgg/t3code/commit/2667740c54cae77412acbb76c7b3aba4ab2bdc96) fix(test): link answer wait test no longer hangs on its fake clock [#66777](https://github.com/pingdotgg/t3code/pull/66777)
- [96d3993359](https://github.com/pingdotgg/t3code/commit/96d399335974ba25f7b7279ec211b529d6e53f2e) fix(server): threads move when a Windows folder holds a file named NUL [#66753](https://github.com/pingdotgg/t3code/pull/66753)
- [b649dca2e6](https://github.com/pingdotgg/t3code/commit/b649dca2e61fe7a4ac41c95021c2735c92b99b8e) fix(server): phone threads can reuse a worktree when the project path's letter case differs from disk [#66248](https://github.com/pingdotgg/t3code/pull/66248)
- [d2b4e4b280](https://github.com/pingdotgg/t3code/commit/d2b4e4b2800cad298d1d508390fda68370d7a6d0) fix(server): rewinding after a usage limit no longer sends the queued message [#66729](https://github.com/pingdotgg/t3code/pull/66729)
- [6b57bf5e16](https://github.com/pingdotgg/t3code/commit/6b57bf5e160bd8e010e15ac4f9b99c7c26fc2bae) ci(mobile): production OTAs check out without the full git history [#65201](https://github.com/pingdotgg/t3code/pull/65201)
- [7859c6c3f1](https://github.com/pingdotgg/t3code/commit/7859c6c3f197b63dd087f54b5aa7a1c1225af73a) perf(server): skip upstream commit counts when checking Git checkpoints [#66283](https://github.com/pingdotgg/t3code/pull/66283)
- [90889e177b](https://github.com/pingdotgg/t3code/commit/90889e177b738827afecdec189d0270df14c6983) fix(server): a completed turn no longer records as failed after a transient storage error [#66236](https://github.com/pingdotgg/t3code/pull/66236)
- [8adf975bcf](https://github.com/pingdotgg/t3code/commit/8adf975bcfbb8540e8526deaf9d2906f63f49dfb) fix(server): archiving a thread stops its starting or running turn [#66816](https://github.com/pingdotgg/t3code/pull/66816)
- [1da9d60c88](https://github.com/pingdotgg/t3code/commit/1da9d60c88c62db032893a7a03c710781371be76) fix(server): releasing control of a browser tab restores its size [#66348](https://github.com/pingdotgg/t3code/pull/66348)
- [e642c1fa8f](https://github.com/pingdotgg/t3code/commit/e642c1fa8fc2a4ee34376427185afc6b5859538d) perf(server): skip unused Git processes when expanding review diffs [#66362](https://github.com/pingdotgg/t3code/pull/66362)
