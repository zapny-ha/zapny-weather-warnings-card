<p align="center">
  <img src="brand/icon.png" width="128" alt="Zapny">
</p>

<h1 align="center">Zapny Weather Warnings Card</h1>

<p align="center">
  <a href="README.md">English</a> · <a href="docs/README.sk.md">Slovensky</a> · <a href="https://zapny.eu">zapny.eu</a>
</p>

<p align="center">
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img src="https://img.shields.io/badge/Marketplace-Custom-orange.svg" alt="Marketplace: custom repository"></a>
  <img src="https://img.shields.io/github/v/release/zapny-ha/zapny-weather-warnings-card" alt="Release">
</p>

**Zapny Weather Warnings Card** is a Lovelace card for the [Zapny Weather Warnings](https://github.com/zapny-ha/zapny-weather-warnings) integration. It shows the official weather warnings of one location on one card: what is in force now, what comes next, and an overview of today, tomorrow and the day after. Part of the [Zapny](https://zapny.eu) family: small, dependable add-ons for Home Assistant.

| Slovakia, active warnings | Germany, dark theme, level 4 |
|---|---|
| ![Banská Bystrica](images/bb.png) | ![Stuttgart](images/stuttgart.png) |
| **Czechia, nothing active, next warning** | **Poland, compact** |
| ![Praha](images/praha.png) | ![Toruń](images/torun.png) |

## Layouts

The card has three levels of detail – choose one with `layout`:

| `layout` | What it shows |
|---|---|
| `tile` | Only the location name and one colored square per warning: the color is the level, the icon is the phenomenon (snow, wind, ice …). Teal ✓ = no warning; an outlined square = a warning announced within 24 hours. Shapes: `tile_layout: horizontal`, `vertical` or `square`. |
| `standard` (default) | What is in effect now, the next warning and three days; warning texts expand on tap. |
| `full` | Like `standard`, with the full text and recommendations of every current and upcoming warning always visible. |

![Tile, horizontal](images/tile-horizontal.png)

![Tile, vertical and square](images/tile-shapes.png)

<img src="images/full.png" alt="Full layout" width="420">

### Details popup

Any card can open a popup with the full details of all warnings (the `full` layout) – handy for the tile. The tile opens it on tap by default; choose the gesture with `popup_on: tap | hold | double_tap | none`, or use `action: popup` in any `*_action`. The popup closes with ✕, Escape or a tap outside, and covers the whole screen on phones.

<img src="images/popup.png" alt="Details popup" width="600">

## Features

- **Now:** every warning in force, with its level color, phenomenon icon, end time, value and probability. Tap a warning to expand the full description and the instructions.
- **Next warning:** when nothing is active, a calm message and the next announced warning.
- **Three days:** today, tomorrow and the day after, with their highest level and phenomena.
- Picks the entities by itself: you only choose the location (the device created by the integration).
- Details popup with the full warning texts.
- Tap, hold and double tap actions: more info, navigate to another view, run a script or action, toggle an entity, open a URL.
- Visual editor, works with sections and masonry dashboards, light and dark themes.
- Labels in English, Slovak, Czech, Polish, German, Croatian, Slovenian, Ukrainian and Hungarian. By default the card follows the language of your Home Assistant profile; set `language` to fix it for one card. Warning texts (phenomenon, description, recommendations) come from the integration – change their language in the integration options (Settings → Devices & services → Zapny Weather Warnings → Configure).
- Levels 1–3 (yellow, orange, red) and level 4 (purple, used by DWD in Germany).

## Requirements

- Home Assistant 2024.8 or newer.
- The [Zapny Weather Warnings](https://github.com/zapny-ha/zapny-weather-warnings) integration with at least one location.

## Installation

### Marketplace (recommended)

1. Go to **Settings → Marketplace**, select **Add from link** and enter `https://github.com/zapny-ha/zapny-weather-warnings-card`.
2. Install **Zapny Weather Warnings Card** and reload the browser.

On Home Assistant 2026.10 or older, add the same link in HACS under **Custom repositories**, type **Dashboard**.

### Manual

1. Download `zapny-weather-warnings-card.js` from the [latest release](https://github.com/zapny-ha/zapny-weather-warnings-card/releases) and copy it to `config/www/`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/zapny-weather-warnings-card.js` as a **JavaScript module**.
3. Reload the browser.

## Upgrading from 0.7 or older

Version 0.8 renames the card to match the integration (Zapny Weather Warnings 0.10, domain `zapny_weather_warnings`):

- In every dashboard change `type: custom:weather-warnings-card` to `type: custom:zapny-weather-warnings-card` and pick the location again (the locations of the new integration are new devices).
- The Marketplace installs the new file `zapny-weather-warnings-card.js`. If you added the resource by hand, change `/local/weatherwarnings-card.js` (or the old HACS path) to the new file name under Settings → Dashboards → ⋮ → **Resources**.

## Usage

Edit a dashboard → **Add card** → **Zapny Weather Warnings Card**, then pick the location. Or in YAML:

```yaml
type: custom:zapny-weather-warnings-card
device: 0123456789abcdef0123456789abcdef
```

Instead of `device` you can give any entity of the location; the card finds the rest:

```yaml
type: custom:zapny-weather-warnings-card
entity: sensor.banska_bystrica_current_level
title: Home
compact: true
```

### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `device` | string | — | Device ID of a Zapny Weather Warnings location. |
| `entity` | string | — | Any entity of the location (used when `device` is not set; also the entity for `more-info`). |
| `layout` | string | `standard` | `tile`, `standard` or `full`. |
| `tile_layout` | string | `horizontal` | Shape of the tile: `horizontal`, `vertical` or `square`. |
| `language` | string | profile language | Card language: `en`, `sk`, `cs`, `pl`, `de`, `hr`, `sl`, `uk` or `hu`. |
| `title` | string | device name | Card title. Use `""` for no title. |
| `show_header` | boolean | `true` | Show the title, area and current level. |
| `show_days` | boolean | `true` | Show the today / tomorrow / day after overview. |
| `show_details` | boolean | `true` | Allow expanding a warning to its description and instructions. |
| `compact` | boolean | `false` | Smaller spacing and font. |
| `hide_empty` | boolean | `false` | Hide the whole card when there are no warnings now or in the next three days. |
| `popup_on` | string | `tap` (tile without `tap_action`), `none` (others) | Gesture that opens the details popup: `tap`, `hold`, `double_tap` or `none`. |
| `tap_action` | action | `more-info` (tile), `none` (others) | What happens on tap. |
| `hold_action` | action | `none` | What happens on hold. |
| `double_tap_action` | action | `none` | What happens on double tap. |

`show_header`, `show_days`, `show_details` and `compact` do not apply to the tile.

### Actions

The standard Home Assistant [actions](https://www.home-assistant.io/dashboards/actions/) are supported: `more-info`, `navigate`, `url`, `perform-action`, `toggle`, `assist` and `none` – plus `popup`, which opens the details popup. Without an `entity`, `more-info` opens the current level sensor. Tapping a warning in the `standard` layout only expands its text, and tapping inside a warning text does nothing, so the text can be selected.

```yaml
type: custom:zapny-weather-warnings-card
device: 0123456789abcdef0123456789abcdef
layout: tile
tile_layout: square
tap_action:
  action: navigate
  navigation_path: /lovelace/weather
hold_action:
  action: perform-action
  perform_action: script.turn_on
  target:
    entity_id: script.close_the_awnings
```

### Colors

The level colors can be changed with a theme or [card-mod](https://github.com/thomasloven/lovelace-card-mod):

| Variable | Default |
|---|---|
| `--ww-level-0` | Zapny teal `#14B8A6` (no warning: stripe and icon only, the rest stays neutral) |
| `--ww-level-1` | `#fdd835` (yellow) |
| `--ww-level-2` | `#fb8c00` (orange) |
| `--ww-level-3` | `#e53935` (red) |
| `--ww-level-4` | `#8e24aa` (purple) |

## Support

- Bugs and ideas: [Issues](https://github.com/zapny-ha/zapny-weather-warnings-card/issues)
- Please include your Home Assistant version, the card version and the browser console output (the card prints its version there).
- Docs and news: [zapny.eu](https://zapny.eu)

The card shows warnings provided by the integration; it does not replace the official warnings of your national meteorological service.

## License

[MIT](LICENSE)

---
<sub>Zapny is an independent project and is not affiliated with Home Assistant or Nabu Casa. / Zapny je nezávislý projekt, nie je spojený s Home Assistant ani Nabu Casa.</sub>
