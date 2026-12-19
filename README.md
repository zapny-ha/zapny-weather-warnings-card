# Weather Warnings Card

A Lovelace card for the [Weather Warnings](https://github.com/stanogustafik/WeatherWarnings-HA-custom-integration) Home Assistant integration. It shows the official weather warnings of one location on one card: what is in force now, what comes next, and an overview of today, tomorrow and the day after.

🇸🇰 [Slovenská verzia](docs/README.sk.md)

| Slovakia, active warnings | Germany, dark theme, level 4 |
|---|---|
| ![Banská Bystrica](images/bb.png) | ![Stuttgart](images/stuttgart.png) |
| **Czechia, nothing active, next warning** | **Poland, compact** |
| ![Praha](images/praha.png) | ![Toruń](images/torun.png) |

## Features

- **Now:** every warning in force, with its level color, phenomenon icon, end time, value and probability. Tap a warning to expand the full description and the instructions.
- **Next warning:** when nothing is active, a calm message and the next announced warning.
- **Three days:** today, tomorrow and the day after, with their highest level and phenomena.
- Picks the entities by itself: you only choose the location (the device created by the integration).
- Visual editor, works with sections and masonry dashboards, light and dark themes.
- Labels in English, Slovak, Czech, Polish and German, following the language of Home Assistant. Warning texts come from the integration in the language set there.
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
| `entity` | string | — | Any entity of the location (used when `device` is not set). |
| `title` | string | device name | Card title. Use `""` for no title. |
| `show_header` | boolean | `true` | Show the title, area and current level. |
| `show_days` | boolean | `true` | Show the today / tomorrow / day after overview. |
| `show_details` | boolean | `true` | Allow expanding a warning to its description and instructions. |
| `compact` | boolean | `false` | Smaller spacing and font. |
| `hide_empty` | boolean | `false` | Hide the whole card when there are no warnings now or in the next three days. |

### Colors

The level colors can be changed with a theme or [card-mod](https://github.com/thomasloven/lovelace-card-mod):

| Variable | Default |
|---|---|
| `--ww-level-0` | `#43a047` (no warning) |
| `--ww-level-1` | `#fdd835` (yellow) |
| `--ww-level-2` | `#fb8c00` (orange) |
| `--ww-level-3` | `#e53935` (red) |
| `--ww-level-4` | `#8e24aa` (purple) |
