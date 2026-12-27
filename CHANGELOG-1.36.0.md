# v1.36.0 · Nightly 6859 → 6885

- Updated to [Nightly 6885](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6885), including [6872](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261227.6872).
- Adding a light theme keeps your chosen dark theme. Long sidebar lists skip animations for rows outside the window.
- The compact composer keeps attachments in order when some load slowly. The @ picker keeps model matches when a search by provider or ID continues after a space.
- Search for `fix login` in the Diff panel to find `fix-login`. The last lines of a file stay visible with word wrap off.
- The Favorites-first picker, task drawer, live working pill, animated traces, per-turn diffs, usage tiles and manual update button carry forward.

## Other changes

- Copy selected CSV and TSV cells with their rows and columns intact. Ctrl+F searches the full PDF opened from chat.
- File previews appear as soon as the viewer loads. Notebook previews show saved equations, and EPUB previews preserve superscripts and subscripts.
- Picture-in-picture video keeps playing across browser tabs. Enter in the command palette runs the command you typed.
- The model settings explain the choice for a new thread without a saved default and show a saved fallback model even when hidden. An Update all failure includes a Copy error button.
- Pull request checkouts stay on the selected machine with Auto routing enabled.

## With the matching desktop and server

- Moving a forked thread to another machine preserves the conversation you saw. Rewording a queued message keeps its attached comments and context.
- Cleanup protects temporary worktrees with paused Git operations. Reverting files preserves ignored files added to Git during a turn and handles names that start with non-English letters.
- Codex uses the target instance's configured effort when the model supports it. Claude keeps waiting for a command moved to the background by a mid-turn instruction.
- Launch completion notices and pending turn results survive server restarts.

All [117 upstream commits](https://github.com/pingdotgg/t3code/compare/e642c1fa8fc2a4ee34376427185afc6b5859538d...8f88ab7b7c497713360bb7b6cd888e9d49809b8a) appear once below. The ZIP contains the web build. Server, desktop, CLI and mobile changes require their respective updates.

## Nightly 6872 · 69 commits

### Web application and tests (11)

- [070a091f7f](https://github.com/pingdotgg/t3code/commit/070a091f7f668b1d3e912e18235c7686d5ed57cd) fix(clients): settings search finds Launch settings, Usage limits and a project's Archive row in every language [#66357](https://github.com/pingdotgg/t3code/pull/66357)
- [62e0c870ef](https://github.com/pingdotgg/t3code/commit/62e0c870ef32e2e24acb6798b6e97c9864a81c8c) fix(web): Enter in the command palette runs what you typed [#66366](https://github.com/pingdotgg/t3code/pull/66366)
- [927e413401](https://github.com/pingdotgg/t3code/commit/927e413401d6c4ded343be6621d3d3e81bc6835c) fix(web): cells copied from a CSV preview paste as rows and columns [#66395](https://github.com/pingdotgg/t3code/pull/66395)
- [5e8f4a4f0c](https://github.com/pingdotgg/t3code/commit/5e8f4a4f0c91b122d3549be0fafa15dfd13409bf) perf(web): show file previews as soon as the viewer loads [#66468](https://github.com/pingdotgg/t3code/pull/66468)
- [233be46556](https://github.com/pingdotgg/t3code/commit/233be465568fac8e5e8683b18bb33221a9f743ec) fix(web): keep the pull request author visible beside long checkout commands [#66483](https://github.com/pingdotgg/t3code/pull/66483)
- [e161081249](https://github.com/pingdotgg/t3code/commit/e161081249813e72ec89ce90d3065544e9607bb1) fix(web): keep pull request checkouts on the selected machine [#66518](https://github.com/pingdotgg/t3code/pull/66518)
- [59751f27dc](https://github.com/pingdotgg/t3code/commit/59751f27dc3ec4ae5e665a8dca62cdf5630997ab) fix(server,clients): an answer to a browser dialog no longer reaches the next one [#66484](https://github.com/pingdotgg/t3code/pull/66484)
- [997c3428a7](https://github.com/pingdotgg/t3code/commit/997c3428a71be9eb45f422d70dd4e4b9a3965c19) fix(web): Ctrl+F searches the whole PDF you opened from the chat [#66541](https://github.com/pingdotgg/t3code/pull/66541)
- [d16bfbf724](https://github.com/pingdotgg/t3code/commit/d16bfbf7245133e9f5a59f02253b5c0b9bdbffa6) fix(web): show the saved fallback model even when hidden [#66956](https://github.com/pingdotgg/t3code/pull/66956)
- [d7df40d5ce](https://github.com/pingdotgg/t3code/commit/d7df40d5ceaa37b9c0bf30c13f9561edca926506) fix(web): the menu on a picture opens again while it is being saved [#66564](https://github.com/pingdotgg/t3code/pull/66564)
- [554040ca34](https://github.com/pingdotgg/t3code/commit/554040ca3428991acc4ba8720dbd406faad8d5dc) fix(web): a picture-in-picture video keeps playing when you switch tabs [#66595](https://github.com/pingdotgg/t3code/pull/66595)

### Shared packages, tooling and dependencies (22)

- [2bcb86d761](https://github.com/pingdotgg/t3code/commit/2bcb86d7615e122c5b0497778c1554b3d26308f3) fix(threads): a blocked thread you opened shows its running work again [#66848](https://github.com/pingdotgg/t3code/pull/66848)
- [874ef5b8bf](https://github.com/pingdotgg/t3code/commit/874ef5b8bff9994390c75e63dd4efc9fe6185dbe) fix(cli): t3 pair --tailscale works when another app only uses a sub-path [#66817](https://github.com/pingdotgg/t3code/pull/66817)
- [a9f563ce2a](https://github.com/pingdotgg/t3code/commit/a9f563ce2ad86f8f0705b888a9480fd60b9042a9) fix(opencode): a subagent started after the turn ended has a thread you can open [#66854](https://github.com/pingdotgg/t3code/pull/66854)
- [dc34b5af24](https://github.com/pingdotgg/t3code/commit/dc34b5af24be7e882d994d6a062e251ee3a905db) fix(shared): hide .testkit.ts helpers when filtering test files in diffs [#66873](https://github.com/pingdotgg/t3code/pull/66873)
- [ea870b61d6](https://github.com/pingdotgg/t3code/commit/ea870b61d6927cdc5bed61f092f275594d6edd3d) fix(shared): report cropped command output when restoring ANSI colors [#66401](https://github.com/pingdotgg/t3code/pull/66401)
- [bd225c00b5](https://github.com/pingdotgg/t3code/commit/bd225c00b52d83a3345ef90293e6f391a1c13e97) perf(check): reuse a passing check after Astro generates its types [#66050](https://github.com/pingdotgg/t3code/pull/66050)
- [3084b96d8c](https://github.com/pingdotgg/t3code/commit/3084b96d8c2f8c74159fd22b95d5031a35cbf29e) perf(check): keep passing results when tracked edits are staged [#66058](https://github.com/pingdotgg/t3code/pull/66058)
- [509e99572d](https://github.com/pingdotgg/t3code/commit/509e99572dca557181f589e04eab015359bcf64a) fix(shared): count Visual Basic designer files as generated [#66419](https://github.com/pingdotgg/t3code/pull/66419)
- [a8f9e2ef02](https://github.com/pingdotgg/t3code/commit/a8f9e2ef02df85cb4a27cd56c41ba50ae95e24d6) fix(acp): recover managed npm agents that exit before initialization [#66408](https://github.com/pingdotgg/t3code/pull/66408)
- [f755b1809c](https://github.com/pingdotgg/t3code/commit/f755b1809c01a2d83352937f55c63d483a9120b0) fix(antigravity): switched swarm workers show their new model in the subagent list [#66894](https://github.com/pingdotgg/t3code/pull/66894)
- [2807a095d9](https://github.com/pingdotgg/t3code/commit/2807a095d972dafd7b20abd3e013e9e10123963f) fix(opencode): OpenCode 1 forks no longer multiply usage [#66898](https://github.com/pingdotgg/t3code/pull/66898)
- [7742143d41](https://github.com/pingdotgg/t3code/commit/7742143d41dc7efae0852c8cd33d0e2f0773d08c) fix(shared): encoded Windows drive URLs stay plain text on hosts without drives [#66903](https://github.com/pingdotgg/t3code/pull/66903)
- [7744a15132](https://github.com/pingdotgg/t3code/commit/7744a15132086d9a48d57ecdd4fd4ee80793049f) fix(opencode): native subagents now receive T3 Code's session instructions [#66428](https://github.com/pingdotgg/t3code/pull/66428)
- [1806608724](https://github.com/pingdotgg/t3code/commit/18066087247987cbd3fd3881e46bba342d1a3c82) fix(antigravity): stop rescanning every subagent inbox per finishing child [#66455](https://github.com/pingdotgg/t3code/pull/66455)
- [ce36e44cc9](https://github.com/pingdotgg/t3code/commit/ce36e44cc90693864f35e1bc2dc689b548f0578d) fix(web,mobile): keep standalone equals and minus signs in display math [#66389](https://github.com/pingdotgg/t3code/pull/66389)
- [cf024c7b21](https://github.com/pingdotgg/t3code/commit/cf024c7b213ea9fbcf61dcb4ddc307e0a24b7747) fix(shared): keep the skill menu closed for prices like ￥99/月 [#66946](https://github.com/pingdotgg/t3code/pull/66946)
- [09b08ceff8](https://github.com/pingdotgg/t3code/commit/09b08ceff8afaf7fa5df1703302806463cd1cc05) fix(server): saving works again after the SQLite writer thread stops [#66908](https://github.com/pingdotgg/t3code/pull/66908)
- [08190f3486](https://github.com/pingdotgg/t3code/commit/08190f34860d0b46a9dd29869eceeb1ba2127da6) fix(server): unloaded shared-session threads no longer keep MCP startup warnings stuck [#66533](https://github.com/pingdotgg/t3code/pull/66533)
- [b688b883c4](https://github.com/pingdotgg/t3code/commit/b688b883c477a7bc01dd3c1afb3e668149dea992) perf(shared): speed up Find in Thread on older messages with padded terminal output [#66574](https://github.com/pingdotgg/t3code/pull/66574)
- [8b309283c7](https://github.com/pingdotgg/t3code/commit/8b309283c75e9f080826e5518225f27997169e6a) fix(composer): @ picker keeps names with the other kind of apostrophe past a space [#66988](https://github.com/pingdotgg/t3code/pull/66988)
- [fded0d0fd0](https://github.com/pingdotgg/t3code/commit/fded0d0fd09cbbc33200645b30f5492ddb14b475) fix(web): Link to thread finds a title by its words in any order [#66583](https://github.com/pingdotgg/t3code/pull/66583)
- [848b8928f6](https://github.com/pingdotgg/t3code/commit/848b8928f6db2b8894240ddb46484725aa17057d) fix(mobile-nitro): the last rows of a chat on Android no longer sit under the composer [#66990](https://github.com/pingdotgg/t3code/pull/66990)

### Desktop, server, mobile and other changes (36)

- [f803310c40](https://github.com/pingdotgg/t3code/commit/f803310c407e20ef08ce90a3bec1f71f7edeadb9) perf(server): avoid rewriting position indexes when a tool changes status [#66346](https://github.com/pingdotgg/t3code/pull/66346)
- [44949d9ad9](https://github.com/pingdotgg/t3code/commit/44949d9ad9d5b370cb18612fa7377ce19d6d3a48) fix(server): interrupted Git index refreshes leave no files behind [#66803](https://github.com/pingdotgg/t3code/pull/66803)
- [70ca98d6f9](https://github.com/pingdotgg/t3code/commit/70ca98d6f9cb660329cc59a977b8f2f85b3cd22b) perf(server): sends no longer read every provider thread of a shared session [#66278](https://github.com/pingdotgg/t3code/pull/66278)
- [945ab375e3](https://github.com/pingdotgg/t3code/commit/945ab375e3cc6985baed2534b06f5a380f3f7f02) fix(claude): a thread waits for a command that a steer moved to the background [#66329](https://github.com/pingdotgg/t3code/pull/66329)
- [7c8e0977b2](https://github.com/pingdotgg/t3code/commit/7c8e0977b2578c03337b6f48fb0e438d786208b6) perf(mobile): stop running unused source-control discovery on thread open [#66371](https://github.com/pingdotgg/t3code/pull/66371)
- [04c636d71d](https://github.com/pingdotgg/t3code/commit/04c636d71d48ad9a009ec75fe03a7fcfd5f701ed) fix(cli): command output no longer contains log lines [#66394](https://github.com/pingdotgg/t3code/pull/66394)
- [2de443c133](https://github.com/pingdotgg/t3code/commit/2de443c1330779e5c40b14963a8771edad7dff3e) fix(mcp): pull_request_read lists withheld files only once [#66870](https://github.com/pingdotgg/t3code/pull/66870)
- [91f9b44095](https://github.com/pingdotgg/t3code/commit/91f9b44095c690da01730dd74cdd599576754766) fix(server): show submodule updates in branch and working tree reviews [#66360](https://github.com/pingdotgg/t3code/pull/66360)
- [b701054070](https://github.com/pingdotgg/t3code/commit/b701054070094b2d960796ad83304787cb476ad7) fix(server): keep a linked agent's result after reconnecting [#66386](https://github.com/pingdotgg/t3code/pull/66386)
- [76c5cb2561](https://github.com/pingdotgg/t3code/commit/76c5cb2561309f3c2aa648fa9ec1bd3afb927d57) fix(server): watching a pull request again still reports a push that got no checks [#66860](https://github.com/pingdotgg/t3code/pull/66860)
- [906d78d0f0](https://github.com/pingdotgg/t3code/commit/906d78d0f018f4adbce429bfcc1d4ac9b92a7a75) fix(server): Revert files too keeps ignored files the turn added to Git [#66387](https://github.com/pingdotgg/t3code/pull/66387)
- [b40671f75d](https://github.com/pingdotgg/t3code/commit/b40671f75dad3fa9f22f3abce50bf9d643c64924) fix(server): reverting files works when their names start with a non-English letter [#66369](https://github.com/pingdotgg/t3code/pull/66369)
- [4eeba9ab2c](https://github.com/pingdotgg/t3code/commit/4eeba9ab2cfbaa2b598866b2a251f945e9832655) ci: skip all eight server runners when a PR cannot affect server tests [#66047](https://github.com/pingdotgg/t3code/pull/66047)
- [2cca6fdc01](https://github.com/pingdotgg/t3code/commit/2cca6fdc01938e0218a1e52c7bff8d0277db7616) perf(check): stop bundling mobile assets during static checks [#66052](https://github.com/pingdotgg/t3code/pull/66052)
- [2b0439785f](https://github.com/pingdotgg/t3code/commit/2b0439785fb4fcecbf872d384fd338cd5271074f) perf(mobile): load fewer compiler workers for small changes [#66056](https://github.com/pingdotgg/t3code/pull/66056)
- [4318f1ec30](https://github.com/pingdotgg/t3code/commit/4318f1ec309433575592159a0c645d218e1c940e) fix(server): storage cleanup keeps packages when a merge or branch switch starts while it measures [#66880](https://github.com/pingdotgg/t3code/pull/66880)
- [4c6d809fa2](https://github.com/pingdotgg/t3code/commit/4c6d809fa25056a9ce3376be47b74ff56af2362e) fix(claude): waiting on background work no longer fails while the session is busy [#66425](https://github.com/pingdotgg/t3code/pull/66425)
- [30f4c0aa92](https://github.com/pingdotgg/t3code/commit/30f4c0aa923a3c005ae28999c6c1b29c21cc8ccd) fix(cli): t3 doctor prints expected errors without a stack trace [#66441](https://github.com/pingdotgg/t3code/pull/66441)
- [c7a514418c](https://github.com/pingdotgg/t3code/commit/c7a514418c426af647f16e7ee8e1b6446accaf07) fix(server): a settled thread stays settled when another thread follows up with its child [#66900](https://github.com/pingdotgg/t3code/pull/66900)
- [15535cdb8d](https://github.com/pingdotgg/t3code/commit/15535cdb8dd19e4b038f42fc7c0d00590886c905) fix(server): failed ownership read no longer lets a stopped turn keep running [#66409](https://github.com/pingdotgg/t3code/pull/66409)
- [4282b294cc](https://github.com/pingdotgg/t3code/commit/4282b294cceae18ef7a1a237ff99cbb520cb4f07) perf(server): asking to move a thread skips its finished runs [#66495](https://github.com/pingdotgg/t3code/pull/66495)
- [781de2245a](https://github.com/pingdotgg/t3code/commit/781de2245adbdfc9cf7184d84a18e53f48281db6) fix(mobile): a Settings page tapped during Back no longer opens without a Back button [#66475](https://github.com/pingdotgg/t3code/pull/66475)
- [0ade78a05f](https://github.com/pingdotgg/t3code/commit/0ade78a05f20e5308acc30116ec5d8a75cee5e26) fix(desktop): SnapShots no longer wait forever for a silent shortcut helper [#66907](https://github.com/pingdotgg/t3code/pull/66907)
- [0cb30c0846](https://github.com/pingdotgg/t3code/commit/0cb30c08466576549415612c0b6f9b80f3f4e5f6) fix(server): preserve queue position when a promoted steer is declined [#66470](https://github.com/pingdotgg/t3code/pull/66470)
- [1696e9680a](https://github.com/pingdotgg/t3code/commit/1696e9680a85937cd38c4e62c437926ca925a02a) fix(mobile-nitro): rewind Android audio to zero before first play [#66940](https://github.com/pingdotgg/t3code/pull/66940)
- [c079add0db](https://github.com/pingdotgg/t3code/commit/c079add0db7db6f769b2744e7027e339ee302898) fix(server): comments stay when an agent rewords a queued message [#66562](https://github.com/pingdotgg/t3code/pull/66562)
- [23f6b94cbe](https://github.com/pingdotgg/t3code/commit/23f6b94cbeba7b0e940325fa92ad2a371eedef4e) fix(desktop): allow update checks after a malformed download event [#66590](https://github.com/pingdotgg/t3code/pull/66590)
- [87b5274a09](https://github.com/pingdotgg/t3code/commit/87b5274a090ceeb261005f1eca08d8dfcf91bdd1) fix(mobile): iOS local pages keep fixed bottom elements on screen [#66571](https://github.com/pingdotgg/t3code/pull/66571)
- [63ba0fd78c](https://github.com/pingdotgg/t3code/commit/63ba0fd78c053e3dc8791fc70bd0418dfc0c73d1) fix(server): waiting for a follow-up's result finds it after a restart and a later message [#66969](https://github.com/pingdotgg/t3code/pull/66969)
- [ed23520388](https://github.com/pingdotgg/t3code/commit/ed2352038869d77dda83d990cef760f60ead8651) fix(cli): t3 theme set prints refusals without a stack trace [#66601](https://github.com/pingdotgg/t3code/pull/66601)
- [f6faf3f663](https://github.com/pingdotgg/t3code/commit/f6faf3f6638677361394103793f6b738d4596e2c) fix(server): Antigravity turns stay open while the conversation is compacted [#66568](https://github.com/pingdotgg/t3code/pull/66568)
- [b610a27c2d](https://github.com/pingdotgg/t3code/commit/b610a27c2d46682296e667ce3b173c9505180e65) fix(server): Send now sends a held message while an agent's turn runs [#66580](https://github.com/pingdotgg/t3code/pull/66580)
- [4572ca3bba](https://github.com/pingdotgg/t3code/commit/4572ca3bbab9e87dd13d1b01702693e0017edb54) fix(server): Stop reaches running subagents on threads with many finished remote tasks [#66508](https://github.com/pingdotgg/t3code/pull/66508)
- [8c6f845aa2](https://github.com/pingdotgg/t3code/commit/8c6f845aa253c7059a3d597858167be4f444cb1c) fix(mobile-nitro): wrapped links open Wrapped, and the diff and chat list do less work [#66282](https://github.com/pingdotgg/t3code/pull/66282)
- [19aa7ec464](https://github.com/pingdotgg/t3code/commit/19aa7ec464e17c3b2534ce6cd790803b258bc01d) fix(mobile-nitro): keep the offline settle and snooze queue out of the cache directory [#67007](https://github.com/pingdotgg/t3code/pull/67007)
- [ec38add5e0](https://github.com/pingdotgg/t3code/commit/ec38add5e095629dc9991ee20edecee839546c38) fix(server): setting the clock back no longer holds a thread's next step for hours [#66546](https://github.com/pingdotgg/t3code/pull/66546)

## Nightly 6885 · 48 commits

### Web application and tests (12)

- [8a95560467](https://github.com/pingdotgg/t3code/commit/8a95560467d17206f1ef0aa12805bd3aa1a1018a) fix(web): explain which model new threads use without a saved default [#66645](https://github.com/pingdotgg/t3code/pull/66645)
- [65724f4a03](https://github.com/pingdotgg/t3code/commit/65724f4a03df1a436826866855f44e2f082834e8) fix(composer): @ picker keeps models found by provider or ID past a space [#67051](https://github.com/pingdotgg/t3code/pull/67051)
- [97b2598011](https://github.com/pingdotgg/t3code/commit/97b25980117ae54cb92e50fe26507b1fdd1a8493) fix(web): the Update all failure toast has a Copy error button [#66673](https://github.com/pingdotgg/t3code/pull/66673)
- [8fb9f6273b](https://github.com/pingdotgg/t3code/commit/8fb9f6273b833ca7644292281049bc3e554ec811) fix(web): slow attachments keep the order they were added in [#67083](https://github.com/pingdotgg/t3code/pull/67083)
- [0e038f1bed](https://github.com/pingdotgg/t3code/commit/0e038f1bed7704576fd98e99bb38f835df7ae445) fix(web): keep your dark theme when adding a light theme [#66739](https://github.com/pingdotgg/t3code/pull/66739)
- [3f5fed2241](https://github.com/pingdotgg/t3code/commit/3f5fed22414a558924869788ebe8741f509082c9) fix(web): Cite menu stays while command output scrolls beside the selection [#67106](https://github.com/pingdotgg/t3code/pull/67106)
- [172855d737](https://github.com/pingdotgg/t3code/commit/172855d73779bf6d7107c2da519961d395ab8815) fix(web): the Diff panel's branch search finds fix-login for "fix login" [#66738](https://github.com/pingdotgg/t3code/pull/66738)
- [fb3857f198](https://github.com/pingdotgg/t3code/commit/fb3857f198b9b6aaaa1e8a858ef69d2d05d5392c) fix(web): [Bug Hunter] find both Maintenance settings by their Updates heading [#66773](https://github.com/pingdotgg/t3code/pull/66773)
- [280b8e6752](https://github.com/pingdotgg/t3code/commit/280b8e6752fa0a04c7f4b16536596e00742372a1) perf(web): skip offscreen sidebar list animations on long thread lists [#66759](https://github.com/pingdotgg/t3code/pull/66759)
- [be657b8cac](https://github.com/pingdotgg/t3code/commit/be657b8cacb8d4e45f0da3cda13155425d97981c) fix(web): EPUB previews keep raised and lowered math in place [#66798](https://github.com/pingdotgg/t3code/pull/66798)
- [9f4b213675](https://github.com/pingdotgg/t3code/commit/9f4b21367507e3ad16e12f7bbd2cc7386dd559ab) fix(web): notebook previews show saved equations instead of the IPython object label [#66799](https://github.com/pingdotgg/t3code/pull/66799)
- [d6566965ad](https://github.com/pingdotgg/t3code/commit/d6566965ad263c7db8958daca69d29ed9a756dd3) fix(web): hide unassigned defaults from keybinding search [#66820](https://github.com/pingdotgg/t3code/pull/66820)

### Shared packages, tooling and dependencies (15)

- [57ebb553ba](https://github.com/pingdotgg/t3code/commit/57ebb553ba8ae6bef8d2b1a55564725352588765) fix(web): show the last file lines with word wrap off [#66622](https://github.com/pingdotgg/t3code/pull/66622)
- [c577f01949](https://github.com/pingdotgg/t3code/commit/c577f01949761a1c1d3b49a9544f58fede185c61) fix(opencode): MCP servers no longer stay registered after a thread unloads mid-add [#67021](https://github.com/pingdotgg/t3code/pull/67021)
- [cb3fd7393f](https://github.com/pingdotgg/t3code/commit/cb3fd7393fc9952baa1bf5804b922c0c8d988d9b) fix(mobile): keep composer above zero-height visible IMEs on Android [#66476](https://github.com/pingdotgg/t3code/pull/66476)
- [f1ca739119](https://github.com/pingdotgg/t3code/commit/f1ca739119305d8e26b3a4f553aec936b88ae286) fix(shared): hide module-specific test fixtures in diffs [#66651](https://github.com/pingdotgg/t3code/pull/66651)
- [5f2b801ab1](https://github.com/pingdotgg/t3code/commit/5f2b801ab1559f631c6c527265c73dc215ee1c36) perf(server): short command writes no longer copy the whole output tail [#67038](https://github.com/pingdotgg/t3code/pull/67038)
- [bed6d6c6a8](https://github.com/pingdotgg/t3code/commit/bed6d6c6a83fe1345f1727a15f22690dc7abead9) fix(providers): Cursor, Copilot and Pi load only skills the new message names [#67041](https://github.com/pingdotgg/t3code/pull/67041)
- [78d78dc924](https://github.com/pingdotgg/t3code/commit/78d78dc924cd083e0953d2847075b0d6c2bb1c1a) fix(server): keep user instructions ahead of automated prompts in handoffs [#66628](https://github.com/pingdotgg/t3code/pull/66628)
- [a917b8c4a7](https://github.com/pingdotgg/t3code/commit/a917b8c4a7a57230974fd6868b538b7c00d36408) fix(github): a refused token saved in Settings no longer advises gh auth login [#67073](https://github.com/pingdotgg/t3code/pull/67073)
- [b58114b026](https://github.com/pingdotgg/t3code/commit/b58114b0265e23c8d7920751a070df83919f839a) fix(shared): count setupTests files as tests in diffs [#66677](https://github.com/pingdotgg/t3code/pull/66677)
- [d8e81769b7](https://github.com/pingdotgg/t3code/commit/d8e81769b7db9e5a2e92e5930ed8c9f63a4cce9c) perf(server): update GitHub pull requests in one request [#66697](https://github.com/pingdotgg/t3code/pull/66697)
- [617fc3a444](https://github.com/pingdotgg/t3code/commit/617fc3a444c3c2d36c24991f8d3502978320f53d) fix(forgejo): a pasted gitea.com page clones its repository [#66715](https://github.com/pingdotgg/t3code/pull/66715)
- [d3758e0e74](https://github.com/pingdotgg/t3code/commit/d3758e0e74283a696c0dad760860450c23a7a9e6) fix(github): missing credential messages name what works on Enterprise Server hosts [#67074](https://github.com/pingdotgg/t3code/pull/67074)
- [5c14b41bc1](https://github.com/pingdotgg/t3code/commit/5c14b41bc1c83f08ac2f2ac54443167ab9043ab4) fix(server): skip local subagents before paging CLI thread lists [#66725](https://github.com/pingdotgg/t3code/pull/66725)
- [c36acf6adf](https://github.com/pingdotgg/t3code/commit/c36acf6adfafc6421c925b7b77b79b0778e4b626) fix(provider-core): say when an ACP agent refuses T3 Code's MCP servers [#67128](https://github.com/pingdotgg/t3code/pull/67128)
- [321ce107ea](https://github.com/pingdotgg/t3code/commit/321ce107ea4d4c5ff47a6e9fc5c07405eecf2d26) fix(mobile): Android launches in the selected app theme [#67133](https://github.com/pingdotgg/t3code/pull/67133)

### Desktop, server, mobile and other changes (21)

- [3b5266b40f](https://github.com/pingdotgg/t3code/commit/3b5266b40f6a413bb2b2d275558197f4a2adc5ba) fix(server): an answer after a restart still returns the turn's result [#66995](https://github.com/pingdotgg/t3code/pull/66995)
- [0f0d9f3d8a](https://github.com/pingdotgg/t3code/commit/0f0d9f3d8aa482a43d0f310542d9de649b23f7d9) fix(mobile): Android Back closes questions that have a Cancel button [#66619](https://github.com/pingdotgg/t3code/pull/66619)
- [9ccdd68cc2](https://github.com/pingdotgg/t3code/commit/9ccdd68cc2836a7bbd64e183d6257466356a606c) fix(server): use the local PR base branch before a same-named tag [#66655](https://github.com/pingdotgg/t3code/pull/66655)
- [8406784555](https://github.com/pingdotgg/t3code/commit/8406784555e24c284e5af426d715b0afc8f3de8b) fix(server): a slash in a commit message no longer drops feature/ from the branch [#66666](https://github.com/pingdotgg/t3code/pull/66666)
- [80e9d12fb7](https://github.com/pingdotgg/t3code/commit/80e9d12fb79da1dd5dabd1a97feb81691b08996b) fix(server): keep temporary worktrees with paused Git operations [#66636](https://github.com/pingdotgg/t3code/pull/66636)
- [9381ea5868](https://github.com/pingdotgg/t3code/commit/9381ea58682c4d3a21493cd4f3ec6ee30df37f95) fix(cli): t3 environment name and link print usage errors without a stack trace [#66689](https://github.com/pingdotgg/t3code/pull/66689)
- [bbf51f4aca](https://github.com/pingdotgg/t3code/commit/bbf51f4acac9688abaaec6e5b683a7e74fe9cb1b) fix(cli): t3 app prints its refusals without a stack trace [#66690](https://github.com/pingdotgg/t3code/pull/66690)
- [88a8185679](https://github.com/pingdotgg/t3code/commit/88a81856791424f5f57f2f40c56b8d4d4f2e939f) fix(server): moving a fork keeps the conversation it shows [#66680](https://github.com/pingdotgg/t3code/pull/66680)
- [d43d9ad183](https://github.com/pingdotgg/t3code/commit/d43d9ad183ea79ce10ec74cb86e14270cdf854f7) fix(server): keep peer follow-ups on finished delegated children from waking the parent [#66661](https://github.com/pingdotgg/t3code/pull/66661)
- [013bd1aaf4](https://github.com/pingdotgg/t3code/commit/013bd1aaf4ffb2e1e68c0690d7bf9308bde3fbc3) fix(server): launch completion notices survive a restart [#67080](https://github.com/pingdotgg/t3code/pull/67080)
- [626a164e03](https://github.com/pingdotgg/t3code/commit/626a164e033e152dc5557d06f1b87f07616fe9e0) fix(server): skip routine Vercel deployment comments in PR watches [#66704](https://github.com/pingdotgg/t3code/pull/66704)
- [adebd74078](https://github.com/pingdotgg/t3code/commit/adebd740786d6df885d43f58fb78ba680a40186a) fix(server): skip device discovery for known host labels [#66727](https://github.com/pingdotgg/t3code/pull/66727)
- [aecfb52b81](https://github.com/pingdotgg/t3code/commit/aecfb52b8163777f459f3b6fadd8608c64f6494c) fix(server): a scheduled task no longer stays Running after its run's thread is deleted [#66731](https://github.com/pingdotgg/t3code/pull/66731)
- [100faa1739](https://github.com/pingdotgg/t3code/commit/100faa1739917c8544ad5def10c10e4ec90a7e77) fix(release): stop stable and nightly builds when signing credentials are missing [#66755](https://github.com/pingdotgg/t3code/pull/66755)
- [415232e081](https://github.com/pingdotgg/t3code/commit/415232e081ac83061c3eb6ca8950c4e53ecab651) perf(server): skip relative path calculations for sibling checkpoint folders [#66720](https://github.com/pingdotgg/t3code/pull/66720)
- [9bc296024a](https://github.com/pingdotgg/t3code/commit/9bc296024ae8ac5fd9b78b8d1fe58c0308feabc2) fix(codex): honor the target instance’s configured effort when the model supports it [#66718](https://github.com/pingdotgg/t3code/pull/66718)
- [3ba10f40a5](https://github.com/pingdotgg/t3code/commit/3ba10f40a5de3506f5f72996027c193ab01dee78) fix(server): live command output shows when Claude's settings name the temp folder [#65928](https://github.com/pingdotgg/t3code/pull/65928)
- [053314a321](https://github.com/pingdotgg/t3code/commit/053314a3215607963f7e15f8ea2079afc483f5b9) fix(desktop): skip .deb updates when dpkg does not own the running app [#66762](https://github.com/pingdotgg/t3code/pull/66762)
- [3f51d1fd79](https://github.com/pingdotgg/t3code/commit/3f51d1fd79ff75087cf281c69edcee33f9847707) fix(server): stop a turn that starts after Stop when the provider refuses once [#66766](https://github.com/pingdotgg/t3code/pull/66766)
- [1953b37c84](https://github.com/pingdotgg/t3code/commit/1953b37c844653e1131c690266e7d642a20afb25) fix(mobile): keep the Android preview pane themed while localhost connects [#67134](https://github.com/pingdotgg/t3code/pull/67134)
- [8f88ab7b7c](https://github.com/pingdotgg/t3code/commit/8f88ab7b7c497713360bb7b6cd888e9d49809b8a) fix(server): a parent agent no longer misses a finished task after a failed steer [#66800](https://github.com/pingdotgg/t3code/pull/66800)
