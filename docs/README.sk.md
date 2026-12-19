# Weather Warnings Card

Karta pre Lovelace k integrácii [Weather Warnings](https://github.com/stanogustafik/WeatherWarnings-HA-custom-integration) pre Home Assistant. Na jednej karte ukáže oficiálne výstrahy pre jedno miesto: čo platí teraz, čo príde ďalej a prehľad na dnes, zajtra a pozajtra.

🇬🇧 [English version](../README.md)

![Banská Bystrica](../images/bb.png)

## Čo karta vie

- **Platí teraz:** všetky platné výstrahy s farbou stupňa, ikonou javu, koncom platnosti, hodnotou a pravdepodobnosťou. Ťuknutím na výstrahu sa rozbalí celý popis a odporúčania.
- **Ďalšia výstraha:** keď nič neplatí, pokojná správa a najbližšia ohlásená výstraha.
- **Tri dni:** dnes, zajtra a pozajtra s najvyšším stupňom a javmi.
- Entity si nájde sama, stačí vybrať miesto (zariadenie, ktoré vytvorila integrácia).
- Vizuálny editor, funguje v sekciách aj v klasickom rozložení, so svetlou aj tmavou témou.
- Popisky v angličtine, slovenčine, češtine, poľštine a nemčine podľa jazyka Home Assistanta. Texty výstrah dodáva integrácia v jazyku, ktorý je nastavený v nej.
- Stupne 1–3 (žltá, oranžová, červená) a stupeň 4 (fialová, používa ho DWD v Nemecku).

## Požiadavky

- Home Assistant 2024.8 alebo novší.
- Integrácia [Weather Warnings](https://github.com/stanogustafik/WeatherWarnings-HA-custom-integration) s aspoň jedným miestom.

## Inštalácia

### HACS (odporúčané)

1. HACS → ⋮ → **Custom repositories**.
2. Repozitár: `https://github.com/stanogustafik/WeatherWarnings-lovelace-card`, typ **Dashboard**.
3. Vyhľadajte **Weather Warnings Card**, stiahnite ju a obnovte prehliadač.

### Ručne

1. Stiahnite `weatherwarnings-card.js` z [posledného releasu](https://github.com/stanogustafik/WeatherWarnings-lovelace-card/releases) a skopírujte ho do `config/www/`.
2. Nastavenia → Dashboardy → ⋮ → **Zdroje** → pridajte `/local/weatherwarnings-card.js` ako **JavaScript modul**.
3. Obnovte prehliadač.

## Použitie

Upraviť dashboard → **Pridať kartu** → **Weather Warnings Card** a vyberte miesto. Alebo v YAML:

```yaml
type: custom:weather-warnings-card
device: 0123456789abcdef0123456789abcdef
```

Namiesto `device` môžete zadať ľubovoľnú entitu daného miesta:

```yaml
type: custom:weather-warnings-card
entity: sensor.banska_bystrica_current_level
title: Doma
compact: true
```

### Nastavenia

| Voľba | Typ | Predvolené | Popis |
|---|---|---|---|
| `device` | text | — | ID zariadenia (miesta) z Weather Warnings. |
| `entity` | text | — | Ľubovoľná entita miesta (ak nie je zadané `device`). |
| `title` | text | názov zariadenia | Nadpis karty. `""` = bez nadpisu. |
| `show_header` | bool | `true` | Nadpis, oblasť a aktuálny stupeň. |
| `show_days` | bool | `true` | Prehľad dnes / zajtra / pozajtra. |
| `show_details` | bool | `true` | Rozbalenie výstrahy na popis a odporúčania. |
| `compact` | bool | `false` | Menšie medzery a písmo. |
| `hide_empty` | bool | `false` | Skryje celú kartu, keď nie sú žiadne výstrahy teraz ani v najbližších troch dňoch. |

### Farby

Farby stupňov zmeníte v téme alebo cez card-mod premennými `--ww-level-0` až `--ww-level-4`.
