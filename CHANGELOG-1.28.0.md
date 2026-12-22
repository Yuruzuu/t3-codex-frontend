# v1.28.0 · Nightly 6614 → 6627

- Based on [Nightly 6627](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261222.6627).
- Open the source thread directly from a message, agent launch or notice. Clicking the sender’s name leaves the message folded.
- Settings now has a telemetry level selector. Cancelled and unsent messages show their status above the message.
- The compact model picker respects the available window width and still opens **Favorites** first when compatible favorites exist.
- The manual **Check for updates** button, animated thinking rows, slash-command highlighting, per-turn diffs and rewind controls are preserved.

## Other changes

- With the matching server, switching providers in long threads uses less memory. Claude and Codex recover faster after Wi-Fi or VPN changes.
- Claude tries to move running tools into the background as soon as you steer. Background agents can request approval after the parent replies.
- The desktop app stops downloading updates automatically on laptops. You can still check manually.
- Saving a queued edit no longer flashes a focus ring around the composer. Cancelling a panel resize restores its width.
- Repeated searches in a PDF are faster. Copying a spreadsheet number no longer adds an apostrophe. Copy as PNG keeps list markers inside chat tables.
- The PR guide and workflow inbox support J and K on non-Latin keyboard layouts. A finished workflow step opens its thread again.
- On Windows, HTML previews in subfolders refresh when linked CSS or JavaScript files change.
- The matching server runs independent pull request checks in parallel. Threads that finished while you were away can open from a saved copy.

All 82 upstream commits are listed once. The ZIP contains the web build. Server, desktop, CLI and mobile changes require their respective updates.

## Web application and tests (23)

- [3db1315dfa](https://github.com/pingdotgg/t3code/commit/3db1315dfaf3789a280b2fef357c394b823cbf3c) fix(web): hide emptied group headings when dragging across sections [#62868](https://github.com/pingdotgg/t3code/pull/62868)
- [39b9e809b6](https://github.com/pingdotgg/t3code/commit/39b9e809b628a88060361936004a754e2f1d3fb3) fix(web): model name matches the heading size in the model picker [#63091](https://github.com/pingdotgg/t3code/pull/63091)
- [2f1300481e](https://github.com/pingdotgg/t3code/commit/2f1300481edc7faab019787dbac700ac4869f6bd) feat(web): open the thread a message, launch or notice came from in one click [#62957](https://github.com/pingdotgg/t3code/pull/62957)
- [d35a5ff325](https://github.com/pingdotgg/t3code/commit/d35a5ff3257c85b83cfe08030cf7277b4801120e) fix(web): SnapShot shortcut check ignores disabled and other-platform keybindings [#62850](https://github.com/pingdotgg/t3code/pull/62850)
- [15b8128ff0](https://github.com/pingdotgg/t3code/commit/15b8128ff0f0286566f923a74776a2e0b4424d47) fix(web): SQLite previews open databases whose indexes use a custom collation [#62861](https://github.com/pingdotgg/t3code/pull/62861)
- [bb67dbd237](https://github.com/pingdotgg/t3code/commit/bb67dbd237b238a9c9fcf2920d253836d7618c3b) feat(settings): tiered telemetry system [#56412](https://github.com/pingdotgg/t3code/pull/56412)
- [35fa1f00db](https://github.com/pingdotgg/t3code/commit/35fa1f00db47b7ed075bf78155a671a5dcae486b) chore(i18n): move General Translation v12 from prerelease to stable [#59024](https://github.com/pingdotgg/t3code/pull/59024)
- [1573f0f8cb](https://github.com/pingdotgg/t3code/commit/1573f0f8cb06d92c2968a9fffb9dc03a62d351e6) fix(terminal-ghostty): map legacy Ctrl+I, Ctrl+M, Ctrl+[, and `Ctrl+@` to plain control bytes [#62681](https://github.com/pingdotgg/t3code/pull/62681)
- [0dd2d9ba3d](https://github.com/pingdotgg/t3code/commit/0dd2d9ba3dff29e4d72f67c1f55fbf2a45228954) fix(web): restore the current panel width when a drag is cancelled [#62852](https://github.com/pingdotgg/t3code/pull/62852)
- [14ac87c51f](https://github.com/pingdotgg/t3code/commit/14ac87c51f4f7ffcc5cb6bb493a7d65abd977f07) fix: cancelled and unsent messages say so in the label above them [#63018](https://github.com/pingdotgg/t3code/pull/63018)
- [dd28c4f1a0](https://github.com/pingdotgg/t3code/commit/dd28c4f1a031abac4394d6087627a43d18cbfeac) fix(web): Copy as PNG keeps bullets and numbers from lists in chat tables [#62849](https://github.com/pingdotgg/t3code/pull/62849)
- [3f0f4bf7a8](https://github.com/pingdotgg/t3code/commit/3f0f4bf7a8ca3534e243789dfa141da7da07e535) fix(web,mobile): settings search finds the Read aloud rows and Colors & themes [#62832](https://github.com/pingdotgg/t3code/pull/62832)
- [6680f5080f](https://github.com/pingdotgg/t3code/commit/6680f5080f9cd4bd1fb62d7a50e0513b930e7698) perf(web): decode RTF source bytes via UTF-16LE and copy plain text runs [#62835](https://github.com/pingdotgg/t3code/pull/62835)
- [5c79e00fd0](https://github.com/pingdotgg/t3code/commit/5c79e00fd0b66a1c70d620cf0c317756dddaca72) fix(web): show file names inside dot folders like .github/ in chat code block headers [#62829](https://github.com/pingdotgg/t3code/pull/62829)
- [490299b13f](https://github.com/pingdotgg/t3code/commit/490299b13f224ea9fe8b1775608489400036fbff) fix(web): J and K step the PR guide and workflow inbox on non-Latin keyboard layouts [#62925](https://github.com/pingdotgg/t3code/pull/62925)
- [126a9d6cee](https://github.com/pingdotgg/t3code/commit/126a9d6cee67ec9e5c18f5b492a8515b5ee84a16) fix(web): saving a queued edit no longer flashes a focus ring around the composer [#62880](https://github.com/pingdotgg/t3code/pull/62880)
- [1e11f3fa86](https://github.com/pingdotgg/t3code/commit/1e11f3fa86387d5fa04a46388d9a66d63ce2582b) perf(web): fold PDF page text once during extraction for repeat find [#62749](https://github.com/pingdotgg/t3code/pull/62749)
- [05c02fc55c](https://github.com/pingdotgg/t3code/commit/05c02fc55cc1cfe3965f61e117b9280f635a437c) fix(web): copied spreadsheet numbers no longer gain a stray apostrophe [#62920](https://github.com/pingdotgg/t3code/pull/62920)
- [46cddef095](https://github.com/pingdotgg/t3code/commit/46cddef095f1846388e8b6c510d44d7b760dd582) fix(server): record the size of images an agent views so chats can hold their space [#62712](https://github.com/pingdotgg/t3code/pull/62712)
- [902afd3a0e](https://github.com/pingdotgg/t3code/commit/902afd3a0e195f98d76cd7494f84b93883ab9134) fix(web): a finished workflow step's thread opens from its run again [#62715](https://github.com/pingdotgg/t3code/pull/62715)
- [cd9fb91cb9](https://github.com/pingdotgg/t3code/commit/cd9fb91cb95b4683aa534e5a5e492839c2d155aa) fix(web): Polish hidden counts read '1 ukryty' and 'Do 2 sesji' [#62734](https://github.com/pingdotgg/t3code/pull/62734)
- [7838e259d0](https://github.com/pingdotgg/t3code/commit/7838e259d0199007a6ed683240885b551c177d71) fix(web): RTF preview shows symbols inserted in Word [#62709](https://github.com/pingdotgg/t3code/pull/62709)
- [00bb98699e](https://github.com/pingdotgg/t3code/commit/00bb98699e57dd73b8b535ef8f479b2dbef5463b) refactor(terminal-ghostty): find terminal links with a few general patterns [#62883](https://github.com/pingdotgg/t3code/pull/62883)

## Shared packages and tooling without web changes (27)

- [28f2c2db5c](https://github.com/pingdotgg/t3code/commit/28f2c2db5c8643969a3e4d81e9426f96ad079212) fix(server): Claude and Codex no longer hang for minutes after a VPN or Wi-Fi change [#62515](https://github.com/pingdotgg/t3code/pull/62515)
- [31b78de9f4](https://github.com/pingdotgg/t3code/commit/31b78de9f42f0b8bbbd8f7082a66fcbd5905a952) feat(connect): new links can pin an ML-DSA relay key [#63019](https://github.com/pingdotgg/t3code/pull/63019)
- [8711cb2b2c](https://github.com/pingdotgg/t3code/commit/8711cb2b2c370f9b08e8f6669327cf4b04255978) feat(connect): environments tell the relay when they can verify a newer mint key [#63006](https://github.com/pingdotgg/t3code/pull/63006)
- [0a2437bc0d](https://github.com/pingdotgg/t3code/commit/0a2437bc0dad07f3cfc57de21579fc85be643dd6) feat(connect): linked environments can verify ML-DSA relay tokens [#62996](https://github.com/pingdotgg/t3code/pull/62996)
- [17719dd5d7](https://github.com/pingdotgg/t3code/commit/17719dd5d79a6235a9d8d611e0aa50cf2a08902f) fix(provider-core): keep MCP sign-in available when another thread connects [#63065](https://github.com/pingdotgg/t3code/pull/63065)
- [66e0286e97](https://github.com/pingdotgg/t3code/commit/66e0286e97f65a16534a262b1c8b461f1ad253bb) fix(mobile): the terminal's Ctrl key works with / and digits [#62684](https://github.com/pingdotgg/t3code/pull/62684)
- [d7ae50af62](https://github.com/pingdotgg/t3code/commit/d7ae50af6230a66abb3f25c127ba1f14a91b3c64) fix(mobile): apply `<style>` blocks in SVG images [#58959](https://github.com/pingdotgg/t3code/pull/58959)
- [faba2b6b45](https://github.com/pingdotgg/t3code/commit/faba2b6b4592dddd8d43740419de2433c722afa4) fix(gitlab): links written with + for the title now open [#62828](https://github.com/pingdotgg/t3code/pull/62828)
- [1f390264c0](https://github.com/pingdotgg/t3code/commit/1f390264c0da56bddda2260130c786ad76c3e0be) perf(server): switching providers in a long thread no longer reads its whole history [#62961](https://github.com/pingdotgg/t3code/pull/62961)
- [0aabe83fbb](https://github.com/pingdotgg/t3code/commit/0aabe83fbb3847c7d4ef9ef197b52d56119839de) fix(server): agents see that a moved thread continues on another machine [#63021](https://github.com/pingdotgg/t3code/pull/63021)
- [a8e5683315](https://github.com/pingdotgg/t3code/commit/a8e56833156db8a32de43352b1c199768c4b17f1) perf(shared): cache parsed reply tree and alignment for read-aloud [#62824](https://github.com/pingdotgg/t3code/pull/62824)
- [1e89ac0702](https://github.com/pingdotgg/t3code/commit/1e89ac07022f8de2b56fee0d2b8cdbbc6f83c157) feat(marketing): the homepage leads with your own subscription and the mobile app [#62594](https://github.com/pingdotgg/t3code/pull/62594)
- [146d4b690b](https://github.com/pingdotgg/t3code/commit/146d4b690b0a8f9b92916c4ae0b991fcd708c31e) fix(voice): Read aloud says ⌘↩ as "Command Return" [#62831](https://github.com/pingdotgg/t3code/pull/62831)
- [7d71ff4045](https://github.com/pingdotgg/t3code/commit/7d71ff4045cd6de1496a5296b903b09c7f2451f6) fix(github): pasted release, commit list, actions, wiki, and README URLs clone the repository [#62822](https://github.com/pingdotgg/t3code/pull/62822)
- [7a5ba4418b](https://github.com/pingdotgg/t3code/commit/7a5ba4418b2655a93bb2ad45bb9fc5ab0115f9de) fix(server): CLI settings writes no longer drop a concurrent update [#62819](https://github.com/pingdotgg/t3code/pull/62819)
- [8e08b98af9](https://github.com/pingdotgg/t3code/commit/8e08b98af9bcba7118725e8874b7a624221f5dc8) feat(connect): let linked environments follow a relay mint key rotation [#58464](https://github.com/pingdotgg/t3code/pull/58464)
- [c412042c0d](https://github.com/pingdotgg/t3code/commit/c412042c0da5426b37d444007729f88f3de5c321) fix(mobile-nitro): thread switches, prompt suggestions and loading earlier activity no longer flicker or blank [#62239](https://github.com/pingdotgg/t3code/pull/62239)
- [c0594dce53](https://github.com/pingdotgg/t3code/commit/c0594dce5393fc91b2f869f2fbce3e022afb6dad) fix(desktop): bump Electron to 44.13.3 for Node 24.24.0 and Chromium security fixes [#62951](https://github.com/pingdotgg/t3code/pull/62951)
- [48e3fbb12c](https://github.com/pingdotgg/t3code/commit/48e3fbb12cf5a86ce2be51ad35f8dc023b8a6d53) chore(deps): bump Node to 26.15.1 for its security fixes [#62945](https://github.com/pingdotgg/t3code/pull/62945)
- [31c4531333](https://github.com/pingdotgg/t3code/commit/31c4531333dbb4b1e9c682cace5c9a42e19900cb) fix(client-runtime): threads that started and finished while you were away open from a saved copy [#62755](https://github.com/pingdotgg/t3code/pull/62755)
- [2be5c3ca09](https://github.com/pingdotgg/t3code/commit/2be5c3ca09fb9de0ed277f01fcec7202ebeff351) fix(server): context handoff delivery no longer rewrites the full history [#62926](https://github.com/pingdotgg/t3code/pull/62926)
- [03c098d659](https://github.com/pingdotgg/t3code/commit/03c098d659c5353af57749019392de05a951368b) fix(client-runtime): a silent LAN route no longer holds back a Tailscale route that already answered [#62693](https://github.com/pingdotgg/t3code/pull/62693)
- [ee863835c4](https://github.com/pingdotgg/t3code/commit/ee863835c4d3250d90447a7861e926dcbb3e5a82) fix(server): a tool OOM kill no longer stops its Linux agent scope [#62698](https://github.com/pingdotgg/t3code/pull/62698)
- [458c6bdc14](https://github.com/pingdotgg/t3code/commit/458c6bdc1440806e6555ff7bd318b7f7818e54e8) refactor(server): agents read RTF, notebook, EPUB and OpenDocument files themselves [#62915](https://github.com/pingdotgg/t3code/pull/62915)
- [b2ffc41d0c](https://github.com/pingdotgg/t3code/commit/b2ffc41d0c1ccc7d40db510d5795ae6cc9420e34) fix(client-runtime): review order puts a folder's index before files that import it as "." [#62758](https://github.com/pingdotgg/t3code/pull/62758)
- [1a1b2b2166](https://github.com/pingdotgg/t3code/commit/1a1b2b21663ec4a4fe4015b5f782c478fb75ac2b) refactor(server): agents read Office files through BetterOffice [#62893](https://github.com/pingdotgg/t3code/pull/62893)
- [283b43b3c7](https://github.com/pingdotgg/t3code/commit/283b43b3c736367959b29f8c1e9317c25f6f16b2) fix(notifications): keep single-command outcomes visible [#62887](https://github.com/pingdotgg/t3code/pull/62887)

## Other upstream changes (32)

- [4d9c2557b4](https://github.com/pingdotgg/t3code/commit/4d9c2557b4a77db122e70b707b171fb2ab1d6c04) feat(relay): record applied publish proofs on the agent-activity row [#63081](https://github.com/pingdotgg/t3code/pull/63081)
- [fd21d9cf44](https://github.com/pingdotgg/t3code/commit/fd21d9cf44607c0d5630f08239923d2c704409d4) fix(server): keep unfinished repo status refreshes when another repo finishes [#62818](https://github.com/pingdotgg/t3code/pull/62818)
- [fc85040aeb](https://github.com/pingdotgg/t3code/commit/fc85040aebdb6be03ee626d9f1d826c270dbc586) fix(server): accept PID 1 owner records when tracking provider processes [#62856](https://github.com/pingdotgg/t3code/pull/62856)
- [5ebcb641d0](https://github.com/pingdotgg/t3code/commit/5ebcb641d02c6367c33fcd8a970cf66fa60a48c1) fix(mobile): files copied from other iOS apps paste into the composer [#59917](https://github.com/pingdotgg/t3code/pull/59917)
- [4e22fc7f6e](https://github.com/pingdotgg/t3code/commit/4e22fc7f6edc5c3d5f7801542ae52a7f21524465) fix(desktop): Restart to update waits for a running check when the download is gone [#63075](https://github.com/pingdotgg/t3code/pull/63075)
- [469edb64a7](https://github.com/pingdotgg/t3code/commit/469edb64a75b34db14b1e6b7ea8bbdaa79bf76e5) fix(server): the first message after a fresh scheduled run on another provider keeps the conversation [#63064](https://github.com/pingdotgg/t3code/pull/63064)
- [14831ac2c0](https://github.com/pingdotgg/t3code/commit/14831ac2c0b4b97ec31f865f159a144e5fca33d1) fix(server): a restart continuation whose prompt was dropped starts again [#63062](https://github.com/pingdotgg/t3code/pull/63062)
- [f0836ddf12](https://github.com/pingdotgg/t3code/commit/f0836ddf12e88d97c55392723bbf6c2bbee4fa25) fix(server): regex content search keeps repeated spaces after (?-x) [#63056](https://github.com/pingdotgg/t3code/pull/63056)
- [8fb94e0c36](https://github.com/pingdotgg/t3code/commit/8fb94e0c36266cc83c7b5e5d9b82715bde47f953) fix(server): prefer the longest exact custom word match [#62860](https://github.com/pingdotgg/t3code/pull/62860)
- [10120da4d8](https://github.com/pingdotgg/t3code/commit/10120da4d82fc0875d2f21bbaf65039c35d6eccb) ci(mobile): enable Vite+ remote task cache for @t3tools/mobile tests [#59976](https://github.com/pingdotgg/t3code/pull/59976)
- [0bc423b8c6](https://github.com/pingdotgg/t3code/commit/0bc423b8c6ad2f476ae89052cb2b7d1a68ab45af) fix(mobile): Thai drafts with stacked marks no longer flicker the iOS composer [#55186](https://github.com/pingdotgg/t3code/pull/55186)
- [1b8ad52bd2](https://github.com/pingdotgg/t3code/commit/1b8ad52bd2da8875f3fdfa579ee7c84821f60565) fix(mobile): iOS tab bar names follow the app language [#49698](https://github.com/pingdotgg/t3code/pull/49698)
- [158882e5e3](https://github.com/pingdotgg/t3code/commit/158882e5e336d8c54273bf3ecff70eb4e53e689b) fix(mobile): Android diff viewer tests compile again [#49206](https://github.com/pingdotgg/t3code/pull/49206)
- [6c44d854aa](https://github.com/pingdotgg/t3code/commit/6c44d854aae42266a421c00ef9635b7f73fe4922) fix(mobile): Android app no longer hidden on Google Play for devices without a camera [#48400](https://github.com/pingdotgg/t3code/pull/48400)
- [0918c8510c](https://github.com/pingdotgg/t3code/commit/0918c8510c3c025bab7dfb2f472df908317799ba) fix(server): format zoned split clock ranges after a sentence boundary [#62848](https://github.com/pingdotgg/t3code/pull/62848)
- [adbf694c6e](https://github.com/pingdotgg/t3code/commit/adbf694c6e32d905f58bf8ac82e7d6aee7f22625) perf(server): deleting or exporting a long thread no longer reads all its tool output [#62966](https://github.com/pingdotgg/t3code/pull/62966)
- [424926e287](https://github.com/pingdotgg/t3code/commit/424926e287839a03ad0ecca95090303a60114677) fix(server): Claude background agents can ask for approval after the parent replies [#62971](https://github.com/pingdotgg/t3code/pull/62971)
- [8abd7af694](https://github.com/pingdotgg/t3code/commit/8abd7af6948a15170f8af276f455cc9917122f54) fix(desktop): holding ⌘Q quits when macOS sends no key repeats [#63001](https://github.com/pingdotgg/t3code/pull/63001)
- [088c6cf1e4](https://github.com/pingdotgg/t3code/commit/088c6cf1e4025a83b4594f4270f4887a857a3420) perf(relay): keep down tunnels for 2 hours before deleting them [#62998](https://github.com/pingdotgg/t3code/pull/62998)
- [3bf039003b](https://github.com/pingdotgg/t3code/commit/3bf039003b57cdafdc3bb21e30d94f8ddee6417b) fix(mobile-nitro): a dropped connection no longer closes an open attachment, and Tools failures show as an alert [#62910](https://github.com/pingdotgg/t3code/pull/62910)
- [4e49193606](https://github.com/pingdotgg/t3code/commit/4e49193606941a8313b378ac9e81099477b93150) fix(server): stop reading tracked repositories once the diff byte budget is spent [#62969](https://github.com/pingdotgg/t3code/pull/62969)
- [b9f893d2c0](https://github.com/pingdotgg/t3code/commit/b9f893d2c0e9f1ec7d4d951dd4b44189b8e954de) fix(server): a late notice from an earlier Claude run no longer ends a resumed agent [#53010](https://github.com/pingdotgg/t3code/pull/53010)
- [caaa8a86c8](https://github.com/pingdotgg/t3code/commit/caaa8a86c8e6eeda3bd80b01cd0ab70978434d9a) fix(server): HTML previews in subfolders reload when their CSS or JS changes on Windows [#62771](https://github.com/pingdotgg/t3code/pull/62771)
- [26b9b32b12](https://github.com/pingdotgg/t3code/commit/26b9b32b1294143e478a5f4d373d7a9cb51bc749) fix(updates): laptops no longer download updates in the background [#62756](https://github.com/pingdotgg/t3code/pull/62756)
- [6c029358c3](https://github.com/pingdotgg/t3code/commit/6c029358c357dba5f431eba1087d69909ef2bf04) perf(relay): reuse a ready tunnel without fetching its token again [#62936](https://github.com/pingdotgg/t3code/pull/62936)
- [39bff0816b](https://github.com/pingdotgg/t3code/commit/39bff0816bc46d55cc957d49cfb7530c5088e094) fix(server): automatic provider updates install when T3 Code is closed daily [#62932](https://github.com/pingdotgg/t3code/pull/62932)
- [1e3b5b8dd6](https://github.com/pingdotgg/t3code/commit/1e3b5b8dd66217513a659d4bbcb5e5395edc7a57) fix(server): switching providers no longer runs out of memory on large commands [#62917](https://github.com/pingdotgg/t3code/pull/62917)
- [f13285daba](https://github.com/pingdotgg/t3code/commit/f13285daba052d0b10e38145fe42e0ddc9093e0c) fix(server): try backgrounding Claude tools immediately when users steer [#62921](https://github.com/pingdotgg/t3code/pull/62921)
- [c9374aae44](https://github.com/pingdotgg/t3code/commit/c9374aae4454092136e2226e3a84b59f652eca66) perf(server): run independent pull request checks in parallel [#62923](https://github.com/pingdotgg/t3code/pull/62923)
- [aca18b0201](https://github.com/pingdotgg/t3code/commit/aca18b0201c0f0a510971bf6986f975f57ef953a) fix(server): stopping the Windows service cancels an update's database copy [#62862](https://github.com/pingdotgg/t3code/pull/62862)
- [d437477b83](https://github.com/pingdotgg/t3code/commit/d437477b839b9da08ee78d442b6b82ea536422f1) fix(server): low-memory notice no longer counts file cache as agent memory [#62903](https://github.com/pingdotgg/t3code/pull/62903)
- [453711afdd](https://github.com/pingdotgg/t3code/commit/453711afdd867b0091a9e8ff779635d43c9dab0d) fix(server): report console.count and console.timeEnd in html_preview [#62718](https://github.com/pingdotgg/t3code/pull/62718)
