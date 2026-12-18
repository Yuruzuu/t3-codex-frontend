# v1.15.0 · Nightly 6418 → 6431

- Based on [Nightly 6431](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261218.6431). Use `/fork` to open a new thread with the conversation through the last completed agent reply. The custom composer highlights the command when a reply is available to fork.
- Open **Projects → All environments** beside Search to hide machines from the sidebar, drafts and search results. This device remembers your selection.
- Unsaved edits to queued messages survive a reload or crash. Fully opaque glass stops applying blur while the custom composer keeps its rounded corners.
- The manual **Check for updates** button stays visible on an up-to-date desktop with updates enabled. The compact picker, searchable question cards, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus are preserved.

## Other changes

- The thread switcher shows grouped project icons. The issue list skips machines expected to be offline.
- Screen readers can read visible terminal output. Terminal links open the source lines for Ninja, Texinfo, Korn shell and Valgrind errors.
- Markdown tabs opened from line links stay rendered after switching threads. Select All copies every CSV preview row on non-Latin keyboard layouts.
- The theme picks up an operating system appearance change that happens during startup. Dragging on WSLg follows the cursor.
- Chat, Thread Details and the workflow feed skip redraws when only provider check times change.
- On a matching server, pull request watches wake when CI finishes even if the host event is missing. Workflow steps no longer restart after a slow lock refresh.

All 74 upstream commits are listed once. The ZIP contains the web build. Server, desktop and mobile changes require their respective updates.

## Web application and tests (25)

- [56802e2725](https://github.com/pingdotgg/t3code/commit/56802e2725d92b1e77bfd7acf31142c201ea0aaa) fix(web): a Markdown tab opened from a line link stays rendered after switching threads [#59255](https://github.com/pingdotgg/t3code/pull/59255)
- [f9a82a9561](https://github.com/pingdotgg/t3code/commit/f9a82a95617f4322d3d5172bc355f1da6366fbd7) perf(web): skip thread details panel renders when only provider check times change [#59232](https://github.com/pingdotgg/t3code/pull/59232)
- [244d0afa35](https://github.com/pingdotgg/t3code/commit/244d0afa3597a8d92e05cc86f4082a1dc602b544) fix(web): keep raised and lowered numbers in pull request link hover excerpts [#59258](https://github.com/pingdotgg/t3code/pull/59258)
- [16397d2fb2](https://github.com/pingdotgg/t3code/commit/16397d2fb2ae1bca21bd8c67bf4f666e250f3378) feat(web): filter sidebar projects and threads by environment [#25069](https://github.com/pingdotgg/t3code/pull/25069)
- [a9a6c6546a](https://github.com/pingdotgg/t3code/commit/a9a6c6546adf0ec40903d0592f32b88a00bfd1b3) fix(web): terminal links open the source of a valgrind frame at its line [#59266](https://github.com/pingdotgg/t3code/pull/59266)
- [b3ac3e7c09](https://github.com/pingdotgg/t3code/commit/b3ac3e7c09f596b7ef03a233d006e6c1466ee984) fix(web): terminal links open ksh's bracketed script location at its line [#59270](https://github.com/pingdotgg/t3code/pull/59270)
- [820d937965](https://github.com/pingdotgg/t3code/commit/820d9379658551e46c94fb1c400caa5ede4f7f43) fix(web): show grouped project icons in the thread switcher [#59287](https://github.com/pingdotgg/t3code/pull/59287)
- [2a5a3a5f68](https://github.com/pingdotgg/t3code/commit/2a5a3a5f68fbfb53a1d4346ccb855018a0e393fe) perf(web): skip workflow run feed renders when only provider check times change [#59276](https://github.com/pingdotgg/t3code/pull/59276)
- [50c5d78c74](https://github.com/pingdotgg/t3code/commit/50c5d78c747b71fcb0223ecfb134a109915ed584) fix(web): fully opaque glass no longer leaves a backdrop-filter active [#40813](https://github.com/pingdotgg/t3code/pull/40813)
- [aafbbc2b53](https://github.com/pingdotgg/t3code/commit/aafbbc2b53deae947010bc99c46c03c75b0a6767) feat(chat): fork from the last agent reply with /fork [#56335](https://github.com/pingdotgg/t3code/pull/56335)
- [700fd3b9ef](https://github.com/pingdotgg/t3code/commit/700fd3b9ef62780f15aa602fed2ccf85dcdca057) test(web): gallery cancel test waits until request interception is active [#59320](https://github.com/pingdotgg/t3code/pull/59320)
- [50f35202cc](https://github.com/pingdotgg/t3code/commit/50f35202cc42c3c7a439912a5cea12ee6f739c9f) perf(web): skip chat view renders when only provider check times change [#59304](https://github.com/pingdotgg/t3code/pull/59304)
- [915b2baa81](https://github.com/pingdotgg/t3code/commit/915b2baa81bd2bc08751c22c056974a5389cc89e) fix(web): link Texinfo manual errors to their line [#59319](https://github.com/pingdotgg/t3code/pull/59319)
- [42e86c8e73](https://github.com/pingdotgg/t3code/commit/42e86c8e7375039d663f63d577d7209fcbb0e264) fix(web): keep raised and lowered numbers in ODS cell previews [#59318](https://github.com/pingdotgg/t3code/pull/59318)
- [9501089718](https://github.com/pingdotgg/t3code/commit/95010897187dd1a05bb5e8327a6eb07fa74a4d26) fix(web): skip expected-offline machines when listing issues [#59112](https://github.com/pingdotgg/t3code/pull/59112)
- [00651bc93a](https://github.com/pingdotgg/t3code/commit/00651bc93a92b62d365865bb8396cff6449178e4) fix(web): expose visible terminal output to screen readers [#59345](https://github.com/pingdotgg/t3code/pull/59345)
- [c4905e1895](https://github.com/pingdotgg/t3code/commit/c4905e1895575e0fe27a7509037785843493546a) perf(web): skip pull request chip renders on unrelated server config updates [#59337](https://github.com/pingdotgg/t3code/pull/59337)
- [1e52e39df2](https://github.com/pingdotgg/t3code/commit/1e52e39df2c2d7f5d0b1cf62800996f6f6de1198) fix(web): the timeline minimap tooltip keeps raised and lowered numbers apart [#59359](https://github.com/pingdotgg/t3code/pull/59359)
- [5592b0a427](https://github.com/pingdotgg/t3code/commit/5592b0a4275855bd31768f560b03d7b6e138efb2) fix(web): drags follow the cursor on WSLg [#59355](https://github.com/pingdotgg/t3code/pull/59355)
- [fa4a85f15e](https://github.com/pingdotgg/t3code/commit/fa4a85f15e15c18f003da8f0fdbb9b1dc7cc9842) fix(web): copy all CSV preview rows with Select All on non-Latin layouts [#59339](https://github.com/pingdotgg/t3code/pull/59339)
- [59850728bd](https://github.com/pingdotgg/t3code/commit/59850728bd485faeee6edbe41e5102786f39690d) fix(shared): keep raised and lowered numbers in a copied details summary [#59374](https://github.com/pingdotgg/t3code/pull/59374)
- [79d169e3d2](https://github.com/pingdotgg/t3code/commit/79d169e3d2ef7584cd208acb76a6a1356deff25c) fix(web): terminal links open ninja build file errors at their line [#59376](https://github.com/pingdotgg/t3code/pull/59376)
- [963647f24a](https://github.com/pingdotgg/t3code/commit/963647f24a49ca82327911e1b40e321989d3f84d) fix(web): an unsaved queued-message edit survives a reload or crash [#59391](https://github.com/pingdotgg/t3code/pull/59391)
- [42bf1b5647](https://github.com/pingdotgg/t3code/commit/42bf1b564740d961789d6eeb0e26aff2280e2bdb) perf(web): skip HTML render frame renders on unrelated server config updates [#59371](https://github.com/pingdotgg/t3code/pull/59371)
- [2e370738a5](https://github.com/pingdotgg/t3code/commit/2e370738a500d1832b40eaae831d994cbe62f937) fix(web): theme follows an OS appearance change made before the first subscriber [#59449](https://github.com/pingdotgg/t3code/pull/59449)

## Shared packages and tooling without web changes (24)

- [429af4cfe0](https://github.com/pingdotgg/t3code/commit/429af4cfe0af86570983b4121f6763744017a58c) fix(server): PR detail falls back when check runs are unreadable [#22987](https://github.com/pingdotgg/t3code/pull/22987)
- [239d43128a](https://github.com/pingdotgg/t3code/commit/239d43128a11909ab9521db0519846f50d34058c) fix(client-runtime): keep the thread view open when a sync error arrives [#59290](https://github.com/pingdotgg/t3code/pull/59290)
- [88541f6caa](https://github.com/pingdotgg/t3code/commit/88541f6caa584a78831e59b86dc0d25a72bb45ae) fix(client-runtime): keep Greek issue labels visible when a search prefix ends in sigma [#59292](https://github.com/pingdotgg/t3code/pull/59292)
- [fb926965e2](https://github.com/pingdotgg/t3code/commit/fb926965e25911068a267562d254531a8be4eea8) fix(desktop): macOS updates stop redownloading unchanged Office fonts and engines [#59291](https://github.com/pingdotgg/t3code/pull/59291)
- [c567c1a07c](https://github.com/pingdotgg/t3code/commit/c567c1a07ceb251df0e25771e37c368a9544e69a) fix(mobile): link bare URLs with a double hyphen in the host [#59310](https://github.com/pingdotgg/t3code/pull/59310)
- [1acb72b0f5](https://github.com/pingdotgg/t3code/commit/1acb72b0f539e340c112951daa2f22a7386f4d1e) perf(test): compute one deterministic audit rank per cache hit [#59327](https://github.com/pingdotgg/t3code/pull/59327)
- [33a8765564](https://github.com/pingdotgg/t3code/commit/33a8765564bede0b1a759c1fe894f8b71cdd46b1) perf(metrics): reuse inclusive source and package sets for recurring profiler nodes [#59333](https://github.com/pingdotgg/t3code/pull/59333)
- [6cb6ee7a41](https://github.com/pingdotgg/t3code/commit/6cb6ee7a411319808cab2f27a0cfe35c8941b60e) perf(metrics): narrow Chromium trace scans to dispatch and layout events [#59334](https://github.com/pingdotgg/t3code/pull/59334)
- [2fc0e60056](https://github.com/pingdotgg/t3code/commit/2fc0e600567d53d96290fbe956700185780c5be0) perf(test): reuse package owner lookups while grouping cached tests [#59326](https://github.com/pingdotgg/t3code/pull/59326)
- [10af962d63](https://github.com/pingdotgg/t3code/commit/10af962d637956a1fdc4b14e7037942fd7a60859) perf(metrics): append Chromium CPU profile chunks without recopying earlier chunks [#59332](https://github.com/pingdotgg/t3code/pull/59332)
- [07437ce50f](https://github.com/pingdotgg/t3code/commit/07437ce50f83bc36d671dc551725958c78aae74c) perf(metrics): stop diffing React hook slots after the probe fills [#59331](https://github.com/pingdotgg/t3code/pull/59331)
- [a2298df9bc](https://github.com/pingdotgg/t3code/commit/a2298df9bc96cdcc3d3ffad96c58d3cbcd1c7894) fix(packaging): reject stale duplicate CLI entries when preparing the server cache [#59324](https://github.com/pingdotgg/t3code/pull/59324)
- [40b8f6d0bf](https://github.com/pingdotgg/t3code/commit/40b8f6d0bf23572c6fba230c87d0179c7a1e32cd) perf(desktop): avoid repeated failed links when seeding an already warm compile cache [#59330](https://github.com/pingdotgg/t3code/pull/59330)
- [327c0df39d](https://github.com/pingdotgg/t3code/commit/327c0df39db87dc1d60e551ee2fde4779201516b) fix(web): keep right-to-left names in reading order in the file tree [#59329](https://github.com/pingdotgg/t3code/pull/59329)
- [067434642d](https://github.com/pingdotgg/t3code/commit/067434642d2b6aa825b2a558a988c9abf0e3f714) fix(provider-core): let delegated reviewers verify fixes in the same thread [#54356](https://github.com/pingdotgg/t3code/pull/54356)
- [8fbbeb57aa](https://github.com/pingdotgg/t3code/commit/8fbbeb57aa86bd339651a389d3a82aade3877d00) perf(client-runtime): stop reading tool output as JSON after the first non-JSON line [#59350](https://github.com/pingdotgg/t3code/pull/59350)
- [e98e9e5744](https://github.com/pingdotgg/t3code/commit/e98e9e5744c796536996e2d9592e3efadd46ffb3) perf(shared): avoid copying every active key on lock acquisition and release [#59357](https://github.com/pingdotgg/t3code/pull/59357)
- [6cb2077889](https://github.com/pingdotgg/t3code/commit/6cb2077889db3011c6011a8421be957ff1ee599b) perf(release): classify repeated bundle package names only once [#59328](https://github.com/pingdotgg/t3code/pull/59328)
- [f306052b85](https://github.com/pingdotgg/t3code/commit/f306052b85916d1afab34b2f80e51432d41277c2) perf(build): reuse resolved package manifests when collecting licenses [#59356](https://github.com/pingdotgg/t3code/pull/59356)
- [d82326e509](https://github.com/pingdotgg/t3code/commit/d82326e509b6b2de0fdd84081958ec98d75301f9) fix(mobile): link every bare URL in full, as web does [#59343](https://github.com/pingdotgg/t3code/pull/59343)
- [de10af5551](https://github.com/pingdotgg/t3code/commit/de10af55518c4121d37763b9234a4b5f633207b2) fix(metrics): reject ambiguous client wire metric IDs [#59394](https://github.com/pingdotgg/t3code/pull/59394)
- [d9ee857de8](https://github.com/pingdotgg/t3code/commit/d9ee857de8a98b9bdb063eb984aeeb3fdfb8f5b4) fix(shared): mobile no longer turns an inline host and port into a file chip [#59409](https://github.com/pingdotgg/t3code/pull/59409)
- [0f8422e4f2](https://github.com/pingdotgg/t3code/commit/0f8422e4f28b2bf0217961325bf48434a7911a34) fix(metrics): attribute input timing to the measured renderer [#59393](https://github.com/pingdotgg/t3code/pull/59393)
- [32292bfda0](https://github.com/pingdotgg/t3code/commit/32292bfda0a960474f503c3dd031f69f655d7010) fix(azure-devops): keep identical binary renames complete without reading blobs [#59403](https://github.com/pingdotgg/t3code/pull/59403)

## Other upstream changes (25)

- [16aad1d166](https://github.com/pingdotgg/t3code/commit/16aad1d1669a75996ab772566a43d2621f0158f4) fix(server): relinking a pull request refreshes its state on a settled thread [#59244](https://github.com/pingdotgg/t3code/pull/59244)
- [3b07c48d0c](https://github.com/pingdotgg/t3code/commit/3b07c48d0cd4474fcf0884717ccacf450d580de0) fix(server): keep raised and lowered numbers in Excel attachment text [#59250](https://github.com/pingdotgg/t3code/pull/59250)
- [6c90181c71](https://github.com/pingdotgg/t3code/commit/6c90181c71445a92277f5c0a53d556786f01c6c0) fix(mobile-nitro): attachment uploads no longer sweep later review comments [#59227](https://github.com/pingdotgg/t3code/pull/59227)
- [e9a553a553](https://github.com/pingdotgg/t3code/commit/e9a553a553e02127d74e1d5f3f0e06204e61596a) fix(desktop): Google sign-in in browser tabs gets past the email step again [#45883](https://github.com/pingdotgg/t3code/pull/45883)
- [e193d2c873](https://github.com/pingdotgg/t3code/commit/e193d2c873adb20a6e9d79f949b857ce867014c0) fix(server): macOS preview port scan no longer floods auditd with failed close() calls [#59275](https://github.com/pingdotgg/t3code/pull/59275)
- [10980f2e93](https://github.com/pingdotgg/t3code/commit/10980f2e938505bbadec221004cb48924d748f47) fix(server): recognize CLIProxyAPI retry-after cooldowns [#53987](https://github.com/pingdotgg/t3code/pull/53987)
- [e79ae12902](https://github.com/pingdotgg/t3code/commit/e79ae12902c6b4e57b2b16c63504ad5d1b361c92) fix(server): keep EPUB function names with scripts bare in attachment text [#59294](https://github.com/pingdotgg/t3code/pull/59294)
- [1e5a6954b0](https://github.com/pingdotgg/t3code/commit/1e5a6954b0a085402330bbae75e35bcb76e207ef) fix(mobile-nitro): persist unsent review comments and file quotes across restarts [#59298](https://github.com/pingdotgg/t3code/pull/59298)
- [11bf6265d4](https://github.com/pingdotgg/t3code/commit/11bf6265d4f81c7c21274c796a63fd4033f9581f) fix(server): Claude alias-target models keep their modelPicker label [#59315](https://github.com/pingdotgg/t3code/pull/59315)
- [b83f359a45](https://github.com/pingdotgg/t3code/commit/b83f359a4544bfe97a18efe93ec3b786c11ec177) perf(server): scan binary git index flags in-process for checkpoints [#59340](https://github.com/pingdotgg/t3code/pull/59340)
- [748761fee1](https://github.com/pingdotgg/t3code/commit/748761fee1dbb22099a533564f3f6630bc91320f) fix(cli): resolve projects from explicitly tracked folders [#59369](https://github.com/pingdotgg/t3code/pull/59369)
- [d3aac481d1](https://github.com/pingdotgg/t3code/commit/d3aac481d18e1be3e8ba72257161457acef8a833) fix(mcp): restore mode limit note in t3_thread_launch and clarify active launch lookup [#59312](https://github.com/pingdotgg/t3code/pull/59312)
- [78c9a49a83](https://github.com/pingdotgg/t3code/commit/78c9a49a832c600c17101046b634f6cd2c867bf1) fix(server): workflow steps no longer restart after a slow shard-lock refresh [#59385](https://github.com/pingdotgg/t3code/pull/59385)
- [81a3727c69](https://github.com/pingdotgg/t3code/commit/81a3727c69809acc35061822593d00a838f6d33e) fix(speech): Whisper Large v3 Turbo installed before the catalog update stays ready [#59392](https://github.com/pingdotgg/t3code/pull/59392)
- [cfb31f6018](https://github.com/pingdotgg/t3code/commit/cfb31f6018321f5d86a5d385a9568f3b1c949005) fix(workflows): reject non-object options before scheduling a workflow [#59395](https://github.com/pingdotgg/t3code/pull/59395)
- [4850d5c5e9](https://github.com/pingdotgg/t3code/commit/4850d5c5e914797ff2605b114acaeba53524144b) fix(speech): fill cloud recognition slots with provider-eligible terms [#59396](https://github.com/pingdotgg/t3code/pull/59396)
- [68aea6d43f](https://github.com/pingdotgg/t3code/commit/68aea6d43fe8d6278717e41b2b9117c5c5ea8263) fix(workspace): recognize dash, ash and Korn shell files without extensions [#59404](https://github.com/pingdotgg/t3code/pull/59404)
- [a341b5d477](https://github.com/pingdotgg/t3code/commit/a341b5d4777c3960cd47e6e337e04ea479c15475) fix(desktop): recognize described Hyprland capture shortcuts [#59398](https://github.com/pingdotgg/t3code/pull/59398)
- [e285baaacb](https://github.com/pingdotgg/t3code/commit/e285baaacbddd808dd1ca51225c78ad9e0b5421d) test(workflows): let time pass across a restart in the workflow harness [#59433](https://github.com/pingdotgg/t3code/pull/59433)
- [67d4836152](https://github.com/pingdotgg/t3code/commit/67d48361528dbf4906931a659d8b8ff0f1502948) fix(test): SpeechModelStore superseded-digest test no longer flakes when the rewrite lands in the same millisecond [#59448](https://github.com/pingdotgg/t3code/pull/59448)
- [ebb97af153](https://github.com/pingdotgg/t3code/commit/ebb97af1530456f80a1e3cd270bbdf4a313dd252) fix(server): wake PR watches when CI finishes without a host event [#59386](https://github.com/pingdotgg/t3code/pull/59386)
- [fea2135bd0](https://github.com/pingdotgg/t3code/commit/fea2135bd0ffbb0933b01eaf69504459c617dd56) fix(desktop): recognize PATH aliases to the installed WSL launcher [#59400](https://github.com/pingdotgg/t3code/pull/59400)
- [d8e07759c1](https://github.com/pingdotgg/t3code/commit/d8e07759c18c99e2f090bab89ad9ce7f7225023e) fix(desktop): reopen a launch made while the previous instance is still closing [#59424](https://github.com/pingdotgg/t3code/pull/59424)
- [12f54fd6c2](https://github.com/pingdotgg/t3code/commit/12f54fd6c27099a04593a663bbb7c38ca9204b78) fix(workspace): recognize CRLF shebangs in extensionless scripts [#59452](https://github.com/pingdotgg/t3code/pull/59452)
- [6da2eccc26](https://github.com/pingdotgg/t3code/commit/6da2eccc26c15a661ef1247c0630867f341a4308) ci(mobile): run fingerprint input detection on ubuntu-24.04 before booting 8-vCPU runner [#59458](https://github.com/pingdotgg/t3code/pull/59458)
