<p align="center">
  <img src="../brand/icon.png" width="128" alt="Zapny">
</p>

<h1 align="center">Zapny Weather Warnings Card</h1>

<p align="center">
  <a href="../README.md">English</a> · <a href="README.sk.md">Slovensky</a> · <a href="https://zapny.eu">zapny.eu</a>
</p>

<p align="center">
  <a href="https://www.home-assistant.io/integrations/marketplace/"><img src="https://img.shields.io/badge/Marketplace-Custom-orange.svg" alt="Marketplace: custom repository"></a>
  <img src="https://img.shields.io/github/v/release/zapny-ha/zapny-weather-warnings-card" alt="Release">
</p>

**Zapny Weather Warnings Card** je karta pre Lovelace k integrácii [Zapny Weather Warnings](https://github.com/zapny-ha/zapny-weather-warnings). Na jednej karte ukáže oficiálne výstrahy pre jedno miesto: čo platí teraz, čo príde ďalej a prehľad na dnes, zajtra a pozajtra. Súčasť rodiny [Zapny](https://zapny.eu): malé, spoľahlivé doplnky pre Home Assistant.

![Banská Bystrica](../images/bb.png)

## Rozloženia

Karta má tri úrovne podrobnosti – vyberiete ich voľbou `layout`:

| `layout` | Čo ukáže |
|---|---|
| `tile` | Iba názov lokality a jeden farebný štvorček za každú výstrahu: farba = stupeň, ikona = jav (sneženie, vietor, poľadovica …). Tyrkysové ✓ = bez výstrahy; štvorček len s obrysom = výstraha ohlásená do 24 hodín. Tvary: `tile_layout: horizontal`, `vertical` alebo `square`. |
| `standard` (predvolené) | Čo platí teraz, ďalšia výstraha a tri dni; texty výstrah sa rozbalia ťuknutím. |
| `full` | Ako `standard`, ale celý text a odporúčania všetkých platných aj ohlásených výstrah sú stále viditeľné. |

![Dlaždica, vodorovná](../images/tile-horizontal.png)

![Dlaždica, zvislá a štvorcová](../images/tile-shapes.png)

### Okno s detailmi výstrah

Každá karta vie otvoriť okno s úplnými detailmi všetkých výstrah (rozloženie `full`) – hodí sa najmä pri dlaždici. Dlaždica ho predvolene otvorí ťuknutím; gesto zmeníte voľbou `popup_on: tap | hold | double_tap | none` alebo použijete `action: popup` v ľubovoľnej `*_action`. Okno sa zatvorí krížikom, klávesom Escape alebo ťuknutím mimo neho, na telefóne zaberie celú obrazovku.

<img src="../images/popup.png" alt="Okno s detailmi" width="600">

## Čo karta vie

- **Platí teraz:** všetky platné výstrahy s farbou stupňa, ikonou javu, koncom platnosti, hodnotou a pravdepodobnosťou. Ťuknutím na výstrahu sa rozbalí celý popis a odporúčania.
- **Ďalšia výstraha:** keď nič neplatí, pokojná správa a najbližšia ohlásená výstraha.
- **Tri dni:** dnes, zajtra a pozajtra s najvyšším stupňom a javmi.
- Entity si nájde sama, stačí vybrať miesto (zariadenie, ktoré vytvorila integrácia).
- Okno s detailmi výstrah s celými textami.
- Akcie pri ťuknutí, podržaní a dvojitom ťuknutí: detail entity, prechod na iný pohľad, spustenie skriptu či akcie, prepnutie entity, otvorenie URL.
- Vizuálny editor, funguje v sekciách aj v klasickom rozložení, so svetlou aj tmavou témou.
- Popisky v angličtine, slovenčine, češtine, poľštine, nemčine, chorvátčine, slovinčine, ukrajinčine a maďarčine. Predvolene sa karta riadi jazykom tvojho profilu v Home Assistante; voľbou `language` ho nastavíš pre konkrétnu kartu. Texty výstrah (jav, popis, odporúčania) dodáva integrácia – ich jazyk zmeníš v nastaveniach integrácie (Nastavenia → Zariadenia a služby → Zapny Weather Warnings → Konfigurovať).
- Stupne 1–3 (žltá, oranžová, červená) a stupeň 4 (fialová, používa ho DWD v Nemecku).

## Požiadavky

- Home Assistant 2024.8 alebo novší.
- Integrácia [Zapny Weather Warnings](https://github.com/zapny-ha/zapny-weather-warnings) s aspoň jedným miestom.

## Inštalácia

### Marketplace (odporúčané)

1. Otvorte **Nastavenia → Marketplace**, zvoľte **Pridať z odkazu** a vložte `https://github.com/zapny-ha/zapny-weather-warnings-card`.
2. Nainštalujte **Zapny Weather Warnings Card** a obnovte prehliadač.

V Home Assistante 2026.10 a staršom pridajte ten istý odkaz v HACS cez **Vlastné repozitáre**, typ **Dashboard**.

### Ručne

1. Stiahnite `zapny-weather-warnings-card.js` z [posledného releasu](https://github.com/zapny-ha/zapny-weather-warnings-card/releases) a skopírujte ho do `config/www/`.
2. Nastavenia → Dashboardy → ⋮ → **Zdroje** → pridajte `/local/zapny-weather-warnings-card.js` ako **JavaScript modul**.
3. Obnovte prehliadač.

## Prechod z verzie 0.7 a starších

Verzia 0.8 premenúva kartu podľa integrácie (Zapny Weather Warnings 0.10, domain `zapny_weather_warnings`):

- V každom dashboarde zmeňte `type: custom:weather-warnings-card` na `type: custom:zapny-weather-warnings-card` a znova vyberte miesto (lokality novej integrácie sú nové zariadenia).
- Marketplace nainštaluje nový súbor `zapny-weather-warnings-card.js`. Ak ste zdroj pridali ručne, zmeňte `/local/weatherwarnings-card.js` (alebo starú cestu z HACS) na nový názov v Nastavenia → Dashboardy → ⋮ → **Zdroje**.

## Použitie

Upraviť dashboard → **Pridať kartu** → **Zapny Weather Warnings Card** a vyberte miesto. Alebo v YAML:

```yaml
type: custom:zapny-weather-warnings-card
device: 0123456789abcdef0123456789abcdef
```

Namiesto `device` môžete zadať ľubovoľnú entitu daného miesta:

```yaml
type: custom:zapny-weather-warnings-card
entity: sensor.banska_bystrica_current_level
title: Doma
compact: true
```

### Nastavenia

| Voľba | Typ | Predvolené | Popis |
|---|---|---|---|
| `device` | text | — | ID zariadenia (miesta) zo Zapny Weather Warnings. |
| `entity` | text | — | Ľubovoľná entita miesta (ak nie je zadané `device`; aj entita pre `more-info`). |
| `layout` | text | `standard` | `tile`, `standard` alebo `full`. |
| `tile_layout` | text | `horizontal` | Tvar dlaždice: `horizontal`, `vertical` alebo `square`. |
| `language` | text | jazyk profilu | Jazyk karty: `en`, `sk`, `cs`, `pl`, `de`, `hr`, `sl`, `uk` alebo `hu`. |
| `title` | text | názov zariadenia | Nadpis karty. `""` = bez nadpisu. |
| `show_header` | bool | `true` | Nadpis, oblasť a aktuálny stupeň. |
| `show_days` | bool | `true` | Prehľad dnes / zajtra / pozajtra. |
| `show_details` | bool | `true` | Rozbalenie výstrahy na popis a odporúčania. |
| `compact` | bool | `false` | Menšie medzery a písmo. |
| `hide_empty` | bool | `false` | Skryje celú kartu, keď nie sú žiadne výstrahy teraz ani v najbližších troch dňoch. |
| `popup_on` | text | `tap` (dlaždica bez `tap_action`), `none` (ostatné) | Gesto, ktoré otvorí okno s detailmi: `tap`, `hold`, `double_tap` alebo `none`. |
| `tap_action` | akcia | `more-info` (dlaždica), `none` (ostatné) | Čo sa stane po ťuknutí. |
| `hold_action` | akcia | `none` | Čo sa stane po podržaní. |
| `double_tap_action` | akcia | `none` | Čo sa stane po dvojitom ťuknutí. |

### Akcie

Podporované sú štandardné [akcie Home Assistanta](https://www.home-assistant.io/dashboards/actions/): `more-info`, `navigate`, `url`, `perform-action`, `toggle`, `assist` a `none` – a navyše `popup`, ktorá otvorí okno s detailmi. Bez `entity` otvorí `more-info` senzor aktuálneho stupňa. Ťuknutie na výstrahu v rozložení `standard` iba rozbalí jej text a ťuknutie do textu výstrahy nerobí nič (text sa dá označiť).

```yaml
type: custom:zapny-weather-warnings-card
device: 0123456789abcdef0123456789abcdef
layout: tile
tile_layout: square
tap_action:
  action: navigate
  navigation_path: /lovelace/pocasie
hold_action:
  action: perform-action
  perform_action: script.turn_on
  target:
    entity_id: script.zatiahni_markizy
```

### Farby

Farby stupňov zmeníte v téme alebo cez card-mod premennými `--ww-level-0` až `--ww-level-4`.

## Podpora

- Chyby a nápady: [Issues](https://github.com/zapny-ha/zapny-weather-warnings-card/issues)
- Pri hlásení uveďte verziu Home Assistantu, verziu karty a výpis konzoly prehliadača (karta v nej vypíše svoju verziu).
- Dokumentácia a novinky: [zapny.eu](https://zapny.eu)

Karta zobrazuje výstrahy z integrácie; nenahrádza oficiálne výstrahy národnej meteorologickej služby.

## Licencia

[MIT](../LICENSE)

---
<sub>Zapny is an independent project and is not affiliated with Home Assistant or Nabu Casa. / Zapny je nezávislý projekt, nie je spojený s Home Assistant ani Nabu Casa.</sub>
