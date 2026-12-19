/*
 * Weather Warnings Card – Lovelace card for the Weather Warnings integration
 * https://github.com/stanogustafik/WeatherWarnings-lovelace-card
 *
 * The card reads the entities of one Weather Warnings location (one device)
 * and shows what is in effect now, today, tomorrow and the day after,
 * including the full warning text.
 */

const VERSION = "0.1.0";
const DOMAIN = "weather_warnings";

const LEVEL_COLORS = {
  0: "var(--ww-level-0, #43a047)",
  1: "var(--ww-level-1, #fdd835)",
  2: "var(--ww-level-2, #fb8c00)",
  3: "var(--ww-level-3, #e53935)",
  4: "var(--ww-level-4, #8e24aa)",
};
// text color readable on the level color
const LEVEL_TEXT = { 0: "#fff", 1: "#212121", 2: "#212121", 3: "#fff", 4: "#fff" };

const TEXTS = {
  en: {
    now: "Active now", today: "Today", tomorrow: "Tomorrow", day_after: "Day after tomorrow",
    none: "No warnings", none_now: "No warning in effect", next: "Next warning",
    from: "from {t}", until: "until {t}", until_notice: "until further notice", all_day: "all day",
    level: "Level {n}", instruction: "Recommendations", outside: "Outside supported area",
    not_found: "No Weather Warnings location found. Choose a location in the card settings.",
    unavailable: "Warnings are unavailable", source: "Source",
    device: "Location", title: "Title (optional)", show_days: "Show today, tomorrow and the day after",
    show_details: "Allow expanding the full warning text", hide_empty: "Hide the card when there are no warnings",
    compact: "Compact layout", show_header: "Show header",
  },
  sk: {
    now: "Platí teraz", today: "Dnes", tomorrow: "Zajtra", day_after: "Pozajtra",
    none: "Bez výstrah", none_now: "Teraz neplatí žiadna výstraha", next: "Ďalšia výstraha",
    from: "od {t}", until: "do {t}", until_notice: "do odvolania", all_day: "celý deň",
    level: "{n}. stupeň", instruction: "Odporúčania", outside: "Mimo podporovaného územia",
    not_found: "Nenašla sa žiadna lokalita Weather Warnings. Vyber lokalitu v nastaveniach karty.",
    unavailable: "Výstrahy nie sú dostupné", source: "Zdroj",
    device: "Lokalita", title: "Nadpis (nepovinné)", show_days: "Zobraziť dnes, zajtra a pozajtra",
    show_details: "Umožniť rozbalenie plného textu výstrahy", hide_empty: "Skryť kartu, keď nie sú výstrahy",
    compact: "Kompaktné zobrazenie", show_header: "Zobraziť hlavičku",
  },
  cs: {
    now: "Platí nyní", today: "Dnes", tomorrow: "Zítra", day_after: "Pozítří",
    none: "Bez výstrah", none_now: "Nyní neplatí žádná výstraha", next: "Další výstraha",
    from: "od {t}", until: "do {t}", until_notice: "do odvolání", all_day: "celý den",
    level: "{n}. stupeň", instruction: "Doporučení", outside: "Mimo podporované území",
    not_found: "Nenašla se žádná lokalita Weather Warnings. Vyberte lokalitu v nastavení karty.",
    unavailable: "Výstrahy nejsou dostupné", source: "Zdroj",
    device: "Lokalita", title: "Nadpis (nepovinné)", show_days: "Zobrazit dnes, zítra a pozítří",
    show_details: "Umožnit rozbalení plného textu výstrahy", hide_empty: "Skrýt kartu, když nejsou výstrahy",
    compact: "Kompaktní zobrazení", show_header: "Zobrazit záhlaví",
  },
  pl: {
    now: "Obowiązuje teraz", today: "Dziś", tomorrow: "Jutro", day_after: "Pojutrze",
    none: "Brak ostrzeżeń", none_now: "Teraz nie obowiązuje żadne ostrzeżenie", next: "Następne ostrzeżenie",
    from: "od {t}", until: "do {t}", until_notice: "do odwołania", all_day: "cały dzień",
    level: "stopień {n}", instruction: "Zalecenia", outside: "Poza obsługiwanym obszarem",
    not_found: "Nie znaleziono lokalizacji Weather Warnings. Wybierz lokalizację w ustawieniach karty.",
    unavailable: "Ostrzeżenia są niedostępne", source: "Źródło",
    device: "Lokalizacja", title: "Tytuł (opcjonalnie)", show_days: "Pokaż dziś, jutro i pojutrze",
    show_details: "Pozwól rozwinąć pełną treść ostrzeżenia", hide_empty: "Ukryj kartę, gdy nie ma ostrzeżeń",
    compact: "Widok kompaktowy", show_header: "Pokaż nagłówek",
  },
  de: {
    now: "Aktuell gültig", today: "Heute", tomorrow: "Morgen", day_after: "Übermorgen",
    none: "Keine Warnungen", none_now: "Derzeit keine Warnung", next: "Nächste Warnung",
    from: "ab {t}", until: "bis {t}", until_notice: "bis auf Weiteres", all_day: "ganztägig",
    level: "Stufe {n}", instruction: "Handlungsempfehlungen", outside: "Außerhalb des unterstützten Gebiets",
    not_found: "Kein Weather-Warnings-Ort gefunden. Wähle einen Ort in den Karteneinstellungen.",
    unavailable: "Warnungen sind nicht verfügbar", source: "Quelle",
    device: "Ort", title: "Titel (optional)", show_days: "Heute, morgen und übermorgen anzeigen",
    show_details: "Vollständigen Warntext aufklappbar machen", hide_empty: "Karte ohne Warnungen ausblenden",
    compact: "Kompakte Ansicht", show_header: "Kopfzeile anzeigen",
  },
};

// phenomenon_id / name keywords -> icon (ids differ by source: "wind", "vietor", "silnywiatr" …)
const ICONS = [
  [/thunder|burk|bour|burz|gewitter/, "mdi:weather-lightning"],
  [/avalanch|lavin|lawin/, "mdi:landslide"],
  [/fire|pozar|pożar|brand/, "mdi:fire-alert"],
  [/flood|povod|powod|hochwasser|uberflut/, "mdi:home-flood"],
  [/drought|sucho|susza|trocken/, "mdi:water-off"],
  [/smog|ozon|ozone|pm10|so2|no2/, "mdi:smog"],
  [/uv/, "mdi:weather-sunny-alert"],
  [/zavej|zawiej|drift|verweh|jazyk|fujav/, "mdi:weather-snowy-heavy"],
  [/ice|lad|lód|lod|glat|glaze|poladov|naledi|oblodz|golol|marzn|mrzn|gefrier|namraz/, "mdi:snowflake-alert"],
  [/snow|snez|sniez|sněž|snih|sneh|schnee/, "mdi:weather-snowy-heavy"],
  [/wind|vietor|vitr|wiatr|boen|sturm|orkan|storm|gust/, "mdi:weather-windy"],
  [/rain|dazd|dest|deszcz|regen|zraz|opad|precip/, "mdi:weather-pouring"],
  [/fog|hmla|mlha|mgla|mgła|nebel/, "mdi:weather-fog"],
  [/high-temp|heat|horuc|vedro|upal|upał|hitze|warme|vysoke/, "mdi:thermometer-high"],
  [/low-temp|cold|frost|mraz|mróz|mroz|kalte|nizk|tief/, "mdi:thermometer-low"],
  [/thaw|topen|tani|roztop|tau/, "mdi:snowflake-melt"],
  [/coast|pobrez|kuste/, "mdi:waves"],
];

function phenomenonIcon(warning) {
  const key = `${warning.phenomenon_id || ""} ${warning.phenomenon || ""}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  for (const [re, icon] of ICONS) {
    if (re.test(key)) return icon;
  }
  return "mdi:alert";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Minimal Markdown for warning texts: paragraphs, line breaks and "* " bullet lists. */
function textToHtml(text) {
  const blocks = String(text).replace(/\r\n/g, "\n").trim().split(/\n{2,}/);
  return blocks
    .map((block) => {
      const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
      if (lines.length && lines.every((line) => /^[*\-•]\s+/.test(line))) {
        return `<ul>${lines.map((l) => `<li>${escapeHtml(l.replace(/^[*\-•]\s+/, ""))}</li>`).join("")}</ul>`;
      }
      return `<p>${lines.map(escapeHtml).join("<br>")}</p>`;
    })
    .join("");
}

function languageOf(hass) {
  const lang = (hass?.locale?.language || hass?.language || "en").split("-")[0].toLowerCase();
  return TEXTS[lang] ? lang : "en";
}

function t(hass, key, params = {}) {
  const lang = languageOf(hass);
  let text = TEXTS[lang][key] ?? TEXTS.en[key] ?? key;
  for (const [name, value] of Object.entries(params)) text = text.replace(`{${name}}`, value);
  return text;
}

/** Devices of the integration: device_id -> {entities by translation_key}. */
function findLocations(hass) {
  const locations = {};
  for (const entry of Object.values(hass?.entities || {})) {
    if (entry.platform !== DOMAIN || !entry.device_id) continue;
    const location = (locations[entry.device_id] ||= {});
    if (entry.translation_key) location[entry.translation_key] = entry.entity_id;
  }
  return locations;
}

function deviceForEntity(hass, entityId) {
  return hass?.entities?.[entityId]?.device_id;
}

class WeatherWarningsCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("weather-warnings-card-editor");
  }

  static getStubConfig(hass) {
    const devices = Object.keys(findLocations(hass));
    return devices.length ? { device: devices[0] } : {};
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._open = new Set(); // expanded warnings (keys), kept between renders
  }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid configuration");
    this._config = {
      show_header: true,
      show_days: true,
      show_details: true,
      hide_empty: false,
      compact: false,
      ...config,
    };
    this._render();
  }

  set hass(hass) {
    const previous = this._hass;
    this._hass = hass;
    if (!previous || this._changed(previous, hass)) this._render();
  }

  getCardSize() {
    return this._config?.compact ? 2 : 4;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  _entities() {
    const hass = this._hass;
    if (!hass || !this._config) return undefined;
    const device = this._config.device || deviceForEntity(hass, this._config.entity);
    const locations = findLocations(hass);
    return device ? locations[device] : undefined;
  }

  _changed(previous, hass) {
    if (previous.locale?.language !== hass.locale?.language) return true;
    const entities = this._entities();
    if (!entities) return previous.entities !== hass.entities;
    return Object.values(entities).some((id) => previous.states[id] !== hass.states[id]);
  }

  _state(entities, key) {
    const id = entities?.[key];
    return id ? this._hass.states[id] : undefined;
  }

  _deviceName() {
    const device = this._config.device || deviceForEntity(this._hass, this._config.entity);
    const entry = this._hass.devices?.[device];
    return entry?.name_by_user || entry?.name || "";
  }

  // --- time formatting ------------------------------------------------------

  _tz() {
    return this._hass.locale?.time_zone === "local" ? undefined : this._hass.config?.time_zone;
  }

  _fmtTime(date) {
    return date.toLocaleTimeString(this._hass.locale?.language || undefined, {
      hour: "2-digit", minute: "2-digit", timeZone: this._tz(),
    });
  }

  _fmtDay(date) {
    return date.toLocaleDateString(this._hass.locale?.language || undefined, {
      weekday: "short", day: "numeric", month: "numeric", timeZone: this._tz(),
    });
  }

  _dayKey(date) {
    // YYYY-MM-DD in the Home Assistant time zone
    return date.toLocaleDateString("sv-SE", { timeZone: this._tz() });
  }

  /** "until 18:00", "until Sun 21.12. 06:00", "until further notice". */
  _until(warning) {
    if (!warning.end) return t(this._hass, "until_notice");
    const end = new Date(warning.end);
    const sameDay = this._dayKey(end) === this._dayKey(new Date());
    const when = sameDay ? this._fmtTime(end) : `${this._fmtDay(end)} ${this._fmtTime(end)}`;
    return t(this._hass, "until", { t: when });
  }

  /** "from Sun 21.12. 06:00 · until 18:00" for a warning that has not started yet. */
  _period(warning) {
    const start = warning.start ? new Date(warning.start) : undefined;
    if (!start || start <= new Date()) return this._until(warning);
    const startText = this._dayKey(start) === this._dayKey(new Date())
      ? this._fmtTime(start)
      : `${this._fmtDay(start)} ${this._fmtTime(start)}`;
    return `${t(this._hass, "from", { t: startText })} · ${this._until(warning)}`;
  }

  /** Time span within one day: "all day", "from 13:00", "until 10:00", "13:00–18:00". */
  _daySpan(warning, dayIso) {
    const dayStart = dayIso;
    const start = warning.start ? new Date(warning.start) : undefined;
    const end = warning.end ? new Date(warning.end) : undefined;
    const startsInside = start && this._dayKey(start) === dayStart && this._fmtTime(start) !== "00:00";
    const endsInside = end && this._dayKey(end) === dayStart;
    if (startsInside && endsInside) return `${this._fmtTime(start)}–${this._fmtTime(end)}`;
    if (startsInside) return t(this._hass, "from", { t: this._fmtTime(start) });
    if (endsInside) return t(this._hass, "until", { t: this._fmtTime(end) });
    return t(this._hass, "all_day");
  }

  // --- rendering --------------------------------------------------------------

  _render() {
    if (!this._config || !this._hass) return;
    const hass = this._hass;
    const entities = this._entities();
    if (!entities) {
      this._show(`<ha-card><div class="message">${escapeHtml(t(hass, "not_found"))}</div></ha-card>`);
      return;
    }
    const current = this._state(entities, "level_current");
    const area = this._state(entities, "area");
    const situation = this._state(entities, "situation");
    const title = this._config.title ?? this._deviceName();
    const header = this._config.show_header ? this._header(title, area, current) : "";

    if (!current || ["unavailable", "unknown"].includes(current.state)) {
      const outside = area && area.attributes.area_code == null && area.state !== "unavailable";
      const text = outside ? t(hass, "outside") : t(hass, "unavailable");
      this._show(`<ha-card>${header}<div class="message">${escapeHtml(text)}</div></ha-card>`);
      return;
    }

    const active = current.attributes.warnings || [];
    const upcoming = (situation?.attributes.warnings || []).filter(
      (w) => w.start && new Date(w.start) > new Date(),
    );
    const days = ["warnings_today", "warnings_tomorrow", "warnings_day_after"]
      .map((key, index) => ({ key, index, state: this._state(entities, key) }))
      .filter((day) => day.state && day.state.attributes.date);

    const anyWarning = active.length || upcoming.length ||
      days.some((day) => (day.state.attributes.warnings || []).length);
    if (this._config.hide_empty && !anyWarning) {
      this._show("");
      this.style.display = "none";
      return;
    }
    this.style.display = "";

    let body = `<div class="section-title">${escapeHtml(t(hass, "now"))}</div>`;
    if (active.length) {
      body += `<div class="warnings">${active.map((w) => this._warning(w, this._until(w))).join("")}</div>`;
    } else {
      body += `<div class="calm"><ha-icon icon="mdi:shield-check-outline"></ha-icon>${escapeHtml(t(hass, "none_now"))}</div>`;
      if (upcoming.length) {
        body += `<div class="section-title">${escapeHtml(t(hass, "next"))}</div>`;
        body += `<div class="warnings">${this._warning(upcoming[0], this._period(upcoming[0]))}</div>`;
      }
    }
    if (this._config.show_days && days.length) body += this._days(days);

    this._show(`<ha-card class="${this._config.compact ? "compact" : ""}">${header}<div class="content">${body}</div></ha-card>`);
  }

  _header(title, area, current) {
    const level = Number(current?.state) || 0;
    const name = area && area.attributes.area_code != null ? area.state : "";
    const region = area?.attributes.region;
    const subtitle = [name, region !== name ? region : ""].filter(Boolean).join(" · ");
    return `
      <div class="header" style="--level-color:${LEVEL_COLORS[level] || LEVEL_COLORS[0]}">
        <div class="titles">
          ${title ? `<div class="title">${escapeHtml(title)}</div>` : ""}
          ${subtitle ? `<div class="subtitle">${escapeHtml(subtitle)}</div>` : ""}
        </div>
        ${current && !isNaN(level) ? `<div class="level-badge" style="${this._levelStyle(level)}">${level}</div>` : ""}
      </div>`;
  }

  _levelStyle(level) {
    return `background:${LEVEL_COLORS[level] || LEVEL_COLORS[0]};color:${LEVEL_TEXT[level] || "#fff"}`;
  }

  _warning(warning, when) {
    const key = [warning.phenomenon_id, warning.level, warning.start, warning.end].join("|");
    const hasDetails = this._config.show_details && (warning.description || warning.instruction);
    const value = warning.value ? `${warning.value_label ? `${warning.value_label}: ` : ""}${warning.value}` : "";
    const meta = [when, value, warning.probability != null ? `${warning.probability} %` : ""]
      .filter(Boolean).map(escapeHtml).join(" · ");
    const summary = `
      <div class="warning-head">
        <div class="icon" style="${this._levelStyle(warning.level)}"><ha-icon icon="${phenomenonIcon(warning)}"></ha-icon></div>
        <div class="warning-text">
          <div class="phenomenon">${escapeHtml(warning.phenomenon)}</div>
          <div class="meta">${meta}</div>
        </div>
        <div class="level" title="${escapeHtml(t(this._hass, "level", { n: warning.level }))}"
             style="${this._levelStyle(warning.level)}">${warning.level}</div>
        ${hasDetails ? `<ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>` : ""}
      </div>`;
    if (!hasDetails) return `<div class="warning">${summary}</div>`;
    const details = [
      warning.description ? textToHtml(warning.description) : "",
      warning.instruction
        ? `<div class="instruction-title">${escapeHtml(t(this._hass, "instruction"))}</div>${textToHtml(warning.instruction)}`
        : "",
    ].join("");
    const open = this._open.has(key) ? " open" : "";
    return `<details class="warning" data-key="${escapeHtml(key)}"${open}><summary>${summary}</summary><div class="details">${details}</div></details>`;
  }

  _days(days) {
    const names = ["today", "tomorrow", "day_after"];
    const cells = days.map(({ index, state }) => {
      const level = Number(state.attributes.level) || 0;
      const warnings = state.attributes.warnings || [];
      const dayIso = state.attributes.date;
      const label = index < 2
        ? t(this._hass, names[index])
        : this._fmtDay(new Date(`${dayIso}T12:00:00`));
      const items = warnings.length
        ? warnings.map((w) => `
            <div class="day-item">
              <span class="dot" style="background:${LEVEL_COLORS[w.level]}"></span>
              <ha-icon icon="${phenomenonIcon(w)}"></ha-icon>
              <span class="day-name">${escapeHtml(w.phenomenon)}</span>
              <span class="day-span">${escapeHtml(this._daySpan(w, dayIso))}</span>
            </div>`).join("")
        : `<div class="day-none">${escapeHtml(t(this._hass, "none"))}</div>`;
      return `
        <div class="day">
          <div class="day-head" style="${this._levelStyle(level)}">
            <span>${escapeHtml(label)}</span><span class="day-level">${level}</span>
          </div>
          <div class="day-body">${items}</div>
        </div>`;
    });
    return `<div class="days">${cells.join("")}</div>`;
  }

  _show(html) {
    this.shadowRoot.innerHTML = `<style>${STYLE}</style>${html}`;
    this.shadowRoot.querySelectorAll("details.warning").forEach((el) => {
      el.addEventListener("toggle", () => {
        if (el.open) this._open.add(el.dataset.key);
        else this._open.delete(el.dataset.key);
      });
    });
  }
}

const STYLE = `
  :host { display: block; }
  ha-card { overflow: hidden; }
  .message { padding: 16px; color: var(--secondary-text-color); }
  .header {
    display: flex; align-items: center; gap: 12px; padding: 12px 16px;
    border-left: 6px solid var(--level-color);
  }
  .titles { flex: 1; min-width: 0; }
  .title { font-size: 1.2em; font-weight: 500; line-height: 1.3; }
  .subtitle { color: var(--secondary-text-color); font-size: 0.9em; }
  .level-badge {
    width: 36px; height: 36px; border-radius: 50%; display: flex;
    align-items: center; justify-content: center; font-weight: 700; font-size: 1.1em; flex: none;
  }
  .content { padding: 0 16px 16px; }
  .header + .content { padding-top: 0; }
  ha-card > .content:first-child { padding-top: 12px; }
  .section-title {
    font-size: 0.8em; text-transform: uppercase; letter-spacing: 0.05em;
    color: var(--secondary-text-color); margin: 12px 0 6px;
  }
  .section-title:first-child { margin-top: 4px; }
  .calm { display: flex; align-items: center; gap: 8px; color: var(--secondary-text-color); }
  .calm ha-icon { color: ${LEVEL_COLORS[0]}; }
  .warnings { display: flex; flex-direction: column; gap: 6px; }
  .warning {
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--secondary-background-color, rgba(127,127,127,0.08));
  }
  details.warning > summary { list-style: none; cursor: pointer; }
  details.warning > summary::-webkit-details-marker { display: none; }
  .warning-head { display: flex; align-items: center; gap: 10px; padding: 8px 10px; }
  .icon {
    width: 36px; height: 36px; border-radius: 50%; flex: none;
    display: flex; align-items: center; justify-content: center;
  }
  .icon ha-icon { --mdc-icon-size: 22px; }
  .warning-text { flex: 1; min-width: 0; }
  .phenomenon { font-weight: 500; }
  .meta { color: var(--secondary-text-color); font-size: 0.85em; }
  .level {
    min-width: 22px; height: 22px; border-radius: 11px; padding: 0 6px; box-sizing: border-box;
    display: flex; align-items: center; justify-content: center; font-size: 0.8em; font-weight: 700;
  }
  .chevron { color: var(--secondary-text-color); transition: transform 0.2s; }
  details[open] .chevron { transform: rotate(180deg); }
  .details { padding: 0 12px 10px 56px; font-size: 0.9em; line-height: 1.45; }
  .details p { margin: 6px 0; }
  .details ul { margin: 6px 0; padding-left: 18px; }
  .instruction-title { font-weight: 500; margin-top: 8px; }
  .days { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 14px; }
  .day {
    border-radius: var(--ha-card-border-radius, 12px); overflow: hidden;
    background: var(--secondary-background-color, rgba(127,127,127,0.08));
  }
  .day-head { display: flex; justify-content: space-between; gap: 4px; padding: 4px 10px; font-weight: 500; font-size: 0.9em; white-space: nowrap; }
  .day-body { padding: 6px 10px 8px; display: flex; flex-direction: column; gap: 4px; font-size: 0.85em; }
  .day-item { display: grid; grid-template-columns: 8px 18px 1fr; align-items: center; column-gap: 6px; }
  .day-item ha-icon { --mdc-icon-size: 18px; color: var(--secondary-text-color); }
  .day-span { grid-column: 3; color: var(--secondary-text-color); font-size: 0.9em; }
  .dot { width: 8px; height: 8px; border-radius: 50%; }
  .day-none { color: var(--secondary-text-color); }
  .compact .header { padding: 8px 12px; }
  .compact .content { padding: 0 12px 12px; }
  .compact .details { padding-left: 12px; }
  .compact .day-item ha-icon, .compact .day-span { display: none; }
  .compact .day-item { grid-template-columns: 8px 1fr; }
`;

class WeatherWarningsCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = { ...config };
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) this._form.hass = hass;
    else this._render();
  }

  _schema() {
    return [
      { name: "device", required: true, selector: { device: { integration: DOMAIN } } },
      { name: "title", selector: { text: {} } },
      { name: "show_header", selector: { boolean: {} } },
      { name: "show_days", selector: { boolean: {} } },
      { name: "show_details", selector: { boolean: {} } },
      { name: "compact", selector: { boolean: {} } },
      { name: "hide_empty", selector: { boolean: {} } },
    ];
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (schema) => t(this._hass, schema.name);
      this._form.addEventListener("value-changed", (ev) => {
        const config = { ...ev.detail.value };
        if (!config.title) delete config.title;
        this._config = config;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    this._form.data = {
      show_header: true, show_days: true, show_details: true, compact: false, hide_empty: false,
      ...this._config,
    };
  }
}

if (!customElements.get("weather-warnings-card")) {
  customElements.define("weather-warnings-card", WeatherWarningsCard);
  customElements.define("weather-warnings-card-editor", WeatherWarningsCardEditor);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "weather-warnings-card")) {
  window.customCards.push({
    type: "weather-warnings-card",
    name: "Weather Warnings Card",
    description: "Official weather warnings for a location (Weather Warnings integration).",
    preview: true,
    documentationURL: "https://github.com/stanogustafik/WeatherWarnings-lovelace-card",
  });
}

console.info(
  `%c WEATHER-WARNINGS-CARD %c ${VERSION} `,
  "color:#fff;background:#e53935;font-weight:700",
  "color:#e53935;background:#fff;font-weight:700",
);
