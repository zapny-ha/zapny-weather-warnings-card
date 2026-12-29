/*
 * Weather Warnings Card – Lovelace card for the Weather Warnings integration
 * https://github.com/zapny-ha/zapny-weather-warnings-card
 *
 * The card reads the entities of one Weather Warnings location (one device).
 * Three layouts:
 *   tile     – location name and one colored square per warning (icon = phenomenon)
 *   standard – what is in effect now, the next warning and three days; texts expandable
 *   full     – like standard, with the full text of every current and upcoming warning
 * Tap, hold and double tap run standard Home Assistant actions.
 */

const VERSION = "0.8.0";
const DOMAIN = "zapny_weather_warnings";

const LEVEL_COLORS = {
  // warning level colours follow the meteorological services and carry meaning: do not restyle.
  // Level 0 (no warning) is shown calmly with --zapny-calm, which still honours --ww-level-0.
  0: "var(--ww-level-0, #43a047)",
  1: "var(--ww-level-1, #fdd835)",
  2: "var(--ww-level-2, #fb8c00)",
  3: "var(--ww-level-3, #e53935)",
  4: "var(--ww-level-4, #8e24aa)",
};
// text color readable on the level color
// text on a level colour: dark on yellow and orange, white on green, red and purple (contrast)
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
    later: "Upcoming warnings",
    layout: "Layout", layout_tile: "Tile – name and warning icons", layout_standard: "Standard", layout_full: "Full – including warning texts",
    popup_on: "Open the warning details popup on", popup_none: "Never", popup_tap: "Tap", popup_hold: "Hold", popup_double_tap: "Double tap", close: "Close",
    language: "Language", language_auto: "Home Assistant profile",
    tile_layout: "Tile shape", tile_horizontal: "Horizontal", tile_vertical: "Vertical", tile_square: "Square",
    tap_action: "Tap action", hold_action: "Hold action", double_tap_action: "Double tap action",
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
    later: "Ďalšie výstrahy",
    layout: "Rozloženie", layout_tile: "Dlaždica – názov a ikony výstrah", layout_standard: "Štandardné", layout_full: "Úplné – aj s textami výstrah",
    popup_on: "Otvoriť okno s detailmi výstrah pri", popup_none: "Nikdy", popup_tap: "Ťuknutí", popup_hold: "Podržaní", popup_double_tap: "Dvojitom ťuknutí", close: "Zavrieť",
    language: "Jazyk", language_auto: "Podľa profilu Home Assistanta",
    tile_layout: "Tvar dlaždice", tile_horizontal: "Vodorovná", tile_vertical: "Zvislá", tile_square: "Štvorcová",
    tap_action: "Akcia pri ťuknutí", hold_action: "Akcia pri podržaní", double_tap_action: "Akcia pri dvojitom ťuknutí",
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
    later: "Další výstrahy",
    layout: "Rozložení", layout_tile: "Dlaždice – název a ikony výstrah", layout_standard: "Standardní", layout_full: "Úplné – včetně textů výstrah",
    popup_on: "Otevřít okno s detaily výstrah při", popup_none: "Nikdy", popup_tap: "Klepnutí", popup_hold: "Podržení", popup_double_tap: "Dvojitém klepnutí", close: "Zavřít",
    language: "Jazyk", language_auto: "Podle profilu Home Assistantu",
    tile_layout: "Tvar dlaždice", tile_horizontal: "Vodorovná", tile_vertical: "Svislá", tile_square: "Čtvercová",
    tap_action: "Akce při klepnutí", hold_action: "Akce při podržení", double_tap_action: "Akce při dvojitém klepnutí",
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
    later: "Kolejne ostrzeżenia",
    layout: "Układ", layout_tile: "Kafelek – nazwa i ikony ostrzeżeń", layout_standard: "Standardowy", layout_full: "Pełny – z treścią ostrzeżeń",
    popup_on: "Otwórz okno ze szczegółami ostrzeżeń przy", popup_none: "Nigdy", popup_tap: "Dotknięciu", popup_hold: "Przytrzymaniu", popup_double_tap: "Dwukrotnym dotknięciu", close: "Zamknij",
    language: "Język", language_auto: "Według profilu Home Assistant",
    tile_layout: "Kształt kafelka", tile_horizontal: "Poziomy", tile_vertical: "Pionowy", tile_square: "Kwadratowy",
    tap_action: "Akcja po dotknięciu", hold_action: "Akcja po przytrzymaniu", double_tap_action: "Akcja po dwukrotnym dotknięciu",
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
    later: "Weitere Warnungen",
    layout: "Darstellung", layout_tile: "Kachel – Name und Warnsymbole", layout_standard: "Standard", layout_full: "Vollständig – mit Warntexten",
    popup_on: "Fenster mit Warndetails öffnen beim", popup_none: "Nie", popup_tap: "Tippen", popup_hold: "Halten", popup_double_tap: "Doppeltippen", close: "Schließen",
    language: "Sprache", language_auto: "Wie im Home-Assistant-Profil",
    tile_layout: "Kachelform", tile_horizontal: "Horizontal", tile_vertical: "Vertikal", tile_square: "Quadratisch",
    tap_action: "Aktion beim Tippen", hold_action: "Aktion beim Halten", double_tap_action: "Aktion beim Doppeltippen",
  },
  hr: {
    now: "Trenutačno na snazi", today: "Danas", tomorrow: "Sutra", day_after: "Prekosutra",
    none: "Nema upozorenja", none_now: "Trenutačno nema upozorenja", next: "Sljedeće upozorenje",
    from: "od {t}", until: "do {t}", until_notice: "do opoziva", all_day: "cijeli dan",
    level: "{n}. stupanj", instruction: "Preporuke", outside: "Izvan podržanog područja",
    not_found: "Nije pronađena lokacija Weather Warnings. Odaberite lokaciju u postavkama kartice.",
    unavailable: "Upozorenja nisu dostupna", source: "Izvor",
    device: "Lokacija", title: "Naslov (neobavezno)", show_days: "Prikaži danas, sutra i prekosutra",
    show_details: "Omogući proširivanje punog teksta upozorenja", hide_empty: "Sakrij karticu kad nema upozorenja",
    compact: "Kompaktni prikaz", show_header: "Prikaži zaglavlje",
    later: "Ostala upozorenja",
    layout: "Izgled", layout_tile: "Pločica – naziv i ikone upozorenja", layout_standard: "Standardno", layout_full: "Potpuno – s tekstovima upozorenja",
    popup_on: "Otvori prozor s detaljima upozorenja na", popup_none: "Nikad", popup_tap: "Dodir", popup_hold: "Držanje", popup_double_tap: "Dvostruki dodir", close: "Zatvori",
    language: "Jezik", language_auto: "Kao u profilu Home Assistanta",
    tile_layout: "Oblik pločice", tile_horizontal: "Vodoravno", tile_vertical: "Okomito", tile_square: "Kvadrat",
    tap_action: "Radnja na dodir", hold_action: "Radnja na držanje", double_tap_action: "Radnja na dvostruki dodir",
  },
  sl: {
    now: "Trenutno velja", today: "Danes", tomorrow: "Jutri", day_after: "Pojutrišnjem",
    none: "Brez opozoril", none_now: "Trenutno ni opozoril", next: "Naslednje opozorilo",
    from: "od {t}", until: "do {t}", until_notice: "do preklica", all_day: "ves dan",
    level: "{n}. stopnja", instruction: "Priporočila", outside: "Zunaj podprtega območja",
    not_found: "Lokacija Weather Warnings ni bila najdena. Izberite lokacijo v nastavitvah kartice.",
    unavailable: "Opozorila niso na voljo", source: "Vir",
    device: "Lokacija", title: "Naslov (neobvezno)", show_days: "Prikaži danes, jutri in pojutrišnjem",
    show_details: "Omogoči razširitev celotnega besedila opozorila", hide_empty: "Skrij kartico, ko ni opozoril",
    compact: "Strnjen prikaz", show_header: "Prikaži glavo",
    later: "Druga opozorila",
    layout: "Postavitev", layout_tile: "Ploščica – ime in ikone opozoril", layout_standard: "Standardno", layout_full: "Polno – z besedili opozoril",
    popup_on: "Odpri okno s podrobnostmi opozoril ob", popup_none: "Nikoli", popup_tap: "Dotiku", popup_hold: "Pridržanju", popup_double_tap: "Dvojnem dotiku", close: "Zapri",
    language: "Jezik", language_auto: "Kot v profilu Home Assistanta",
    tile_layout: "Oblika ploščice", tile_horizontal: "Vodoravno", tile_vertical: "Navpično", tile_square: "Kvadrat",
    tap_action: "Dejanje ob dotiku", hold_action: "Dejanje ob pridržanju", double_tap_action: "Dejanje ob dvojnem dotiku",
  },
  uk: {
    now: "Діє зараз", today: "Сьогодні", tomorrow: "Завтра", day_after: "Післязавтра",
    none: "Попереджень немає", none_now: "Зараз попереджень немає", next: "Наступне попередження",
    from: "з {t}", until: "до {t}", until_notice: "до скасування", all_day: "увесь день",
    level: "рівень {n}", instruction: "Рекомендації", outside: "Поза підтримуваною територією",
    not_found: "Не знайдено місце Weather Warnings. Виберіть місце в налаштуваннях картки.",
    unavailable: "Попередження недоступні", source: "Джерело",
    device: "Місце", title: "Заголовок (необов’язково)", show_days: "Показувати сьогодні, завтра й післязавтра",
    show_details: "Дозволити розгортати повний текст попередження", hide_empty: "Ховати картку, коли попереджень немає",
    compact: "Компактний вигляд", show_header: "Показувати заголовок",
    later: "Інші попередження",
    layout: "Вигляд", layout_tile: "Плитка – назва та значки попереджень", layout_standard: "Стандартний", layout_full: "Повний – з текстами попереджень",
    popup_on: "Відкривати вікно з подробицями попереджень за", popup_none: "Ніколи", popup_tap: "Дотиком", popup_hold: "Утриманням", popup_double_tap: "Подвійним дотиком", close: "Закрити",
    language: "Мова", language_auto: "Як у профілі Home Assistant",
    tile_layout: "Форма плитки", tile_horizontal: "Горизонтальна", tile_vertical: "Вертикальна", tile_square: "Квадратна",
    tap_action: "Дія за дотиком", hold_action: "Дія за утриманням", double_tap_action: "Дія за подвійним дотиком",
  },
  hu: {
    now: "Most érvényes", today: "Ma", tomorrow: "Holnap", day_after: "Holnapután",
    none: "Nincs figyelmeztetés", none_now: "Jelenleg nincs érvényes figyelmeztetés", next: "Következő figyelmeztetés",
    from: "{t}-tól", until: "{t}-ig", until_notice: "visszavonásig", all_day: "egész nap",
    level: "{n}. fokozat", instruction: "Teendők", outside: "Nem támogatott területen",
    not_found: "Nem található Weather Warnings hely. Válasszon helyet a kártya beállításaiban.",
    unavailable: "A figyelmeztetések nem érhetők el", source: "Forrás",
    device: "Hely", title: "Cím (nem kötelező)", show_days: "Ma, holnap és holnapután megjelenítése",
    show_details: "A teljes figyelmeztető szöveg lenyitható", hide_empty: "Kártya elrejtése, ha nincs figyelmeztetés",
    compact: "Tömör nézet", show_header: "Fejléc megjelenítése",
    later: "További figyelmeztetések",
    layout: "Elrendezés", layout_tile: "Csempe – név és figyelmeztető ikonok", layout_standard: "Normál", layout_full: "Teljes – figyelmeztető szövegekkel",
    popup_on: "Részletes ablak megnyitása", popup_none: "Soha", popup_tap: "Koppintásra", popup_hold: "Nyomva tartásra", popup_double_tap: "Dupla koppintásra", close: "Bezárás",
    language: "Nyelv", language_auto: "Mint a Home Assistant profilban",
    tile_layout: "Csempe alakja", tile_horizontal: "Vízszintes", tile_vertical: "Függőleges", tile_square: "Négyzet",
    tap_action: "Művelet koppintásra", hold_action: "Művelet nyomva tartásra", double_tap_action: "Művelet dupla koppintásra",
  },
};

// phenomenon_id / name keywords -> icon (ids differ by source: "wind", "vietor", "silnywiatr" …)
const ICONS = [
  [/thunder|burk|bour|burz|gewitter|grmljav|nevihta|гроз|zivatar|-ts/, "mdi:weather-lightning"],
  [/avalanch|lavin|lawin|plaz|лавин|lavina/, "mdi:landslide"],
  [/fire|pozar|pożar|brand|пожеж/, "mdi:fire-alert"],
  [/flood|povod|powod|hochwasser|uberflut|poplav|паводк|повін|повен|arviz/, "mdi:home-flood"],
  [/drought|sucho|susza|trocken/, "mdi:water-off"],
  [/smog|ozon|ozone|pm10|so2|no2/, "mdi:smog"],
  [/(^|[^a-z])uv/, "mdi:weather-sunny-alert"],
  [/zavej|zawiej|drift|verweh|jazyk|fujav|хуртовин|завірюх|hofuvas/, "mdi:weather-snowy-heavy"],
  [/ice|lad|lód|lod|glat|glaze|poladov|naledi|oblodz|golol|marzn|mrzn|gefrier|namraz|ожелед|onos|fzra/, "mdi:snowflake-alert"],
  [/snow|snez|sniez|sněž|snih|sneh|schnee|snijeg|sneg|сніг|снег|havaz|-snow/, "mdi:weather-snowy-heavy"],
  [/rainstorm|felhoszak/, "mdi:weather-pouring"],
  [/wind|vietor|vitr|wiatr|boen|sturm|orkan|storm|gust|vjetar|veter|burja|вітер|szel/, "mdi:weather-windy"],
  [/rain|dazd|dest|deszcz|regen|zraz|opad|precip|kisa|dez|дощ|злив|eso|felhoszak/, "mdi:weather-pouring"],
  [/fog|hmla|mlha|mgla|mgła|nebel|magla|megla|туман|kod\b|-fog/, "mdi:weather-fog"],
  [/high-temp|heat|horuc|vedro|upal|upał|hitze|warme|vysoke|vrucin|vrocin|спек|hotx|hoseg|meleg|homerseklet/, "mdi:thermometer-high"],
  [/low-temp|cold|frost|mraz|mróz|mroz|kalte|nizk|tief|hladno|мороз|coldx|hideg|fagy/, "mdi:thermometer-low"],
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

const LANGUAGE_NAMES = {
  en: "English", sk: "Slovenčina", cs: "Čeština", pl: "Polski", de: "Deutsch",
  hr: "Hrvatski", sl: "Slovenščina", uk: "Українська", hu: "Magyar",
};

function languageOf(hass, override) {
  const lang = (override || hass?.locale?.language || hass?.language || "en").split("-")[0].toLowerCase();
  return TEXTS[lang] ? lang : "en";
}

function t(hass, key, params = {}, override = undefined) {
  const lang = languageOf(hass, override);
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

const LAYOUTS = ["tile", "standard", "full"];
const TILE_LAYOUTS = ["horizontal", "vertical", "square"];
const POPUP_ON = ["none", "tap", "hold", "double_tap"];
const HOLD_MS = 500;
const DOUBLE_TAP_MS = 250;

function hasAction(config) {
  return Boolean(config && config.action && config.action !== "none");
}

/** One entry per phenomenon (highest level wins), most severe first. */
function byPhenomenon(warnings) {
  const map = new Map();
  for (const w of warnings) {
    const key = w.phenomenon_id || w.phenomenon;
    if (!map.has(key) || map.get(key).level < w.level) map.set(key, w);
  }
  return [...map.values()].sort((a, b) => b.level - a.level);
}

class WeatherWarningsCard extends HTMLElement {
  static getConfigElement() {
    return document.createElement("zapny-weather-warnings-card-editor");
  }

  static getStubConfig(hass) {
    const devices = Object.keys(findLocations(hass));
    return devices.length ? { device: devices[0] } : {};
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._open = new Set(); // expanded warnings (keys), kept between renders
    this._bindGestures();
  }

  setConfig(config) {
    if (!config || typeof config !== "object") throw new Error("Invalid configuration");
    if (config.layout && !LAYOUTS.includes(config.layout)) {
      throw new Error(`layout must be one of: ${LAYOUTS.join(", ")}`);
    }
    if (config.language === "auto") {
      config = { ...config };
      delete config.language;
    }
    if (config.language && !TEXTS[config.language]) {
      throw new Error(`language must be one of: ${Object.keys(TEXTS).join(", ")}`);
    }
    if (config.popup_on && !POPUP_ON.includes(config.popup_on)) {
      throw new Error(`popup_on must be one of: ${POPUP_ON.join(", ")}`);
    }
    if (config.tile_layout && !TILE_LAYOUTS.includes(config.tile_layout)) {
      throw new Error(`tile_layout must be one of: ${TILE_LAYOUTS.join(", ")}`);
    }
    this._config = {
      layout: "standard",
      tile_layout: "horizontal",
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
    if (this._popup) this._popup.hass = hass;
    if (!previous || this._changed(previous, hass)) this._render();
  }

  getCardSize() {
    if (this._config?.layout === "tile") return this._config.tile_layout === "horizontal" ? 1 : 2;
    if (this._config?.layout === "full") return 8;
    return this._config?.compact ? 2 : 4;
  }

  getGridOptions() {
    if (this._config?.layout === "tile") {
      return this._config.tile_layout === "horizontal"
        ? { columns: 6, min_columns: 3, rows: 1, min_rows: 1 }
        : { columns: 3, min_columns: 2, rows: 2, min_rows: 2 };
    }
    return { columns: 12, min_columns: 6, rows: "auto" };
  }

  // --- actions ----------------------------------------------------------------

  /** The gesture that opens the details popup: the tile opens it on tap unless tap_action is set. */
  _popupOn() {
    const config = this._config || {};
    if (config.popup_on) return config.popup_on;
    return config.layout === "tile" && !config.tap_action ? "tap" : "none";
  }

  /** Action config for tap / hold / double_tap, with the layout's default for tap. */
  _actionConfig(kind) {
    if (this._popupOn() === kind) return { action: "popup" };
    const config = this._config?.[`${kind}_action`];
    if (config) return config;
    if (kind === "tap") return { action: this._config?.layout === "tile" ? "more-info" : "none" };
    return { action: "none" };
  }

  _anyAction() {
    return ["tap", "hold", "double_tap"].some((kind) => hasAction(this._actionConfig(kind)));
  }

  /** Clicks on a warning (to expand it) or inside its text do not run the card action. */
  _ownClick(ev) {
    return ev.composedPath().some((el) => el.tagName === "SUMMARY" || el.classList?.contains("details") || el.tagName === "A");
  }

  _runAction(kind) {
    const entities = this._entities();
    const config = {
      entity: this._config.entity || entities?.level_current,
      tap_action: this._actionConfig("tap"),
      hold_action: this._actionConfig("hold"),
      double_tap_action: this._actionConfig("double_tap"),
    };
    if (!hasAction(config[`${kind}_action`])) return;
    if (config[`${kind}_action`].action === "popup") {
      this._openPopup();
      return;
    }
    this.dispatchEvent(new CustomEvent("hass-action", {
      detail: { config, action: kind }, bubbles: true, composed: true,
    }));
  }

  // --- details popup --------------------------------------------------------------

  _openPopup() {
    if (this._popup || !this._hass) return;
    const config = this._config;
    const device = config.device || deviceForEntity(this._hass, config.entity);
    if (!device) return;
    const popup = document.createElement("zapny-weather-warnings-popup");
    popup.onclose = () => { this._popup = undefined; };
    this._popup = popup;
    popup.open({
      device,
      language: config.language,
      layout: "full",
      title: "",
      show_header: true,
      show_days: true,
      popup_on: "none",
      tap_action: { action: "none" },
    }, this._hass, config.title || this._deviceName(), this._t("close"));
  }

  disconnectedCallback() {
    this._popup?.close();
  }

  _bindGestures() {
    let holdTimer, held = false, tapTimer, startX = 0, startY = 0;
    const cancelHold = () => clearTimeout(holdTimer);
    this.addEventListener("pointerdown", (ev) => {
      held = false;
      if (!this._config || ev.button > 0 || this._ownClick(ev)) return;
      if (!hasAction(this._actionConfig("hold"))) return;
      startX = ev.clientX; startY = ev.clientY;
      holdTimer = setTimeout(() => { held = true; this._runAction("hold"); }, HOLD_MS);
    });
    this.addEventListener("pointermove", (ev) => {
      if (Math.abs(ev.clientX - startX) > 10 || Math.abs(ev.clientY - startY) > 10) cancelHold();
    });
    for (const type of ["pointerup", "pointercancel", "pointerleave"]) this.addEventListener(type, cancelHold);
    this.addEventListener("contextmenu", (ev) => {
      if (held || hasAction(this._actionConfig("hold"))) ev.preventDefault();
    });
    this.addEventListener("click", (ev) => {
      if (!this._config || this._ownClick(ev)) return;
      if (held) { held = false; return; }
      if (!hasAction(this._actionConfig("double_tap"))) { this._runAction("tap"); return; }
      if (tapTimer) {
        clearTimeout(tapTimer); tapTimer = undefined;
        this._runAction("double_tap");
      } else {
        tapTimer = setTimeout(() => { tapTimer = undefined; this._runAction("tap"); }, DOUBLE_TAP_MS);
      }
    });
    this.addEventListener("keydown", (ev) => {
      if ((ev.key === "Enter" || ev.key === " ") && ev.composedPath()[0] === this._card) {
        ev.preventDefault();
        this._runAction("tap");
      }
    });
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

  // --- language ---------------------------------------------------------------

  _t(key, params = {}) {
    return t(this._hass, key, params, this._config?.language);
  }

  /** Locale for dates and times: the card's language, else the Home Assistant one. */
  _locale() {
    return this._config?.language || this._hass.locale?.language || undefined;
  }

  // --- time formatting ------------------------------------------------------

  _tz() {
    return this._hass.locale?.time_zone === "local" ? undefined : this._hass.config?.time_zone;
  }

  _fmtTime(date) {
    const format = this._hass.locale?.time_format; // "12", "24", "language" or "system"
    const cycle = format === "24" ? { hourCycle: "h23" } : format === "12" ? { hour12: true } : {};
    return date.toLocaleTimeString(this._locale(), {
      hour: "2-digit", minute: "2-digit", timeZone: this._tz(), ...cycle,
    });
  }

  _fmtDay(date) {
    return date.toLocaleDateString(this._locale(), {
      weekday: "short", day: "numeric", month: "numeric", timeZone: this._tz(),
    });
  }

  _dayKey(date) {
    // YYYY-MM-DD in the Home Assistant time zone
    return date.toLocaleDateString("sv-SE", { timeZone: this._tz() });
  }

  /** "until 18:00", "until Sun 21.12. 06:00", "until further notice". */
  _until(warning) {
    if (!warning.end) return this._t("until_notice");
    const end = new Date(warning.end);
    const sameDay = this._dayKey(end) === this._dayKey(new Date());
    const when = sameDay ? this._fmtTime(end) : `${this._fmtDay(end)} ${this._fmtTime(end)}`;
    return this._t("until", { t: when });
  }

  /** "from Sun 21.12. 06:00 · until 18:00" for a warning that has not started yet. */
  _period(warning) {
    const start = warning.start ? new Date(warning.start) : undefined;
    if (!start || start <= new Date()) return this._until(warning);
    const startText = this._dayKey(start) === this._dayKey(new Date())
      ? this._fmtTime(start)
      : `${this._fmtDay(start)} ${this._fmtTime(start)}`;
    return `${this._t("from", { t: startText })} · ${this._until(warning)}`;
  }

  /** Time span within one day: "all day", "from 13:00", "until 10:00", "13:00–18:00". */
  _daySpan(warning, dayIso) {
    const dayStart = dayIso;
    const start = warning.start ? new Date(warning.start) : undefined;
    const end = warning.end ? new Date(warning.end) : undefined;
    const startsInside = start && this._dayKey(start) === dayStart && this._fmtTime(start) !== "00:00";
    const endsInside = end && this._dayKey(end) === dayStart;
    if (startsInside && endsInside) return `${this._fmtTime(start)}–${this._fmtTime(end)}`;
    if (startsInside) return this._t("from", { t: this._fmtTime(start) });
    if (endsInside) return this._t("until", { t: this._fmtTime(end) });
    return this._t("all_day");
  }

  // --- rendering --------------------------------------------------------------

  _render() {
    if (!this._config || !this._hass) return;
    const hass = this._hass;
    const entities = this._entities();
    if (!entities) {
      this._show(`<ha-card><div class="message">${escapeHtml(this._t("not_found"))}</div></ha-card>`);
      return;
    }
    const current = this._state(entities, "level_current");
    const area = this._state(entities, "area");
    const situation = this._state(entities, "situation");
    const title = this._config.title ?? this._deviceName();
    const header = this._config.show_header ? this._header(title, area, current) : "";

    if (!current || ["unavailable", "unknown"].includes(current.state)) {
      const outside = area && area.attributes.area_code == null && area.state !== "unavailable";
      const text = outside ? this._t("outside") : this._t("unavailable");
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

    if (this._config.layout === "tile") {
      this._show(this._tile(title, active, upcoming));
      return;
    }

    const full = this._config.layout === "full";
    let body = `<div class="section-title">${escapeHtml(this._t("now"))}</div>`;
    if (active.length) {
      body += `<div class="warnings">${active.map((w) => this._warning(w, this._until(w), full)).join("")}</div>`;
    } else {
      body += `<div class="calm"><ha-icon icon="mdi:shield-check-outline"></ha-icon>${escapeHtml(this._t("none_now"))}</div>`;
    }
    const later = full ? upcoming : upcoming.slice(0, active.length ? 0 : 1);
    if (later.length) {
      body += `<div class="section-title">${escapeHtml(this._t(full ? "later" : "next"))}</div>`;
      body += `<div class="warnings">${later.map((w) => this._warning(w, this._period(w), full)).join("")}</div>`;
    }
    if (this._config.show_days && days.length) body += this._days(days);

    const classes = [this._config.compact ? "compact" : "", full ? "full" : ""].join(" ");
    this._show(`<ha-card class="${classes}">${header}<div class="content">${body}</div></ha-card>`);
  }

  /** Name and one square per phenomenon in effect; announced ones (next 24 h) are outlined. */
  _tile(title, active, upcoming) {
    const soon = Date.now() + 24 * 3600 * 1000;
    let squares = byPhenomenon(active).map((w) => ({ w, when: this._until(w), outline: false }));
    if (!squares.length) {
      squares = byPhenomenon(upcoming.filter((w) => new Date(w.start).getTime() < soon))
        .map((w) => ({ w, when: this._period(w), outline: true }));
    }
    const shape = this._config.tile_layout;
    const max = shape === "vertical" ? 3 : 4;
    let html = squares.slice(0, max).map(({ w, when, outline }) => {
      const tip = `${w.phenomenon} – ${this._t("level", { n: w.level })}, ${when}`;
      const style = outline
        ? `border-color:${LEVEL_COLORS[w.level]};color:var(--zapny-text)`
        : `${this._levelStyle(w.level)};border-color:${LEVEL_COLORS[w.level]}`;
      return `<div class="square${outline ? " outline" : ""}" style="${style}" title="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}">
        <ha-icon icon="${phenomenonIcon(w)}"></ha-icon></div>`;
    }).join("");
    if (squares.length > max) html += `<div class="more">+${squares.length - max}</div>`;
    if (!squares.length) {
      html = `<div class="square calm-square" title="${escapeHtml(this._t("none_now"))}"
        aria-label="${escapeHtml(this._t("none_now"))}"><ha-icon icon="mdi:check"></ha-icon></div>`;
    }
    const count = Math.min(Math.max(squares.length, 1), max);
    const squaresHtml = `<div class="squares n${count}">${html}</div>`;
    const nameHtml = `<div class="tile-name">${escapeHtml(title)}</div>`;
    const inner = shape === "horizontal" ? nameHtml + squaresHtml : squaresHtml + nameHtml;
    return `<ha-card class="tile ${shape}"><div class="tile-row">${inner}</div></ha-card>`;
  }

  _header(title, area, current) {
    const level = Number(current?.state) || 0;
    const name = area && area.attributes.area_code != null ? area.state : "";
    const region = area?.attributes.region;
    const subtitle = [name, region !== name ? region : ""].filter(Boolean).join(" · ");
    return `
      <div class="header" style="--level-color:${level > 0 ? LEVEL_COLORS[level] : "var(--zapny-calm)"}">
        <div class="titles">
          ${title ? `<div class="title">${escapeHtml(title)}</div>` : ""}
          ${subtitle ? `<div class="subtitle">${escapeHtml(subtitle)}</div>` : ""}
        </div>
        ${current && !isNaN(level) ? `<div class="level-badge" style="${this._levelStyle(level)}"
             title="${escapeHtml(this._t("level", { n: level }))}">${level}</div>` : ""}
      </div>`;
  }

  _levelStyle(level) {
    // level 0 means no warning: a calm, neutral surface instead of a coloured plane
    if (!(Number(level) > 0)) return "background:var(--zapny-surface);color:var(--zapny-text)";
    return `background:${LEVEL_COLORS[level]};color:${LEVEL_TEXT[level]}`;
  }

  _warning(warning, when, expanded = false) {
    const key = [warning.phenomenon_id, warning.level, warning.start, warning.end].join("|");
    const hasText = Boolean(warning.description || warning.instruction);
    const hasDetails = !expanded && this._config.show_details && hasText;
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
        <div class="level" title="${escapeHtml(this._t("level", { n: warning.level }))}"
             style="${this._levelStyle(warning.level)}">${warning.level}</div>
        ${hasDetails ? `<ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>` : ""}
      </div>`;
    if (!hasDetails && !(expanded && hasText)) return `<div class="warning">${summary}</div>`;
    const details = [
      warning.description ? textToHtml(warning.description) : "",
      warning.instruction
        ? `<div class="instruction-title">${escapeHtml(this._t("instruction"))}</div>${textToHtml(warning.instruction)}`
        : "",
    ].join("");
    if (expanded) return `<div class="warning">${summary}<div class="details">${details}</div></div>`;
    const open = this._open.has(key) ? " open" : "";
    return `<details class="warning" data-key="${escapeHtml(key)}"${open}><summary aria-expanded="${open ? "true" : "false"}">${summary}</summary><div class="details">${details}</div></details>`;
  }

  _days(days) {
    const names = ["today", "tomorrow", "day_after"];
    const cells = days.map(({ index, state }) => {
      const level = Number(state.attributes.level) || 0;
      const warnings = state.attributes.warnings || [];
      const dayIso = state.attributes.date;
      const label = index < 2
        ? this._t(names[index])
        : this._fmtDay(new Date(`${dayIso}T12:00:00`));
      const items = warnings.length
        ? warnings.map((w) => `
            <div class="day-item">
              <span class="dot" style="background:${LEVEL_COLORS[w.level]}"
                    title="${escapeHtml(this._t("level", { n: w.level }))}"></span>
              <ha-icon icon="${phenomenonIcon(w)}"></ha-icon>
              <span class="day-name">${escapeHtml(w.phenomenon)}</span>
              <span class="day-span">${escapeHtml(this._daySpan(w, dayIso))}</span>
            </div>`).join("")
        : `<div class="day-none">${escapeHtml(this._t("none"))}</div>`;
      return `
        <div class="day">
          <div class="day-head" data-level="${level}" style="${this._levelStyle(level)}">
            <span>${escapeHtml(label)}</span><span class="day-level">${level}</span>
          </div>
          <div class="day-body">${items}</div>
        </div>`;
    });
    return `<div class="days">${cells.join("")}</div>`;
  }

  _show(html) {
    this.shadowRoot.innerHTML = `<style>${STYLE}</style>${html}`;
    this._card = this.shadowRoot.querySelector("ha-card");
    if (this._card && this._anyAction()) {
      this._card.classList.add("clickable");
      this._card.tabIndex = 0;
      this._card.setAttribute("role", "button");
    }
    this.shadowRoot.querySelectorAll("details.warning").forEach((el) => {
      el.addEventListener("toggle", () => {
        el.querySelector("summary")?.setAttribute("aria-expanded", String(el.open));
        if (el.open) this._open.add(el.dataset.key);
        else this._open.delete(el.dataset.key);
      });
    });
  }
}

// Zapny design tokens; the accent can be changed by a theme (zapny-theme-accent)
const ZAPNY_TOKENS = `
    --zapny-accent: var(--zapny-theme-accent, #FFB400);
    --zapny-on-accent: #0F1B2D;
    --zapny-ok: #14B8A6;
    --zapny-radius: var(--ha-card-border-radius, 12px);
    --zapny-radius-s: 8px;
    --zapny-gap: 12px;
    --zapny-surface: var(--secondary-background-color);
    --zapny-border: var(--divider-color);
    --zapny-text: var(--primary-text-color);
    --zapny-text-2: var(--secondary-text-color);`;

const STYLE = `
  :host { display: block; ${ZAPNY_TOKENS}
    --zapny-calm: var(--ww-level-0, var(--zapny-ok)); }
  ha-card { overflow: hidden; }
  .message { padding: 16px; color: var(--zapny-text-2); }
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
    font-variant-numeric: tabular-nums;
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
  .calm ha-icon { color: var(--zapny-calm); flex: none; }
  .warnings { display: flex; flex-direction: column; gap: 6px; }
  .warning { border-radius: var(--zapny-radius-s); background: var(--zapny-surface); }
  details.warning > summary { list-style: none; cursor: pointer; }
  details.warning > summary::-webkit-details-marker { display: none; }
  .warning-head { display: flex; align-items: center; gap: 10px; padding: 8px 10px; min-height: 44px; box-sizing: border-box; }
  details.warning > summary { border-radius: var(--zapny-radius-s); }
  details.warning > summary:focus-visible, ha-card.clickable:focus-visible {
    outline: 2px solid var(--zapny-accent); outline-offset: 2px;
  }
  .icon {
    width: 36px; height: 36px; border-radius: 50%; flex: none;
    display: flex; align-items: center; justify-content: center;
  }
  .icon ha-icon { --mdc-icon-size: 22px; }
  .warning-text { flex: 1; min-width: 0; }
  .phenomenon { font-weight: 500; }
  .meta { color: var(--zapny-text-2); font-size: 0.85em; font-variant-numeric: tabular-nums; }
  .level {
    min-width: 22px; height: 22px; border-radius: 11px; padding: 0 6px; box-sizing: border-box;
    display: flex; align-items: center; justify-content: center; font-size: 0.8em; font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .chevron { color: var(--zapny-text-2); transition: transform 0.2s ease-out; }
  details[open] .chevron { transform: rotate(180deg); }
  .details { padding: 0 12px 10px 56px; font-size: 0.9em; line-height: 1.45; }
  details[open] > .details { animation: zapny-open 0.18s ease-out; }
  @keyframes zapny-open { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) {
    .chevron { transition: none; }
    details[open] > .details { animation: none; }
  }
  .details p { margin: 6px 0; }
  .details ul { margin: 6px 0; padding-left: 18px; }
  .instruction-title { font-weight: 500; margin-top: 8px; }
  .days { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 14px; }
  .day { border-radius: var(--zapny-radius-s); overflow: hidden; background: var(--zapny-surface); }
  .day-head { display: flex; justify-content: space-between; gap: 4px; padding: 4px 10px; font-weight: 500; font-size: 0.9em; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .day-head[data-level="0"] { border-bottom: 1px solid var(--zapny-border); }
  .day-body { padding: 6px 10px 8px; display: flex; flex-direction: column; gap: 4px; font-size: 0.85em; }
  .day-item { display: grid; grid-template-columns: 8px 18px 1fr; align-items: center; column-gap: 6px; }
  .day-item ha-icon { --mdc-icon-size: 18px; color: var(--zapny-text-2); }
  .day-span { grid-column: 3; color: var(--zapny-text-2); font-size: 0.9em; font-variant-numeric: tabular-nums; }
  .dot { width: 8px; height: 8px; border-radius: 50%; }
  .day-none { color: var(--zapny-text-2); }
  ha-card.clickable { cursor: pointer; }
  details.warning > summary, .details { cursor: auto; }
  details.warning > summary { cursor: pointer; }
  .full .details { padding-top: 0; }
  ha-card.tile { height: 100%; box-sizing: border-box; display: flex; align-items: center; }
  .tile-row { display: flex; align-items: center; gap: 12px; padding: 10px 12px 10px 16px; width: 100%; box-sizing: border-box; }
  .tile-name { flex: 1; min-width: 0; font-weight: 500; font-size: 1.05em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .squares { display: flex; gap: 6px; flex: none; align-items: center; }
  .square {
    width: 36px; height: 36px; border-radius: 8px; box-sizing: border-box; border: 2px solid transparent;
    display: flex; align-items: center; justify-content: center;
  }
  .square ha-icon { --mdc-icon-size: 22px; }
  .square.calm-square { background: var(--zapny-calm); color: var(--zapny-on-accent); border-color: var(--zapny-calm); }
  .square.outline { background: transparent; }
  .more { color: var(--zapny-text-2); font-size: 0.85em; font-weight: 500; }
  .tile.vertical .tile-row, .tile.square .tile-row {
    flex-direction: column; justify-content: center; gap: 8px; padding: 12px; height: 100%; text-align: center;
  }
  .tile.vertical .tile-name, .tile.square .tile-name { flex: none; width: 100%; font-size: 0.95em; }
  .tile.square { aspect-ratio: 1 / 1; height: auto; width: 100%; }
  .tile.square .squares { flex-wrap: wrap; justify-content: center; max-width: 100px; }
  .tile.square .squares.n1 .square { width: 64px; height: 64px; border-radius: 14px; }
  .tile.square .squares.n1 .square ha-icon { --mdc-icon-size: 40px; }
  .tile.square .squares.n2 .square { width: 46px; height: 46px; border-radius: 10px; }
  .tile.square .squares.n2 .square ha-icon { --mdc-icon-size: 28px; }
  .tile.vertical .squares.n1 .square { width: 44px; height: 44px; border-radius: 10px; }
  .tile.vertical .squares.n1 .square ha-icon { --mdc-icon-size: 28px; }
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
    const layout = this._config.layout || "standard";
    const options = LAYOUTS.map((value) => ({ value, label: t(this._hass, `layout_${value}`) }));
    const languages = [
      { value: "auto", label: t(this._hass, "language_auto") },
      ...Object.entries(LANGUAGE_NAMES).map(([value, label]) => ({ value, label })),
    ];
    const schema = [
      { name: "device", required: true, selector: { device: { integration: DOMAIN } } },
      { name: "layout", selector: { select: { mode: "dropdown", options } } },
      { name: "language", selector: { select: { mode: "dropdown", options: languages } } },
      { name: "title", selector: { text: {} } },
    ];
    if (layout === "tile") {
      const tileOptions = TILE_LAYOUTS.map((value) => ({ value, label: t(this._hass, `tile_${value}`) }));
      schema.push({ name: "tile_layout", selector: { select: { mode: "dropdown", options: tileOptions } } });
    } else {
      schema.push(
        { name: "show_header", selector: { boolean: {} } },
        { name: "show_days", selector: { boolean: {} } },
      );
      if (layout === "standard") schema.push({ name: "show_details", selector: { boolean: {} } });
      schema.push({ name: "compact", selector: { boolean: {} } });
    }
    const popupOn = this._config.popup_on || (layout === "tile" && !this._config.tap_action ? "tap" : "none");
    const popupOptions = POPUP_ON.map((value) => ({ value, label: t(this._hass, `popup_${value}`) }));
    schema.push(
      { name: "hide_empty", selector: { boolean: {} } },
      { name: "popup_on", selector: { select: { mode: "dropdown", options: popupOptions } } },
    );
    // the gesture that opens the popup has no other action
    for (const kind of ["tap", "hold", "double_tap"]) {
      if (kind === popupOn) continue;
      const fallback = kind === "tap" && layout === "tile" ? "more-info" : "none";
      schema.push({ name: `${kind}_action`, selector: { ui_action: { default_action: fallback } } });
    }
    return schema;
  }

  _render() {
    if (!this._hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (schema) => t(this._hass, schema.name);
      this._form.addEventListener("value-changed", (ev) => {
        const config = { ...ev.detail.value };
        if (!config.title) delete config.title;
        if (!config.language || config.language === "auto") delete config.language;
        this._config = config;
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = this._schema();
    const layout = this._config.layout || "standard";
    this._form.data = {
      popup_on: layout === "tile" && !this._config.tap_action ? "tap" : "none",
      layout: "standard", tile_layout: "horizontal", language: "auto", show_header: true, show_days: true, show_details: true, compact: false, hide_empty: false,
      ...this._config,
    };
  }
}

/** Popup with the full layout of one location, appended to <body> so no card container clips it. */
class WeatherWarningsPopup extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._onKey = (ev) => { if (ev.key === "Escape") this.close(); };
  }

  open(config, hass, title, closeLabel) {
    this.shadowRoot.innerHTML = `<style>${POPUP_STYLE}</style>
      <div class="backdrop"></div>
      <div class="dialog" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
        <div class="bar">
          <div class="name">${escapeHtml(title)}</div>
          <button class="close" title="${escapeHtml(closeLabel)}" aria-label="${escapeHtml(closeLabel)}">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <div class="body"></div>
      </div>`;
    this._card = document.createElement("zapny-weather-warnings-card");
    this._card.setConfig(config);
    this._card.hass = hass;
    this.shadowRoot.querySelector(".body").appendChild(this._card);
    this.shadowRoot.querySelector(".backdrop").addEventListener("click", () => this.close());
    const button = this.shadowRoot.querySelector(".close");
    button.addEventListener("click", () => this.close());
    document.addEventListener("keydown", this._onKey);
    document.body.appendChild(this);
    requestAnimationFrame(() => button.focus());
  }

  set hass(hass) {
    if (this._card) this._card.hass = hass;
  }

  close() {
    document.removeEventListener("keydown", this._onKey);
    this.remove();
    this.onclose?.();
  }
}

const POPUP_STYLE = `
  :host {
    ${ZAPNY_TOKENS}
    position: fixed; inset: 0; z-index: 1000;
    display: flex; align-items: center; justify-content: center;
  }
  .backdrop { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.5); }
  .dialog {
    position: relative; display: flex; flex-direction: column;
    width: min(560px, calc(100vw - 32px)); max-height: calc(100vh - 64px);
    background: var(--ha-card-background, var(--card-background-color)); color: var(--primary-text-color);
    border-radius: var(--ha-dialog-border-radius, 24px); overflow: hidden;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  }
  .bar { display: flex; align-items: center; gap: 8px; padding: 12px 8px 0 16px; }
  .name { flex: 1; min-width: 0; font-size: 1.3em; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .close {
    width: 44px; height: 44px; border: 0; border-radius: 50%; flex: none; cursor: pointer;
    background: none; color: inherit; display: flex; align-items: center; justify-content: center;
  }
  .close:hover { background: var(--zapny-surface); }
  .close:focus-visible { outline: 2px solid var(--zapny-accent); outline-offset: 2px; }
  .body {
    overflow: auto; padding-bottom: 8px;
    --ha-card-box-shadow: none; --ha-card-border-width: 0; --ha-card-background: transparent;
  }
  @media (max-width: 600px) {
    .dialog { width: 100vw; height: 100%; max-height: none; border-radius: 0; }
  }
`;

if (!customElements.get("zapny-weather-warnings-card")) {
  customElements.define("zapny-weather-warnings-card", WeatherWarningsCard);
  customElements.define("zapny-weather-warnings-card-editor", WeatherWarningsCardEditor);
  customElements.define("zapny-weather-warnings-popup", WeatherWarningsPopup);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "zapny-weather-warnings-card")) {
  window.customCards.push({
    type: "zapny-weather-warnings-card",
    name: "Zapny Weather Warnings Card",
    description: "Weather warnings for one location, from the Zapny Weather Warnings integration.",
    preview: true,
    documentationURL: "https://github.com/zapny-ha/zapny-weather-warnings-card",
  });
}

console.info(
  `%c ZAPNY WEATHER WARNINGS CARD %c ${VERSION} `,
  "color:#0F1B2D;background:#FFB400;font-weight:700",
  "color:#FFB400;background:#0F1B2D;font-weight:700",
);
