# v1.14.0 · Nightly 6412 → 6418

- Based on [Nightly 6418](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261218.6418). Choose a GitHub login for an owner under **Settings → Source control & issues → GitHub**. To override it for one repository, use the project's **Source control** settings. Supported agents such as Codex and Claude use the selected account on a matching server.
- New pairing links open their sharing panel automatically. Text attachments with unfamiliar extensions and `.rest` request files can open in the preview.
- Timestamps stay aligned when tool names wrap. Terminal links handle spaces in Go and TypeScript paths and jump to the right line for Ruby ERB errors.
- The manual **Check for updates** button remains visible on an up-to-date desktop with updates enabled. The compact composer and picker, slash-command highlighting, searchable question cards, task drawer, centered chat, pinned Thread Details, animated traces, usage tiles, per-file diffs and web menus are preserved.

Update the server and all connected clients before setting GitHub account overrides. An older client can discard them when changing the host account. A saved token or `GH_TOKEN` takes precedence.

## Other changes

- New pairing links have a fallback for copying when the clipboard API rejects the request. Screen readers on guest pages identify the owner's messages correctly.
- Collapsed comment previews preserve superscript and subscript numbers. Workspace search finds accented text while the index loads.
- The sidebar does less work to select the next thread after deletion. The terminal reuses buffers for selections, keyboard input and mouse events.
- On a matching server, Cohere Transcribe 2 and Nano are available for local dictation. Codex keeps message references across steering restarts, and moving a thread to another Claude instance no longer breaks its first send.
- The server keeps structured data for large MCP results and lets callers look up a launched thread by request ID.

All 38 upstream commits are listed once. The ZIP contains the web build. Server and mobile changes require their respective updates.

## Web application and tests (18)

- [3ad9a81d66](https://github.com/pingdotgg/t3code/commit/3ad9a81d66464348f3992ab7758fd122fbc4314f) fix(web): link tsc summary lines with a spaced path whole [#59175](https://github.com/pingdotgg/t3code/pull/59175)
- [89e18055ff](https://github.com/pingdotgg/t3code/commit/89e18055ffbfb3962f15b84249dfd32732c43146) fix(web): keep tool timestamps aligned when labels wrap [#59209](https://github.com/pingdotgg/t3code/pull/59209)
- [6df99f5224](https://github.com/pingdotgg/t3code/commit/6df99f52244f16ecf92e8d36ffe499df69310cfd) perf(web): skip terminal key-up encoding when Kitty releases are disabled [#59191](https://github.com/pingdotgg/t3code/pull/59191)
- [a41dd786b2](https://github.com/pingdotgg/t3code/commit/a41dd786b2ec62849a1bdc1054e5544f2d1a0f3b) perf(web): encode terminal focus reports directly into scratch space [#59193](https://github.com/pingdotgg/t3code/pull/59193)
- [decbfd0e3a](https://github.com/pingdotgg/t3code/commit/decbfd0e3a655914bbfafa174b651779d03f2239) perf(web): reuse scratch storage for terminal mouse position reports [#59199](https://github.com/pingdotgg/t3code/pull/59199)
- [821f41ed75](https://github.com/pingdotgg/t3code/commit/821f41ed756c67728e5d374ddddb6c21bab76300) perf(web): reuse scratch space for terminal key text [#59192](https://github.com/pingdotgg/t3code/pull/59192)
- [969a7b7857](https://github.com/pingdotgg/t3code/commit/969a7b78573007efaddecdef9a8244ae886803fd) perf(web): skip subagents panel renders when only provider check times change [#59169](https://github.com/pingdotgg/t3code/pull/59169)
- [124cc59c8a](https://github.com/pingdotgg/t3code/commit/124cc59c8aace57c45f686ceecb65ba434a3ddb6) perf(web): encode repeated terminal wheel reports once per event [#59195](https://github.com/pingdotgg/t3code/pull/59195)
- [76ebddad6b](https://github.com/pingdotgg/t3code/commit/76ebddad6bb5b1799fa856f0fb25c11007fe7da1) perf(web): reuse a terminal selection buffer across range queries [#59194](https://github.com/pingdotgg/t3code/pull/59194)
- [ce79f86193](https://github.com/pingdotgg/t3code/commit/ce79f86193c6e9ff513c43929bd7fc1487ae825a) perf(web): find the next sidebar thread after deletion in one pass [#59200](https://github.com/pingdotgg/t3code/pull/59200)
- [db5a48f483](https://github.com/pingdotgg/t3code/commit/db5a48f48345a1413af2556e25113045f9250943) fix(web): keep raised and lowered numbers in collapsed comment previews [#59213](https://github.com/pingdotgg/t3code/pull/59213)
- [da1c492a3c](https://github.com/pingdotgg/t3code/commit/da1c492a3c9e7cfeddc8744e66cb20b2dfeff032) refactor: move shared client code into packages and adopt it in apps/web [#58484](https://github.com/pingdotgg/t3code/pull/58484)
- [c035a6a898](https://github.com/pingdotgg/t3code/commit/c035a6a898482818b19455b249c325e91806a052) fix(settings): choose source control accounts by owner and repository [#21582](https://github.com/pingdotgg/t3code/pull/21582)
- [31a04d8ecd](https://github.com/pingdotgg/t3code/commit/31a04d8ecd001f5a21828c507225f8d53ede589c) fix(web): guest page screen readers name the owner's messages Owner, not You [#59202](https://github.com/pingdotgg/t3code/pull/59202)
- [5b834053b9](https://github.com/pingdotgg/t3code/commit/5b834053b94682b2e63e05762f5f92c7bed11950) fix(web): link Ruby erb template errors to their line [#59229](https://github.com/pingdotgg/t3code/pull/59229)
- [fcbe9f7178](https://github.com/pingdotgg/t3code/commit/fcbe9f71788e184a7016b22b7fb65c16f975530d) fix(shared): preview text attachments with unfamiliar file types [#59234](https://github.com/pingdotgg/t3code/pull/59234)
- [0556ef27fe](https://github.com/pingdotgg/t3code/commit/0556ef27fe2218ac37400c00bcde80977b396e0b) fix(web): auto-open new pairing link panel and fall back to execCommand when Clipboard API rejects [#59201](https://github.com/pingdotgg/t3code/pull/59201)
- [22832409ff](https://github.com/pingdotgg/t3code/commit/22832409ffc6daf459c00cf18f931fe00179d332) fix(web): open Go stack frame paths with spaces as one link [#59242](https://github.com/pingdotgg/t3code/pull/59242)

## Shared packages and tooling without web changes (10)

- [1213b520a0](https://github.com/pingdotgg/t3code/commit/1213b520a050d72295364e2d41e4070fe7f126c4) feat(mcp): find a launched thread by request ID without retrying [#57518](https://github.com/pingdotgg/t3code/pull/57518)
- [9f4a2e2b7b](https://github.com/pingdotgg/t3code/commit/9f4a2e2b7b74e376383d6f9cc36b91e557e95a89) fix(server): keep delegated reports out of Codex user input [#59203](https://github.com/pingdotgg/t3code/pull/59203)
- [4a2eb13268](https://github.com/pingdotgg/t3code/commit/4a2eb132684ef7841395b27daa791cfdaf84ebbc) perf(client-runtime): skip repository path comparisons for a single checkout [#59198](https://github.com/pingdotgg/t3code/pull/59198)
- [b79546f46b](https://github.com/pingdotgg/t3code/commit/b79546f46ba2715191d673445c30af85595636f4) feat(voice): add Cohere Transcribe 2 local dictation models [#50877](https://github.com/pingdotgg/t3code/pull/50877)
- [b56597efbc](https://github.com/pingdotgg/t3code/commit/b56597efbc18cd210d919b152e8784beed02bfef) fix(mobile-nitro): Android snackbar sits on the tab bar, lifts the compose button and swipes away [#59215](https://github.com/pingdotgg/t3code/pull/59215)
- [603a680fee](https://github.com/pingdotgg/t3code/commit/603a680feee3070240c8dd5f09416553ded683c9) fix(shared): preview .rest request files as text [#59223](https://github.com/pingdotgg/t3code/pull/59223)
- [aca84f7f1c](https://github.com/pingdotgg/t3code/commit/aca84f7f1c48d9d28de5050c0cca9ee3f422d221) fix(github): read repositories with their selected account [#21581](https://github.com/pingdotgg/t3code/pull/21581)
- [41b0bcbbe1](https://github.com/pingdotgg/t3code/commit/41b0bcbbe1ffabf8788ed2a489f967c43ed702fe) fix(agents): use the repository GitHub account in provider sessions [#21583](https://github.com/pingdotgg/t3code/pull/21583)
- [ac183de532](https://github.com/pingdotgg/t3code/commit/ac183de53284652968663222b48772bc4c1cce31) fix(server): keep other threads' messages out of Codex user input [#59220](https://github.com/pingdotgg/t3code/pull/59220)
- [6b45b6611d](https://github.com/pingdotgg/t3code/commit/6b45b6611d945da2892c6d18feb6b6d3f27ed1b9) perf(shared): index Windows PATH directory listings and batch-stat lo… [#59166](https://github.com/pingdotgg/t3code/pull/59166)

## Other upstream changes (10)

- [34ee9829b7](https://github.com/pingdotgg/t3code/commit/34ee9829b7fba417aa08f3404bc51d119bcdd322) fix(workspace): find accented text while the search index loads [#59171](https://github.com/pingdotgg/t3code/pull/59171)
- [c05bc60712](https://github.com/pingdotgg/t3code/commit/c05bc60712e9b1cbadd42b6d01efbc7f13ac37d7) fix(server): keep Word and PowerPoint equation bars in attachment text [#59185](https://github.com/pingdotgg/t3code/pull/59185)
- [e8e9691f6f](https://github.com/pingdotgg/t3code/commit/e8e9691f6f07e944663889c87514933527aae302) perf(server): avoid conhost.exe for console-free Windows git reads an… [#59167](https://github.com/pingdotgg/t3code/pull/59167)
- [f3fcc7fb59](https://github.com/pingdotgg/t3code/commit/f3fcc7fb594ec50164e5b1b79d3b3decc098cd14) fix(mobile-nitro): rows slide up right away after a full swipe, on Android and iOS [#58495](https://github.com/pingdotgg/t3code/pull/58495)
- [368e3a65f1](https://github.com/pingdotgg/t3code/commit/368e3a65f1dede5467fba6c1d29635064b7d1c51) fix(server): preserve Office equation function arguments [#59219](https://github.com/pingdotgg/t3code/pull/59219)
- [c1ca2968ed](https://github.com/pingdotgg/t3code/commit/c1ca2968edbe33c48e223f4c116546b8c91506ea) fix(server): disabled Antigravity no longer shows a managed update next to the PATH version [#59225](https://github.com/pingdotgg/t3code/pull/59225)
- [cacbf8631a](https://github.com/pingdotgg/t3code/commit/cacbf8631aae05974a1704935e368571b170fbe0) fix(server): moving a thread to another Claude instance no longer fails its first send [#59224](https://github.com/pingdotgg/t3code/pull/59224)
- [9fee7d719e](https://github.com/pingdotgg/t3code/commit/9fee7d719ee68d7f3378a1bb1bd2b6572fbaff14) fix(server): MCP apps keep structuredContent and _meta when their tool result is large [#59228](https://github.com/pingdotgg/t3code/pull/59228)
- [1d8d29d816](https://github.com/pingdotgg/t3code/commit/1d8d29d816cacfa80c0bf720c7e0bc5701020c90) fix(server): auto-pull branches named like Git status markers [#59239](https://github.com/pingdotgg/t3code/pull/59239)
- [67b94098cc](https://github.com/pingdotgg/t3code/commit/67b94098cc27fc70ff5b6ed28709a9b6b6ced786) fix(server): keep Codex message references across steering restarts [#59238](https://github.com/pingdotgg/t3code/pull/59238)
