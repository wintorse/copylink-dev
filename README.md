[日本語版 README はこちら](./README-ja.md) | [Privacy Policy](./PRIVACY.md)

[Also available as a UserScript!](https://github.com/wintorse/copylink-dev-user-js)

<br>

<p align="center">
  <img src="docs/promo.png" alt="copylink.dev promotion image" width="480">
</p>

<h1 align="center">copylink.dev</h1>
<p align="center"><b>A browser extension that copies text links to clipboard with shortcuts.</b></p>
<p align="center">On supported websites, title formatting and Slack emoji-enhanced links are available.</p>

<p align="center">
  </br>
  <a href="https://chromewebstore.google.com/detail/ohkebnhdjdgmfnhcmdpkdfddongdjadp">
    <picture>
      <source srcset="https://i.imgur.com/XBIE9pk.png" media="(prefers-color-scheme: dark)">
      <img height="58" src="https://i.imgur.com/oGxig2F.png" alt="Chrome Web Store"></picture></a>
  <a href="https://addons.mozilla.org/ja/firefox/addon/copylink-dev/">
    <picture>
      <source srcset="https://i.imgur.com/ZluoP7T.png" media="(prefers-color-scheme: dark)">
      <img height="58" src="https://i.imgur.com/4PobQqE.png" alt="Firefox add-ons"></picture></a>
  </br></br>
</p>

## Features

<div align="center">
  <video controls src="https://github.com/user-attachments/assets/446772c6-889b-45f0-84bf-1e8c2734b4cb" width="480" title="Demo"></video>
</div>
<br>

> [!NOTE]
> **For Dia Browser Users**: Keyboard shortcuts do not work in Dia due to its permission behavior (or a bug).
>
> Please use the [UserScript version](https://github.com/wintorse/copylink-dev-user-js) instead.
>
> _For developers:_ You can also make the extension work by [building it locally with host permissions](#build-with-host-permissions-chrome--dia). After installation, make sure the shortcuts are configured.

Provides shortcuts to easily copy text links with titles, such as "[My spreadsheet](https://example.com)".

You can quickly create highly readable links by pasting them into Slack or some other platforms.

Also, unlike plain URLs, they will show up when searching by title, which improves searchability.

For the following sites, it has the functionality to format titles and also copy links with Slack emojis for pasting into Slack:

- Google Sheets / Docs / Slides
- Google Drive
- GitHub Pull Request / Issue
- Jira Issue
- Asana Task
- Backlog Issue
- Redmine Issue
- ReDoc

Additionally, this extension allows you to copy a link to a selected range in Google Sheets along with a Slack emoji.

You can also specify the URL of your preferred sites using regular expressions and set emojis from the settings screen (e.g., `www\.example\.com`).

For other sites, it copies links with `document.title`, which is the title of the current webpage.

## Installation - Chrome

Install from [Chrome Web Store](https://chromewebstore.google.com/detail/ohkebnhdjdgmfnhcmdpkdfddongdjadp)

Or install from Release:

1. Download and unzip the latest zip file from [Releases](https://github.com/wintorse/copylink-dev/releases/latest)
2. Go to [chrome://extensions/](chrome://extensions/)
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the unzipped folder

Or build from the source code:

1. Clone this repository
2. Run `pnpm i` to install dev dependencies
3. Run `pnpm run build`
4. Go to [chrome://extensions/](chrome://extensions/)
5. Enable "Developer mode" in the top right corner
6. Click "Load unpacked" and select the `dist` folder

### Build with host permissions (Chrome / Dia)

After cloning the repository and running `pnpm i`, run the following instead of the usual `pnpm run build`:

```sh
pnpm run build:with-host-permissions
```

This adds `host_permissions: ["<all_urls>"]` to the generated `dist/manifest.json`, requesting host access to all sites. Load the `dist` folder using the steps above. If the extension is already loaded, reload it from the extension management page.

The usual `pnpm run build` does not add host permissions. To return to the usual build, run it again and reload the extension.

## Installation - Firefox

Install from [Firefox Browser Add-Ons](https://addons.mozilla.org/firefox/addon/copylink-dev/)

Or install from Release:

1. Download and unzip the latest zip file from [Releases](https://github.com/wintorse/copylink-dev/releases/latest)
2. Go to [Debugger page](about:debugging#/runtime/this-firefox)
3. Click "Load Temporary Add-on…" and select any file in the unzipped folder

Or build from the source code:

1. Clone this repository
2. Run `pnpm i` to install dev dependencies
3. Run `pnpm run build-firefox`
4. Go to [Debugger page](about:debugging#/runtime/this-firefox)
5. Click "Load Temporary Add-on…" and select any file in the `dist` folder

## Usage

1. Execute the following shortcuts on website
2. Paste into your tools (e.g., Slack)

Since v2.0.0, the two link shortcuts copy both HTML and plain text. Apps that paste the plain-text version receive `[title](url)`, with an emoji prefix such as `:github:` when you use the Slack shortcut and an emoji is available.

Google Sheets range links also include the emoji in both formats when you select the HTML-with-emoji setting.

| Function                                          | Mac            | Windows       |
| ------------------------------------------------- | -------------- | ------------- |
| Copy link                                         | `Ctrl+L`       | `Alt+L`       |
| Copy link with Slack emoji                        | `Ctrl+Shift+L` | `Alt+Shift+L` |
| Copy title                                        | `Ctrl+T`       | `Alt+T`       |
| Copy link to selected range <br>in Google Sheets™ | `Ctrl+R`       | `Alt+R`       |

Shortcuts can be changed from [Extension Settings](chrome://extensions/shortcuts).

You can set Slack emojis and Google Sheets™ range link format by clicking the extension icon.

## Development with AI Coding Agents

Install the Chrome team's `chrome-extensions` and `modern-web-guidance` skills globally in your own development environment using the [official CLI](https://developer.chrome.com/docs/modern-web-guidance/get-started):

```sh
npx modern-web-guidance@latest install --choose -g
```

When applying the guidance, preserve Firefox and UserScript compatibility and the normal Chrome build's `activeTab` permission model.

## License

MIT
