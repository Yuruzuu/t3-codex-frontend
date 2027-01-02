# Personal chat frontend

An unofficial customization of [T3 Code](https://github.com/pingdotgg/t3code) for personal use. This project is independent of T3 Tools, Inc.

**Nightly 7171 with Astra Midnight** · [Download the current branch](https://github.com/Yuruzuu/t3-codex-frontend/archive/refs/heads/main.zip) · [Previous releases](https://github.com/Yuruzuu/t3-codex-frontend/releases)

**Windows setup**

1. Download the current branch ZIP and choose **Extract All**.
2. In T3 Code Nightly 7171 or a compatible build, press **Alt** to reveal the menu and select **View → Use Custom Frontend…**.
3. Browse to the extracted **frontend** folder containing `index.html` and select **Trust and Use**.
4. For the matching dark theme, open **Settings → Appearance → Add theme** and import [astra-midnight.json](astra-midnight.json). Select **Astra Midnight**.

Keep the extracted folder in place. **View → Restore Bundled Frontend** switches back. No Node.js or build step is required.

Built from [v0.1.19-nightly.20270102.7171](https://github.com/pingdotgg/t3code/tree/4b9174cb5add2854acd315a84799a54c1c206486). The [Clawd Nyx theme](https://github.com/Yuruzuu/t3-themes/blob/main/Clawd/t3-clawd-nyx.json) is also available separately.

The folder contains the web interface only. The installed desktop app supplies the server, sign-in, settings, providers, and conversations. Use a compatible desktop build and save unsent work before switching. A custom frontend runs with your desktop permissions.

If you already cloned this repository, select its `frontend` directory directly. [SHA256SUMS](SHA256SUMS) covers the [v1.49.0 release ZIP](https://github.com/Yuruzuu/t3-codex-frontend/releases/download/v1.49.0/t3-codex-frontend-v1.49.0.zip) for Nightly 7157.

## Frontend features

- The composer has attachments on the left and model and access controls on the right. The Working pill shows elapsed time. Tool calls and their details stay in the conversation.
- Select the running count to see subagent titles and reported models, or Tasks to see the checklist. Both lists expand to the width of the composer. Use the down chevron or Escape to collapse them.
- The chat scrollbar ends at the top edge of the composer and follows it as it grows. The fade leaves the scrollbar visible.
- Thread Details groups usage by provider and account. Expand a provider to see segmented usage meters and pace markers. Hover over a meter for reset details. Adapted from [#55118](https://github.com/pingdotgg/t3code/pull/55118).
- Astra Midnight groups threads under colored project folders, highlights inline code in blue, and gives the reasoning slider a pixel pattern.
- A live reasoning summary expands into a trace while keeping your reading position. Select an edited file to see its diff.
- The model picker opens on compatible favorites and offers reasoning effort and speed controls.
- Threads with only side chats hide empty Lineage and keep Disconnect in the Side chats menu. If Side chats is hidden, Lineage retains the action. Adapted from [#31975](https://github.com/pingdotgg/t3code/pull/31975).
- Blue links and site icons in rich-text drafts, adapted from [#22437](https://github.com/pingdotgg/t3code/pull/22437). For supported public domains without a built-in icon, the editor requests the favicon from Google using the hostname while you type.
- Recognized leading slash commands in blue in drafts and sent messages, adapted from [#28071](https://github.com/pingdotgg/t3code/pull/28071). The command list follows the active provider.

The composer and pill styles are adapted from [Refurnish](https://github.com/maria-rcks/refurnish/tree/3865f026663c5c205d9ff96d4464e92bef11dde3) by maria-rcks ([MIT license](frontend/REFURNISH-LICENSE.txt)).

## Rebuild from source

[frontend.patch](frontend.patch) contains the complete source changes against the pinned upstream revision, including new files and regression tests. To rebuild from this repository's root with Git and [Vite+](https://github.com/pingdotgg/t3code/blob/946f06c6b57dc8ea6ae98dc3aa133d4745ea2133/docs/operations/00_development.md) installed, run the following commands.

```sh
git clone --depth 1 --branch v0.1.19-nightly.20270102.7171 https://github.com/pingdotgg/t3code.git t3code
cd t3code
git apply --check ../frontend.patch
git apply ../frontend.patch
vp i
cd apps/web
APP_VERSION=0.1.19-nightly.20270102.7171 T3CODE_WEB_SOURCEMAP=0 vp build
```

The resulting folder is `t3code/apps/web/dist`. Leave `VITE_HTTP_URL` and `VITE_WS_URL` unset so the desktop app supplies the connection.

See the [upstream license](LICENSE) and [third-party notices](frontend/third-party-licenses.json).
