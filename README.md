# Weather Warnings Card

A Lovelace card for the [Weather Warnings](https://github.com/stanogustafik/WeatherWarnings-HA-custom-integration) Home Assistant integration. It shows the official weather warnings of one location on one card: what is in force now, what comes next, and an overview of today, tomorrow and the day after.

🇸🇰 [Slovenská verzia](docs/README.sk.md)

| Slovakia, active warnings | Germany, dark theme, level 4 |
|---|---|
| ![Banská Bystrica](images/bb.png) | ![Stuttgart](images/stuttgart.png) |
| **Czechia, nothing active, next warning** | **Poland, compact** |
| ![Praha](images/praha.png) | ![Toruń](images/torun.png) |

## Layouts

The card has three levels of detail – choose one with `layout`:

| `layout` | What it shows |
|---|---|
| `tile` | Only the location name and one colored square per warning: the color is the level, the icon is the phenomenon (snow, wind, ice …). Green ✓ = no warning; an outlined square = a warning announced within 24 hours. Shapes: `tile_layout: horizontal`, `vertical` or `square`. |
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
- Labels in English, Slovak, Czech, Polish, German, Croatian, Slovenian, Ukrainian and Hungarian. By default the card follows the language of your Home Assistant profile; set `language` to fix it for one card. Warning texts (phenomenon, description, recommendations) come from the integration – change their language in the integration options (Settings → Devices & services → Weather Warnings → Configure).
- Levels 1–3 (yellow, orange, red) and level 4 (purple, used by DWD in Germany).

## Requirements

- Home Assistant 2024.8 or newer.
- The [Weather Warnings](https://github.com/stanogustafik/WeatherWarnings-HA-custom-integration) integration with at least one location.

## Installation

### HACS (recommended)

1. HACS → ⋮ → **Custom repositories**.
2. Repository: `https://github.com/stanogustafik/WeatherWarnings-lovelace-card`, type **Dashboard**.
3. Find **Weather Warnings Card**, download it and reload the browser.

### Manual

1. Download `weatherwarnings-card.js` from the [latest release](https://github.com/stanogustafik/WeatherWarnings-lovelace-card/releases) and copy it to `config/www/`.
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/weatherwarnings-card.js` as a **JavaScript module**.
3. Reload the browser.

## Usage

Edit a dashboard → **Add card** → **Weather Warnings Card**, then pick the location. Or in YAML:

```yaml
type: custom:weather-warnings-card
device: 0123456789abcdef0123456789abcdef
```

Instead of `device` you can give any entity of the location; the card finds the rest:

```yaml
type: custom:weather-warnings-card
entity: sensor.banska_bystrica_current_level
title: Home
compact: true
```

### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `device` | string | — | Device ID of a Weather Warnings location. |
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
type: custom:weather-warnings-card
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
| `--ww-level-0` | `#43a047` (no warning) |
| `--ww-level-1` | `#fdd835` (yellow) |
| `--ww-level-2` | `#fb8c00` (orange) |
| `--ww-level-3` | `#e53935` (red) |
| `--ww-level-4` | `#8e24aa` (purple) |
