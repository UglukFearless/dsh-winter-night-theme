# Winter Night — a theme for DeepSeek Harness

A little New Year theme for DeepSeek Harness to bring some holiday cheer to your screen. Nothing complicated — just a cozy winter backdrop with fairy lights, snow-covered trees, and a friendly snowman keeping you company while you code or chat.

It looks nice, doesn't strain your eyes at night, and doesn't distract from work. Turn it on if you want to add a bit of New Year's vibe to your interface.

![Winter Night — dark](docs/screenshots/dark.png)

![Winter Night — light](docs/screenshots/light.png)

## Install

From npm:

1. Open **Plugins → Add plugin**.
2. In **Name or package address**, paste `@uglukfearless/dsh-winter-night-theme` and click **Install**.
3. If the plugin is not enabled after installation, enable it in the plugin list. If DSH asks for a restart, restart it.

For a local folder, use the folder-selection button in the same dialog and choose the plugin folder.

If you previously installed the theme from a local folder, remove or disable the old version: two copies of the theme are not needed at once.

## Compatibility

- Requires DeepSeek Harness with the plugin manager and client plugin support (`dsh.client`). The package declares `engines.dsh: >=0.2.2-rc.1 <0.5.0-0`; the plugin market's compatibility badge is derived from this one DSH version range — it does not distinguish Web from Desktop or operating systems. Tested versions:

  | Environment | Tested DSH versions |
  |---|---|
  | Web profile | 0.2.2-rc.5, 0.3.0-rc.4, 0.3.0-rc.5, 0.4.0-alpha.1 |
  | Windows Desktop app | 0.2.2-rc.1, 0.3.0-rc.5 |

- The Desktop layout paints its own center-column and caption controls; the theme scopes its Desktop workarounds to `html[data-platform]` / `html[data-windows-titlebar]`, so the Web UI is unaffected.
- This is a Web UI theme: it relies on DSH's current selectors, markup, and CSS variables. Major UI changes may require an update.
- There are no user-facing settings: the theme is either enabled or disabled.

## License

MIT. See [LICENSE](LICENSE). Commercial use, copying, modification, and distribution are permitted.

## Art

Original artwork. Plugin code by uglukfearless. See [assets/LICENSE-ART.md](assets/LICENSE-ART.md) for art terms.
