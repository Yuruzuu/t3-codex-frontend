# v1.38.0 · Nightly 6898 → 6911

- Updated to [Nightly 6911](https://github.com/pingdotgg/t3code/releases/tag/v0.1.19-nightly.20261228.6911).
- T3 Connect now reports outages through status.t3.codes, links machines without waiting on slow DNS, and stays responsive under database load.
- Interrupted compaction resumes and queued messages send after a server restart. Linux services restart without killing applications opened from T3 Code.
- Large repositories can save checkpoints after Git LFS preparation times out. Slow Windows disk writes no longer freeze the server.
- The Favorites-first picker, compact composer, task drawer, live working pill, animated traces, per-turn diffs, usage tiles and manual update button carry forward.

## Other changes

- Settings search finds every browser setting under Browsing and every relevant Composer and Updates heading. German and Swedish update intervals use their localized text.
- The Diff panel restores the line you left after changing scope and keeps the selected repository. Pull request Code tabs restore their line per commit.
- Markdown search reuses rendered output when searching a file. Notebook previews show pasted images and RTF Word-form previews preserve form checkboxes.
- A floating preview no longer covers the open sidebar. Browser navigation inside HTML previews remains in the preview.
- Context meters discard the previous provider's limit after a provider switch. Attachment and image references are preserved in Markdown previews.

## With the matching desktop and server

- T3 Connect sign-in timeouts identify the actual cause. Notify-on-completion watches survive server restarts.
- Project decoding, archived thread lists and delegated waits use less server work. The busiest machine joins stay responsive.
- Windows home paths open the correct project folder. GitLab merge-request previews use one glab call.
- Linux tray behavior works when the tray starts after T3 Code. A disconnected host keeps its last-known version.

All [85 upstream commits](https://github.com/pingdotgg/t3code/compare/3d592c3f6405fc5fd3e51c00d76ab255c98f9fb2...1be7e267b44342544bbde1aceb999282330f6e98) appear once below. The ZIP contains the web build. Server, desktop, CLI and mobile changes require their respective updates.

## Web application and tests (20)

- [aff4b6a104](https://github.com/pingdotgg/t3code/commit/aff4b6a1040ceb47a71247e02deca1050c95791c) fix(web): notebook previews show pictures pasted into Markdown cells [#67053](https://github.com/pingdotgg/t3code/pull/67053)
- [46a97e28d4](https://github.com/pingdotgg/t3code/commit/46a97e28d4d3348ca931211d75cc331e692108da) fix(web): context meter drops the previous provider's limit on a provider switch [#67340](https://github.com/pingdotgg/t3code/pull/67340)
- [a6012798c6](https://github.com/pingdotgg/t3code/commit/a6012798c60753abb7ae773a6c6b796dcfe7b186) fix(web): close the empty stash when switching threads [#67098](https://github.com/pingdotgg/t3code/pull/67098)
- [989c60484c](https://github.com/pingdotgg/t3code/commit/989c60484cdb0288d35c5a91900f01151423484e) fix(web): settings search finds every browser setting under Browsing [#67092](https://github.com/pingdotgg/t3code/pull/67092)
- [fa1b68668c](https://github.com/pingdotgg/t3code/commit/fa1b68668c4e8b0bf22cdf5202fdf1f8cd27c1f7) fix(clients): mark a disconnected host's version as last known [#67360](https://github.com/pingdotgg/t3code/pull/67360)
- [f780c67c4f](https://github.com/pingdotgg/t3code/commit/f780c67c4f6e353d7e29374cea0b997d0ecd9521) fix(web): a project's Archive setting is titled with the action in every language [#67396](https://github.com/pingdotgg/t3code/pull/67396)
- [b7f29a95d6](https://github.com/pingdotgg/t3code/commit/b7f29a95d6a82986cebee85d2e522dd5e7936c77) fix(web): Diff panel returns to the line you left after a scope change [#67408](https://github.com/pingdotgg/t3code/pull/67408)
- [3709c0348f](https://github.com/pingdotgg/t3code/commit/3709c0348fcd6bcb5f776e4a2f3ea222f12cccc8) fix(web): pairing link dialog shows full endpoint descriptions beside the QR code [#67410](https://github.com/pingdotgg/t3code/pull/67410)
- [6c8855c545](https://github.com/pingdotgg/t3code/commit/6c8855c545067d92eb95b50b6fed604dd6876488) fix(web): [Bug Hunter] settings search finds Show skills in slash menu under Composer [#67132](https://github.com/pingdotgg/t3code/pull/67132)
- [bff2ef10b5](https://github.com/pingdotgg/t3code/commit/bff2ef10b53011cbaa008829dfee63397ab503b0) fix(web): match only the destination checkout in Move to project [#67145](https://github.com/pingdotgg/t3code/pull/67145)
- [d6398f34a2](https://github.com/pingdotgg/t3code/commit/d6398f34a21ee181aa29a33588493c49ebccff24) fix(web): pull request Code tab returns to the line you left in each commit [#67418](https://github.com/pingdotgg/t3code/pull/67418)
- [ea01e1abe9](https://github.com/pingdotgg/t3code/commit/ea01e1abe939b5488ef455e88e0b0f1e9d1bb361) fix(web): floating preview no longer covers the open sidebar [#67172](https://github.com/pingdotgg/t3code/pull/67172)
- [b86a2985c7](https://github.com/pingdotgg/t3code/commit/b86a2985c77dcf1cdb61abc3172a14b9713601e2) fix(web): Back and Forward no longer step through pages inside an HTML file [#67140](https://github.com/pingdotgg/t3code/pull/67140)
- [e997bff396](https://github.com/pingdotgg/t3code/commit/e997bff3967abd43c18c7dc85274932c00d932f2) fix(web): / and $ menus no longer lag with hundreds of skills [#67071](https://github.com/pingdotgg/t3code/pull/67071)
- [4538abc5a5](https://github.com/pingdotgg/t3code/commit/4538abc5a5962bc7843423b69406dc8fb29a5796) perf(web): reuse rendered Markdown when searching a file [#67179](https://github.com/pingdotgg/t3code/pull/67179)
- [f7e627fd70](https://github.com/pingdotgg/t3code/commit/f7e627fd70a2e367b69cddf31ff962b463bffbe1) fix(web): lines copied from a large text file preview keep their blank lines [#67204](https://github.com/pingdotgg/t3code/pull/67204)
- [27eacd6147](https://github.com/pingdotgg/t3code/commit/27eacd6147d9e4ded3ea6e87c6e717e6363fbac2) fix(web): RTF previews show the check boxes of Word forms [#67197](https://github.com/pingdotgg/t3code/pull/67197)
- [2b610f090c](https://github.com/pingdotgg/t3code/commit/2b610f090c2957755134a851e18c2dc037b1d6b4) fix(web): find settings by the heading they appear under [#67188](https://github.com/pingdotgg/t3code/pull/67188)
- [4bb46aff5b](https://github.com/pingdotgg/t3code/commit/4bb46aff5b632145022c25c43184ef0f4e17a876) fix(i18n): German and Swedish status check intervals no longer fall back to English [#67200](https://github.com/pingdotgg/t3code/pull/67200)
- [1be7e267b4](https://github.com/pingdotgg/t3code/commit/1be7e267b44342544bbde1aceb999282330f6e98) fix(web): keep GitHub owner capitalization in settings [#67242](https://github.com/pingdotgg/t3code/pull/67242)

## Shared packages, tooling and dependencies (22)

- [f4676a88a2](https://github.com/pingdotgg/t3code/commit/f4676a88a290e767e5c4a8f47d3c4c0734c7d34b) fix(usage): Pi sessions count as T3 Code's in Wrapped [#67012](https://github.com/pingdotgg/t3code/pull/67012)
- [0a80af2b16](https://github.com/pingdotgg/t3code/commit/0a80af2b16242e776d7be9e2def17f7eb995e632) fix(server): skip a return compaction the thread no longer needs [#67315](https://github.com/pingdotgg/t3code/pull/67315)
- [dc2391ad5e](https://github.com/pingdotgg/t3code/commit/dc2391ad5e03d13704ec624f504da16ce8b2987b) fix(clients): a queued message no longer blocks the next send if its reply is delayed [#67009](https://github.com/pingdotgg/t3code/pull/67009)
- [871152739a](https://github.com/pingdotgg/t3code/commit/871152739a6194a8eae78b5852a8ac1a1282c378) perf(gitlab): fetch merge request previews with one glab call [#67058](https://github.com/pingdotgg/t3code/pull/67058)
- [ad649f69be](https://github.com/pingdotgg/t3code/commit/ad649f69beaeeb1a01db5cdb2c2cf15b465552fa) fix(clients): a recorded steer no longer blocks the next send while its reply is late [#67022](https://github.com/pingdotgg/t3code/pull/67022)
- [1e9c21b063](https://github.com/pingdotgg/t3code/commit/1e9c21b063e952573dcf60dcb27fc85e6df2818d) fix(web): keep replies below images the agent viewed [#67006](https://github.com/pingdotgg/t3code/pull/67006)
- [f04cb7a699](https://github.com/pingdotgg/t3code/commit/f04cb7a699fab665f28c0ca7d85653133b54635d) fix(client-runtime): a T3 Connect sign-in timeout no longer blames the host [#67363](https://github.com/pingdotgg/t3code/pull/67363)
- [a89e567220](https://github.com/pingdotgg/t3code/commit/a89e567220bc155d21d579d16a2158aeabd5ed41) fix(mobile): phones on a weak signal keep healthy connections [#64536](https://github.com/pingdotgg/t3code/pull/64536)
- [35bb4790b5](https://github.com/pingdotgg/t3code/commit/35bb4790b5eaa8b730afb52aad4da5911668328a) fix(shared): count screenshot test folders as test files in diffs [#67087](https://github.com/pingdotgg/t3code/pull/67087)
- [92bf6df93c](https://github.com/pingdotgg/t3code/commit/92bf6df93c1f647bb2d73b3a72266d62a4d32b9d) fix(client-runtime): remove 63 blank lines from running commands on older servers [#67102](https://github.com/pingdotgg/t3code/pull/67102)
- [5e040d9bd0](https://github.com/pingdotgg/t3code/commit/5e040d9bd00d1538f561eb769994b0bfc46ca71e) fix(server): new worktree requests move the thread instead of running git worktree add [#67386](https://github.com/pingdotgg/t3code/pull/67386)
- [e11b17f479](https://github.com/pingdotgg/t3code/commit/e11b17f4799a633707918c6035e3cbebd3bf3c1b) fix(client-runtime): Add project opens the right folder for Windows home paths [#67153](https://github.com/pingdotgg/t3code/pull/67153)
- [d93a448373](https://github.com/pingdotgg/t3code/commit/d93a44837343ceee05603d4124416441998001a2) fix(shared): count TypeScript build info as generated in diffs [#67157](https://github.com/pingdotgg/t3code/pull/67157)
- [9e0c9e661e](https://github.com/pingdotgg/t3code/commit/9e0c9e661e1c62bc16a2fd960634b6dee5ae2571) fix(shared): clear stale status text on tabbed command redraws [#67150](https://github.com/pingdotgg/t3code/pull/67150)
- [1df317c733](https://github.com/pingdotgg/t3code/commit/1df317c733921c33a904e90eb968d81cf0df0e51) fix(mobile-nitro): the model picker and composer show which account a model runs on [#67130](https://github.com/pingdotgg/t3code/pull/67130)
- [36bc0d351e](https://github.com/pingdotgg/t3code/commit/36bc0d351ef77ba9b71de1f9a02f0f6be4223cc2) fix(mobile): a closed app no longer keeps reconnecting to every machine [#65488](https://github.com/pingdotgg/t3code/pull/65488)
- [e6cb5839a9](https://github.com/pingdotgg/t3code/commit/e6cb5839a99eb4e4f0f28b3d8950c2bb068686df) fix(gitlab): report when the GitLab CLI times out [#67191](https://github.com/pingdotgg/t3code/pull/67191)
- [1bf639dafa](https://github.com/pingdotgg/t3code/commit/1bf639dafab17c60684a7a6e06292e999be70ab8) feat(infra): status.t3.codes tells people when T3 Connect is down [#67424](https://github.com/pingdotgg/t3code/pull/67424)
- [640f1bb736](https://github.com/pingdotgg/t3code/commit/640f1bb736f99aa89350fb5a645f51866364c451) fix(shared): keep the skill menu closed for price pairs like $3/$15 [#67193](https://github.com/pingdotgg/t3code/pull/67193)
- [917db87bc5](https://github.com/pingdotgg/t3code/commit/917db87bc5cc4351413fa96d8da6c5561138ee35) fix(opencode): citing a reply loads the skill your comment names, not one in the quote [#67479](https://github.com/pingdotgg/t3code/pull/67479)
- [3a8708bc45](https://github.com/pingdotgg/t3code/commit/3a8708bc456d4a667d3907d1003a6c3bd22a3231) fix(shared): preview M3U playlists labeled as audio as text [#67159](https://github.com/pingdotgg/t3code/pull/67159)
- [a61d400e2f](https://github.com/pingdotgg/t3code/commit/a61d400e2fc72ff3b5a2acee1c5a8b8ca2755246) fix(client-runtime): cloning a repository's .git folder suggests the repository name [#67208](https://github.com/pingdotgg/t3code/pull/67208)

## Desktop, server, mobile and other changes (43)

- [0aac38f4dc](https://github.com/pingdotgg/t3code/commit/0aac38f4dc0903f59ae704c738d705a710820cf3) fix(server): retry interrupted /compact and send queued messages after a restart [#67005](https://github.com/pingdotgg/t3code/pull/67005)
- [b84999807d](https://github.com/pingdotgg/t3code/commit/b84999807d44a94ec8dfa164b2c2d6dba3244a65) ci: pull requests that skip server tests are no longer blocked from merging [#67331](https://github.com/pingdotgg/t3code/pull/67331)
- [43601eee43](https://github.com/pingdotgg/t3code/commit/43601eee439a7e104c332b56ecb315b05d11e099) perf(server): decode Unicode text once for ordered search highlights [#67334](https://github.com/pingdotgg/t3code/pull/67334)
- [b479ca06fc](https://github.com/pingdotgg/t3code/commit/b479ca06fcd6131f6e19b4b1830d27cb15ea4525) fix(relay): agent activity gives way when the database is slow, so T3 Connect keeps working [#67348](https://github.com/pingdotgg/t3code/pull/67348)
- [4ec068ad44](https://github.com/pingdotgg/t3code/commit/4ec068ad44700d5d37eb7d3ad4ec1782bf8ee290) fix(relay): match the PlanetScale cluster at PS-1280 [#67359](https://github.com/pingdotgg/t3code/pull/67359)
- [ce75d7a6a5](https://github.com/pingdotgg/t3code/commit/ce75d7a6a50668eb95be47968e658329c51002c0) fix(server): persist notifyOnCompletion watches across server restarts [#67045](https://github.com/pingdotgg/t3code/pull/67045)
- [4a9448e1ae](https://github.com/pingdotgg/t3code/commit/4a9448e1ae4893d9ffb5efb687e7587110ecd00c) fix(cli): --ttl Infinity no longer crashes t3 auth and t3 pair with 'Invalid time value' [#67093](https://github.com/pingdotgg/t3code/pull/67093)
- [e504eb8c7c](https://github.com/pingdotgg/t3code/commit/e504eb8c7cc98fd2f2daed8e79fe79c1db397924) perf(relay): raise the Hyperdrive connection limit to 180 [#67362](https://github.com/pingdotgg/t3code/pull/67362)
- [c0916464ac](https://github.com/pingdotgg/t3code/commit/c0916464ac5847073a767ed22d7186f6a1e82171) fix(server): Macs no longer count memory in use as available [#67107](https://github.com/pingdotgg/t3code/pull/67107)
- [ef8f58e07b](https://github.com/pingdotgg/t3code/commit/ef8f58e07b87cdf63892476e9f7b1fdc13a0594e) fix(server): restarting the Linux service no longer kills apps opened with "Open in" [#67365](https://github.com/pingdotgg/t3code/pull/67365)
- [3f8d766dc0](https://github.com/pingdotgg/t3code/commit/3f8d766dc033ea664866e96bd35e54e6df94b051) fix(relay): delivery record cleanup keeps up, and no longer stalls every write [#67368](https://github.com/pingdotgg/t3code/pull/67368)
- [ff045989e1](https://github.com/pingdotgg/t3code/commit/ff045989e1de92437ff4ee4c543791d555bbd551) fix(mobile): tapping a folder in file search results no longer closes it afterwards [#67111](https://github.com/pingdotgg/t3code/pull/67111)
- [bdc4713e97](https://github.com/pingdotgg/t3code/commit/bdc4713e97d1cf3953497da5b8cc3a94ad5f36df) fix(desktop): closing to a Linux tray that started after T3 Code shows its icon [#67403](https://github.com/pingdotgg/t3code/pull/67403)
- [2fb783f839](https://github.com/pingdotgg/t3code/commit/2fb783f839fd2ee01d7703978df001a908c6685d) fix(server): a slow disk no longer freezes the server on Windows [#67004](https://github.com/pingdotgg/t3code/pull/67004)
- [562c6e033d](https://github.com/pingdotgg/t3code/commit/562c6e033d69223a1c5ed49e3a052a91cf2e7cda) perf(relay): the busiest joins take far less database time to plan [#67397](https://github.com/pingdotgg/t3code/pull/67397)
- [f293bc09dc](https://github.com/pingdotgg/t3code/commit/f293bc09dcf7036db439e6195f38202f8af22e75) perf(relay): Android notifications read an account's machines once, not one by one [#67399](https://github.com/pingdotgg/t3code/pull/67399)
- [b0d29c3edf](https://github.com/pingdotgg/t3code/commit/b0d29c3edf68858cf750ae31fb289bc71c904905) fix(relay): tunnel deletions wait after a Cloudflare rate limit, so hosts reconnect first [#67388](https://github.com/pingdotgg/t3code/pull/67388)
- [1f00ab814d](https://github.com/pingdotgg/t3code/commit/1f00ab814d683a432ced70429a98fc91864c1c30) fix(cli): t3 install prints refusals without a stack trace [#67144](https://github.com/pingdotgg/t3code/pull/67144)
- [01ab84ceb2](https://github.com/pingdotgg/t3code/commit/01ab84ceb286083324283d8230920a64c7a7c6e8) perf(relay): waiting for join requests no longer polls the database [#67391](https://github.com/pingdotgg/t3code/pull/67391)
- [f6b922e538](https://github.com/pingdotgg/t3code/commit/f6b922e5383a8c98d84244bc12dee25e7f36d8cd) fix(server): a new worktree starts after one dropped SSH connection [#67135](https://github.com/pingdotgg/t3code/pull/67135)
- [82a55f27de](https://github.com/pingdotgg/t3code/commit/82a55f27de99d31ba00d6366b2bfa6d43ddf716b) fix(relay): a slow sign-in write can no longer outlive its cleanup [#67422](https://github.com/pingdotgg/t3code/pull/67422)
- [e272d4a195](https://github.com/pingdotgg/t3code/commit/e272d4a195d0800d9681d62f1743155a570a89e8) fix(server): keep a stopped prompt when its completion is being saved [#67131](https://github.com/pingdotgg/t3code/pull/67131)
- [27c7a5357d](https://github.com/pingdotgg/t3code/commit/27c7a5357d035d19c78b8ab2ced40e184a50f943) fix(relay): an approved join request stays with the account that approved it [#67414](https://github.com/pingdotgg/t3code/pull/67414)
- [cd42fe4cc7](https://github.com/pingdotgg/t3code/commit/cd42fe4cc76b2e22f3452e13461b046467036e8e) fix(mobile): iOS thread header no longer shows Open in Devin as an unlabeled icon [#66557](https://github.com/pingdotgg/t3code/pull/66557)
- [4c5929e5ef](https://github.com/pingdotgg/t3code/commit/4c5929e5efc3611b503b68136280429552552a9e) fix(server): preserve Unicode spaces in MCP worktree base refs [#67161](https://github.com/pingdotgg/t3code/pull/67161)
- [8f9e611cea](https://github.com/pingdotgg/t3code/commit/8f9e611cead344e76bdf26e98f219fc817f7b984) fix(relay): a used link challenge stays recorded for as long as it could be accepted [#67439](https://github.com/pingdotgg/t3code/pull/67439)
- [9874732c5b](https://github.com/pingdotgg/t3code/commit/9874732c5b2cedcd814a38727ad1a95f992dfe13) fix(server): project tools say why a folder was refused [#67164](https://github.com/pingdotgg/t3code/pull/67164)
- [4e6e08a95d](https://github.com/pingdotgg/t3code/commit/4e6e08a95d3f60bfa2f522f5860162b6b8a113ce) fix(server): checkpoints no longer re-read every Git LFS file after a timeout [#67445](https://github.com/pingdotgg/t3code/pull/67445)
- [b663429d68](https://github.com/pingdotgg/t3code/commit/b663429d68987eb28ce7d2f5d7f2ee5f43da65d4) perf(relay): connecting to a machine that is off no longer writes to the database [#67395](https://github.com/pingdotgg/t3code/pull/67395)
- [5f3a3104c7](https://github.com/pingdotgg/t3code/commit/5f3a3104c70d836b6110ba45c939ff7ec4ce09c5) test(relay): one timed-out staging link no longer blocks every later relay deploy [#67456](https://github.com/pingdotgg/t3code/pull/67456)
- [ce63711166](https://github.com/pingdotgg/t3code/commit/ce637111660f42f4b6b4e369e46111aa1aeb2cbc) perf(server): avoid scanning run history when paging by question kind [#67185](https://github.com/pingdotgg/t3code/pull/67185)
- [cc4b68b989](https://github.com/pingdotgg/t3code/commit/cc4b68b989189cb27747ac3a9c9bf303d726fd5f) perf(server): stop rereading workflow signals a wait already rejected [#67184](https://github.com/pingdotgg/t3code/pull/67184)
- [a3887ce797](https://github.com/pingdotgg/t3code/commit/a3887ce797d163ad52742515b0a60fe3e8026127) perf(relay): linking a machine no longer waits for a slow DNS listing [#67461](https://github.com/pingdotgg/t3code/pull/67461)
- [f24f0555fa](https://github.com/pingdotgg/t3code/commit/f24f0555fa7eaa580fe578b1f92aa614e9a3c1e6) fix(server): one damaged row no longer stops checkpoint ref cleanup [#67474](https://github.com/pingdotgg/t3code/pull/67474)
- [17ce580a8f](https://github.com/pingdotgg/t3code/commit/17ce580a8fa6d5de60bcf62e78155c667b5a7942) fix(server): keep indentation in regex searches for a literal opening brace [#67209](https://github.com/pingdotgg/t3code/pull/67209)
- [c1757a285c](https://github.com/pingdotgg/t3code/commit/c1757a285c66ad06ac195b5d36d48f0190c11d7a) perf(server): speed up archived thread lists for agents [#67203](https://github.com/pingdotgg/t3code/pull/67203)
- [7eea83038b](https://github.com/pingdotgg/t3code/commit/7eea83038b3e34558f7ba366f9d06f3e85a1b702) perf(ci): verify required measurement archives in parallel [#67482](https://github.com/pingdotgg/t3code/pull/67482)
- [f3d8f48e6e](https://github.com/pingdotgg/t3code/commit/f3d8f48e6ea90d75679ad905ec3738e1469fca34) fix(server): starting a thread from an agent works outside a repository when Git is not in English [#67223](https://github.com/pingdotgg/t3code/pull/67223)
- [b52a185901](https://github.com/pingdotgg/t3code/commit/b52a185901e28120d4f0064292fdd48ab7db598c) perf(ci): fetch only the histories needed to size a pull request [#67483](https://github.com/pingdotgg/t3code/pull/67483)
- [b42fc42a20](https://github.com/pingdotgg/t3code/commit/b42fc42a20bd6aa18a5d291fef3b75a2fcf835bf) perf(connect): apps that signed in together no longer renew together [#67492](https://github.com/pingdotgg/t3code/pull/67492)
- [9148f743da](https://github.com/pingdotgg/t3code/commit/9148f743da875e68359856fae00cd23d44f7cb66) perf(server): skip result reads while a delegated task is still running [#67239](https://github.com/pingdotgg/t3code/pull/67239)
- [3e00cafd57](https://github.com/pingdotgg/t3code/commit/3e00cafd572e483a12aaaf9c6eeba19325656db6) fix(server): moving a thread with a slow checkout no longer retries forever [#67230](https://github.com/pingdotgg/t3code/pull/67230)
- [ebc7c0b817](https://github.com/pingdotgg/t3code/commit/ebc7c0b8178667d023c7c9bb372807ebfaed2631) perf(server): limit project decoding to the requested MCP page [#67232](https://github.com/pingdotgg/t3code/pull/67232)
