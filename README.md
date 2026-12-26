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

## Settings

![Winter Night — theme settings](docs/screenshots/settings.png)

Open **Plugins → Winter Night** and find **Theme settings** on the bundle page, between the description and the component rows. The form is built on DeepSeek Harness's standard config forms: values are stored in the active profile (`cordis.patch.yml`, entry `theme-winter-night`, under `config.snow` and `config.aurora`) and shared by every authenticated client of that profile. **Save** writes all changed fields in one atomic mutation; the scene picks the accepted values up immediately, without a reload. Labels follow the DSH interface language (Russian and English are included).

| Setting | Default | Notes |
|---|---|---|
| Snow | on | Off: no snow is simulated or drawn; the garland and the rest of the scene keep working. |
| Snow intensity | Occasional | `Rare`, `Occasional`, `Frequent`, or `Constant`. It controls how long snowfalls and lulls last, not the flake count: `Rare` has long, thin lulls and short snowfalls; `Occasional` is the original cycle; `Frequent` has long snowfalls and short lulls; `Constant` snows continuously at the full maximum with no lulls. |
| Maximum | 360 | 1–720. This is the real number of simultaneous flakes at a full snowfall. A lower value trims excess flakes at once; a higher one fills gradually. |
| Aurora | on | Off: the aurora is removed from the scene. |
| Interval | 2–3 min | `Constant`, `2–3 min`, `5–8 min`, or `12–18 min`. For the timed positions, each start-to-start interval is drawn randomly within the label's range (120–180 s, 300–480 s, 720–1080 s). `Constant` keeps the aurora on with no timers. The first event starts about 10 s after loading, enabling, or changing the interval. |
| Duration | 60 s | 24–180 s: 12 s rise + peak + 12 s fall, so the default is 12 + 36 + 12. Disabled and unused while Interval is `Constant`; its saved value is kept and used again when another interval is chosen. |

Aurora remains dark-theme only, and a new event never starts before the current one ends. With `prefers-reduced-motion: reduce` the aurora shows a static peak with no timers, and snow is not animated. Standalone preview pages (and DSH compositions without the settings services) keep the original always-on aurora and show no settings form; their snow uses the Occasional default. The theme still works if the Host doesn't serve the settings namespace; the fields can also be edited directly in the profile's `cordis.patch.yml` under `theme-winter-night`.

## License

MIT. See [LICENSE](LICENSE). Commercial use, copying, modification, and distribution are permitted.

## Art

Original artwork. Plugin code by uglukfearless. See [assets/LICENSE-ART.md](assets/LICENSE-ART.md) for art terms.
