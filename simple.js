// ===== Country -> Currency data (196 countries) =====
const COUNTRIES = [
    ["Afghanistan", "AF", "AFN"], ["Albania", "AL", "ALL"], ["Algeria", "DZ", "DZD"], ["Andorra", "AD", "EUR"], ["Angola", "AO", "AOA"],
    ["Antigua and Barbuda", "AG", "XCD"], ["Argentina", "AR", "ARS"], ["Armenia", "AM", "AMD"], ["Australia", "AU", "AUD"], ["Austria", "AT", "EUR"],
    ["Azerbaijan", "AZ", "AZN"], ["Bahamas", "BS", "BSD"], ["Bahrain", "BH", "BHD"], ["Bangladesh", "BD", "BDT"], ["Barbados", "BB", "BBD"],
    ["Belarus", "BY", "BYN"], ["Belgium", "BE", "EUR"], ["Belize", "BZ", "BZD"], ["Benin", "BJ", "XOF"], ["Bhutan", "BT", "BTN"],
    ["Bolivia", "BO", "BOB"], ["Bosnia and Herzegovina", "BA", "BAM"], ["Botswana", "BW", "BWP"], ["Brazil", "BR", "BRL"], ["Brunei", "BN", "BND"],
    ["Bulgaria", "BG", "BGN"], ["Burkina Faso", "BF", "XOF"], ["Burundi", "BI", "BIF"], ["Cabo Verde", "CV", "CVE"], ["Cambodia", "KH", "KHR"],
    ["Cameroon", "CM", "XAF"], ["Canada", "CA", "CAD"], ["Central African Republic", "CF", "XAF"], ["Chad", "TD", "XAF"], ["Chile", "CL", "CLP"],
    ["China", "CN", "CNY"], ["Colombia", "CO", "COP"], ["Comoros", "KM", "KMF"], ["Congo (Republic)", "CG", "XAF"], ["Congo (DRC)", "CD", "CDF"],
    ["Costa Rica", "CR", "CRC"], ["Croatia", "HR", "EUR"], ["Cuba", "CU", "CUP"], ["Cyprus", "CY", "EUR"], ["Czechia", "CZ", "CZK"],
    ["Denmark", "DK", "DKK"], ["Djibouti", "DJ", "DJF"], ["Dominica", "DM", "XCD"], ["Dominican Republic", "DO", "DOP"], ["Ecuador", "EC", "USD"],
    ["Egypt", "EG", "EGP"], ["El Salvador", "SV", "USD"], ["Equatorial Guinea", "GQ", "XAF"], ["Eritrea", "ER", "ERN"], ["Estonia", "EE", "EUR"],
    ["Eswatini", "SZ", "SZL"], ["Ethiopia", "ET", "ETB"], ["Fiji", "FJ", "FJD"], ["Finland", "FI", "EUR"], ["France", "FR", "EUR"],
    ["Gabon", "GA", "XAF"], ["Gambia", "GM", "GMD"], ["Georgia", "GE", "GEL"], ["Germany", "DE", "EUR"], ["Ghana", "GH", "GHS"],
    ["Greece", "GR", "EUR"], ["Grenada", "GD", "XCD"], ["Guatemala", "GT", "GTQ"], ["Guinea", "GN", "GNF"], ["Guinea-Bissau", "GW", "XOF"],
    ["Guyana", "GY", "GYD"], ["Haiti", "HT", "HTG"], ["Honduras", "HN", "HNL"], ["Hungary", "HU", "HUF"], ["Iceland", "IS", "ISK"],
    ["India", "IN", "INR"], ["Indonesia", "ID", "IDR"], ["Iran", "IR", "IRR"], ["Iraq", "IQ", "IQD"], ["Ireland", "IE", "EUR"],
    ["Israel", "IL", "ILS"], ["Italy", "IT", "EUR"], ["Jamaica", "JM", "JMD"], ["Japan", "JP", "JPY"], ["Jordan", "JO", "JOD"],
    ["Kazakhstan", "KZ", "KZT"], ["Kenya", "KE", "KES"], ["Kiribati", "KI", "AUD"], ["Kosovo", "XK", "EUR"], ["Kuwait", "KW", "KWD"],
    ["Kyrgyzstan", "KG", "KGS"], ["Laos", "LA", "LAK"], ["Latvia", "LV", "EUR"], ["Lebanon", "LB", "LBP"], ["Lesotho", "LS", "LSL"],
    ["Liberia", "LR", "LRD"], ["Libya", "LY", "LYD"], ["Liechtenstein", "LI", "CHF"], ["Lithuania", "LT", "EUR"], ["Luxembourg", "LU", "EUR"],
    ["Madagascar", "MG", "MGA"], ["Malawi", "MW", "MWK"], ["Malaysia", "MY", "MYR"], ["Maldives", "MV", "MVR"], ["Mali", "ML", "XOF"],
    ["Malta", "MT", "EUR"], ["Marshall Islands", "MH", "USD"], ["Mauritania", "MR", "MRU"], ["Mauritius", "MU", "MUR"], ["Mexico", "MX", "MXN"],
    ["Micronesia", "FM", "USD"], ["Moldova", "MD", "MDL"], ["Monaco", "MC", "EUR"], ["Mongolia", "MN", "MNT"], ["Montenegro", "ME", "EUR"],
    ["Morocco", "MA", "MAD"], ["Mozambique", "MZ", "MZN"], ["Myanmar", "MM", "MMK"], ["Namibia", "NA", "NAD"], ["Nauru", "NR", "AUD"],
    ["Nepal", "NP", "NPR"], ["Netherlands", "NL", "EUR"], ["New Zealand", "NZ", "NZD"], ["Nicaragua", "NI", "NIO"], ["Niger", "NE", "XOF"],
    ["Nigeria", "NG", "NGN"], ["North Korea", "KP", "KPW"], ["North Macedonia", "MK", "MKD"], ["Norway", "NO", "NOK"], ["Oman", "OM", "OMR"],
    ["Pakistan", "PK", "PKR"], ["Palau", "PW", "USD"], ["Palestine", "PS", "ILS"], ["Panama", "PA", "PAB"], ["Papua New Guinea", "PG", "PGK"],
    ["Paraguay", "PY", "PYG"], ["Peru", "PE", "PEN"], ["Philippines", "PH", "PHP"], ["Poland", "PL", "PLN"], ["Portugal", "PT", "EUR"],
    ["Qatar", "QA", "QAR"], ["Romania", "RO", "RON"], ["Russia", "RU", "RUB"], ["Rwanda", "RW", "RWF"], ["Saint Kitts and Nevis", "KN", "XCD"],
    ["Saint Lucia", "LC", "XCD"], ["Saint Vincent and the Grenadines", "VC", "XCD"], ["Samoa", "WS", "WST"], ["San Marino", "SM", "EUR"],
    ["Sao Tome and Principe", "ST", "STN"], ["Saudi Arabia", "SA", "SAR"], ["Senegal", "SN", "XOF"], ["Serbia", "RS", "RSD"], ["Seychelles", "SC", "SCR"],
    ["Sierra Leone", "SL", "SLE"], ["Singapore", "SG", "SGD"], ["Slovakia", "SK", "EUR"], ["Slovenia", "SI", "EUR"], ["Solomon Islands", "SB", "SBD"],
    ["Somalia", "SO", "SOS"], ["South Africa", "ZA", "ZAR"], ["South Korea", "KR", "KRW"], ["South Sudan", "SS", "SSP"], ["Spain", "ES", "EUR"],
    ["Sri Lanka", "LK", "LKR"], ["Sudan", "SD", "SDG"], ["Suriname", "SR", "SRD"], ["Sweden", "SE", "SEK"], ["Switzerland", "CH", "CHF"],
    ["Syria", "SY", "SYP"], ["Taiwan", "TW", "TWD"], ["Tajikistan", "TJ", "TJS"], ["Tanzania", "TZ", "TZS"], ["Thailand", "TH", "THB"],
    ["Timor-Leste", "TL", "USD"], ["Togo", "TG", "XOF"], ["Tonga", "TO", "TOP"], ["Trinidad and Tobago", "TT", "TTD"], ["Tunisia", "TN", "TND"],
    ["Turkey", "TR", "TRY"], ["Turkmenistan", "TM", "TMT"], ["Tuvalu", "TV", "AUD"], ["Uganda", "UG", "UGX"], ["Ukraine", "UA", "UAH"],
    ["United Arab Emirates", "AE", "AED"], ["United Kingdom", "GB", "GBP"], ["United States", "US", "USD"], ["Uruguay", "UY", "UYU"], ["Uzbekistan", "UZ", "UZS"],
    ["Vanuatu", "VU", "VUV"], ["Vatican City", "VA", "EUR"], ["Venezuela", "VE", "VES"], ["Vietnam", "VN", "VND"], ["Yemen", "YE", "YER"],
    ["Zambia", "ZM", "ZMW"], ["Zimbabwe", "ZW", "ZWL"]
];

// ===== Approx local cost data for Travel Mode (illustrative, not live) =====
const TRAVEL_COSTS = {
    INR: { meal: 250, taxi: 150, coffee: 120 },
    USD: { meal: 15, taxi: 12, coffee: 5 },
    EUR: { meal: 15, taxi: 15, coffee: 4 },
    GBP: { meal: 14, taxi: 12, coffee: 3.5 },
    JPY: { meal: 1200, taxi: 1000, coffee: 450 },
    AED: { meal: 35, taxi: 20, coffee: 15 },
    THB: { meal: 150, taxi: 100, coffee: 80 },
    SGD: { meal: 12, taxi: 10, coffee: 5 },
    AUD: { meal: 20, taxi: 20, coffee: 5 },
    CAD: { meal: 18, taxi: 15, coffee: 4.5 },
    CHF: { meal: 25, taxi: 20, coffee: 5 },
    CNY: { meal: 40, taxi: 20, coffee: 30 },
    IDR: { meal: 50000, taxi: 40000, coffee: 35000 },
    MYR: { meal: 20, taxi: 15, coffee: 12 },
    NPR: { meal: 300, taxi: 200, coffee: 150 },
    LKR: { meal: 800, taxi: 500, coffee: 400 },
    ZAR: { meal: 120, taxi: 100, coffee: 40 },
    BRL: { meal: 40, taxi: 25, coffee: 8 },
    MXN: { meal: 150, taxi: 100, coffee: 45 },
    TRY: { meal: 200, taxi: 150, coffee: 60 },
    VND: { meal: 60000, taxi: 50000, coffee: 35000 },
    KRW: { meal: 12000, taxi: 8000, coffee: 5000 }
};

function flagEmoji(iso2) {
    return iso2.toUpperCase().replace(/./g, function (char) {
        return String.fromCodePoint(127397 + char.charCodeAt(0));
    });
}

const symbolCache = {};
function currencySymbol(currencyCode) {
    if (symbolCache[currencyCode]) return symbolCache[currencyCode];
    try {
        const parts = new Intl.NumberFormat("en", { style: "currency", currency: currencyCode })
            .formatToParts(0);
        const symPart = parts.find(function (p) { return p.type === "currency"; });
        const sym = symPart ? symPart.value : currencyCode;
        symbolCache[currencyCode] = sym;
        return sym;
    } catch (e) {
        symbolCache[currencyCode] = currencyCode;
        return currencyCode;
    }
}

const amount = document.getElementById("amount");
const amountSymbol = document.getElementById("amountSymbol");
const fromCountry = document.getElementById("fromCountry");
const toCountry = document.getElementById("toCountry");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");
const copyBtn = document.getElementById("copyBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const result = document.getElementById("result");
const rate = document.getElementById("rate");
const historySection = document.getElementById("historySection");
const historyList = document.getElementById("historyList");
const quickButtons = document.querySelectorAll(".quick-buttons button");
const fromSearch = document.getElementById("fromSearch");
const toSearch = document.getElementById("toSearch");
const quickAmountButtons = document.querySelectorAll(".quick-amounts button");
const fromFavBtn = document.getElementById("fromFav");
const toFavBtn = document.getElementById("toFav");
const favoritesBar = document.getElementById("favoritesBar");
const favChipsEl = document.getElementById("favChips");
const rateIntel = document.getElementById("rateIntel");
const changeBadge = document.getElementById("changeBadge");
const lastUpdated = document.getElementById("lastUpdated");
const sparkline = document.getElementById("sparkline");
const travelModeToggle = document.getElementById("travelModeToggle");
const travelCard = document.getElementById("travelCard");
const travelCountry = document.getElementById("travelCountry");
const travelBreakdown = document.getElementById("travelBreakdown");
const alertDirection = document.getElementById("alertDirection");
const alertTarget = document.getElementById("alertTarget");
const addAlertBtn = document.getElementById("addAlertBtn");
const alertsList = document.getElementById("alertsList");

let history = [];
let lastResultText = "";
let currentExchangeRate = null;

// ===== LocalStorage helpers =====
function loadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
}
function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}

let favorites = loadJSON("cx_favorites", []); // [{code, country}]
let alerts = loadJSON("cx_alerts", []);       // [{id, from, to, target, direction, triggered}]

// ===== Populate a country <select> =====
function fillCountrySelect(selectEl, defaultCountryName, filterTerm) {
    const term = (filterTerm || "").trim().toLowerCase();
    const previousCountry = selectEl.options[selectEl.selectedIndex]
        ? selectEl.options[selectEl.selectedIndex].dataset.country
        : null;

    selectEl.innerHTML = "";

    const list = term
        ? COUNTRIES.filter(function (c) {
            return c[0].toLowerCase().includes(term) || c[2].toLowerCase().includes(term);
        })
        : COUNTRIES;

    const finalList = list.length ? list : COUNTRIES;

    let selectedSomething = false;
    finalList.forEach(function (c) {
        const [name, iso2, currency] = c;
        const opt = document.createElement("option");
        opt.value = currency;
        opt.dataset.country = name;
        opt.dataset.iso2 = iso2;
        opt.innerText = flagEmoji(iso2) + "  " + name + " (" + currency + ")";

        const shouldSelect = defaultCountryName
            ? name === defaultCountryName
            : name === previousCountry;

        if (shouldSelect) {
            opt.selected = true;
            selectedSomething = true;
        }
        selectEl.appendChild(opt);
    });

    if (!selectedSomething && selectEl.options.length > 0) {
        selectEl.options[0].selected = true;
    }
}

fillCountrySelect(fromCountry, "India");
fillCountrySelect(toCountry, "United States");

if (fromSearch) {
    fromSearch.addEventListener("input", function () {
        fillCountrySelect(fromCountry, null, fromSearch.value);
        updateAmountSymbol();
        updateFavStars();
    });
}
if (toSearch) {
    toSearch.addEventListener("input", function () {
        fillCountrySelect(toCountry, null, toSearch.value);
        updateFavStars();
    });
}

function updateAmountSymbol() {
    const opt = fromCountry.options[fromCountry.selectedIndex];
    if (opt) amountSymbol.innerText = currencySymbol(opt.value);
}

function renderHistory() {
    if (history.length === 0) {
        historySection.hidden = true;
        return;
    }
    historySection.hidden = false;
    historyList.innerHTML = "";
    history.slice(0, 5).forEach(function (item) {
        const li = document.createElement("li");
        li.innerHTML = `<span>${item.from} → ${item.to}</span><span>${item.text}</span>`;
        historyList.appendChild(li);
    });
}

async function fetchExchangeRate(from, to) {
    try {
        const res = await fetch(`https://api.frankfurter.dev/v2/rate/${from}/${to}`);
        if (res.ok) {
            const data = await res.json();
            if (data && typeof data.rate === "number") return data.rate;
        }
    } catch (e) { /* fall through */ }

    try {
        const res2 = await fetch(`https://open.er-api.com/v6/latest/${from}`);
        if (res2.ok) {
            const data2 = await res2.json();
            if (data2 && data2.rates && typeof data2.rates[to] === "number") {
                return data2.rates[to];
            }
        }
    } catch (e) { /* fall through */ }

    return null;
}

// ===================== SMART CALCULATOR =====================
function evaluateExpression(expr) {
    const cleaned = expr.replace(/\s+/g, "");
    if (!cleaned) return null;
    if (!/^[0-9+\-*/().]+$/.test(cleaned)) return null;
    try {
        // eslint-disable-next-line no-new-func
        const value = Function('"use strict"; return (' + cleaned + ")")();
        return typeof value === "number" && isFinite(value) ? value : null;
    } catch (e) {
        return null;
    }
}

function resolveAmountField() {
    const raw = amount.value;
    if (/[+\-*/]/.test(raw.trim().slice(1))) { // has an operator after position 0 (avoid treating leading "-" as operator)
        const evaluated = evaluateExpression(raw);
        if (evaluated !== null) {
            amount.value = String(Math.round(evaluated * 100) / 100);
        }
    }
}

amount.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        resolveAmountField();
        convertCurrency();
    }
});
amount.addEventListener("blur", resolveAmountField);

// ===================== QUICK AMOUNTS =====================
quickAmountButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        amount.value = btn.dataset.amt;
        convertCurrency();
    });
});

// ===================== FAVORITES =====================
function isFavorite(code) {
    return favorites.some(function (f) { return f.code === code; });
}

function updateFavStars() {
    const fromOpt = fromCountry.options[fromCountry.selectedIndex];
    const toOpt = toCountry.options[toCountry.selectedIndex];
    if (fromOpt) fromFavBtn.classList.toggle("active", isFavorite(fromOpt.value));
    if (fromOpt) fromFavBtn.innerText = isFavorite(fromOpt.value) ? "★" : "☆";
    if (toOpt) toFavBtn.classList.toggle("active", isFavorite(toOpt.value));
    if (toOpt) toFavBtn.innerText = isFavorite(toOpt.value) ? "★" : "☆";
}

function toggleFavorite(selectEl) {
    const opt = selectEl.options[selectEl.selectedIndex];
    if (!opt) return;
    const code = opt.value;
    const country = opt.dataset.country;
    if (isFavorite(code)) {
        favorites = favorites.filter(function (f) { return f.code !== code; });
    } else {
        favorites.push({ code: code, country: country });
    }
    saveJSON("cx_favorites", favorites);
    updateFavStars();
    renderFavorites();
}

function renderFavorites() {
    if (favorites.length === 0) {
        favoritesBar.hidden = true;
        return;
    }
    favoritesBar.hidden = false;
    favChipsEl.innerHTML = "";
    favorites.forEach(function (f) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "fav-chip";
        chip.innerHTML = `<span>${f.country} (${f.code})</span><span class="remove-fav" data-code="${f.code}">✕</span>`;
        chip.addEventListener("click", function (e) {
            if (e.target.classList.contains("remove-fav")) {
                favorites = favorites.filter(function (x) { return x.code !== f.code; });
                saveJSON("cx_favorites", favorites);
                updateFavStars();
                renderFavorites();
                return;
            }
            fillCountrySelect(fromCountry, f.country);
            updateAmountSymbol();
            updateFavStars();
            convertCurrency();
        });
        favChipsEl.appendChild(chip);
    });
}

fromFavBtn.addEventListener("click", function () { toggleFavorite(fromCountry); });
toFavBtn.addEventListener("click", function () { toggleFavorite(toCountry); });

// ===================== RATE INTELLIGENCE =====================
function isoDate(d) { return d.toISOString().slice(0, 10); }

async function fetchRateHistory(from, to) {
    if (from === to) return null;
    try {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - 8);
        const url = `https://api.frankfurter.dev/v2/${isoDate(start)}..${isoDate(end)}?from=${from}&to=${to}`;
        const res = await fetch(url);
        if (!res.ok) return null;
        const data = await res.json();
        if (!data || !data.rates) return null;
        const dates = Object.keys(data.rates).sort();
        const values = dates.map(function (d) { return data.rates[d][to]; }).filter(function (v) { return typeof v === "number"; });
        return values.length >= 2 ? values : null;
    } catch (e) {
        return null;
    }
}

function drawSparkline(values) {
    const w = 100, h = 30;
    const min = Math.min.apply(null, values);
    const max = Math.max.apply(null, values);
    const range = max - min || 1;
    const step = w / (values.length - 1);
    const points = values.map(function (v, i) {
        const x = i * step;
        const y = h - ((v - min) / range) * h;
        return x.toFixed(2) + "," + y.toFixed(2);
    }).join(" ");
    const trendUp = values[values.length - 1] >= values[0];
    const color = trendUp ? "#4FBF8B" : "#E06C6C";
    sparkline.innerHTML = `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke" />`;
}

async function updateRateIntelligence(from, to) {
    const values = await fetchRateHistory(from, to);
    if (!values) {
        rateIntel.hidden = true;
        return;
    }
    rateIntel.hidden = false;
    const latest = values[values.length - 1];
    const prev = values[values.length - 2];
    const pctChange = ((latest - prev) / prev) * 100;

    changeBadge.innerText = (pctChange >= 0 ? "+" : "") + pctChange.toFixed(2) + "% (24h)";
    changeBadge.className = "change-badge " + (Math.abs(pctChange) < 0.01 ? "flat" : (pctChange > 0 ? "up" : "down"));

    lastUpdated.innerText = "Last updated: " + new Date().toLocaleTimeString();
    drawSparkline(values);
}

// ===================== TRAVEL MODE =====================
function updateTravelCard() {
    if (!travelModeToggle.checked) {
        travelCard.hidden = true;
        return;
    }
    const toOpt = toCountry.options[toCountry.selectedIndex];
    if (!toOpt || !currentExchangeRate) {
        travelCard.hidden = true;
        return;
    }
    const currency = toOpt.value;
    const costs = TRAVEL_COSTS[currency];
    const amountValue = Number(amount.value) || 0;
    const converted = amountValue * currentExchangeRate;

    travelCountry.innerText = toOpt.dataset.country;

    if (!costs) {
        travelCard.hidden = false;
        travelBreakdown.innerHTML = `<div>Detailed cost data isn't available yet for ${currency}.</div>`;
        return;
    }

    travelCard.hidden = false;
    const sym = currencySymbol(currency);
    const meals = Math.floor(converted / costs.meal);
    const taxis = Math.floor(converted / costs.taxi);
    const coffees = Math.floor(converted / costs.coffee);

    travelBreakdown.innerHTML = `
        <div><span>🍜 Average meal (~${sym}${costs.meal})</span><span>≈ ${meals} meals</span></div>
        <div><span>🚕 Average taxi ride (~${sym}${costs.taxi})</span><span>≈ ${taxis} rides</span></div>
        <div><span>☕ Average coffee (~${sym}${costs.coffee})</span><span>≈ ${coffees} coffees</span></div>
    `;
}

travelModeToggle.addEventListener("change", updateTravelCard);

// ===================== RATE ALERTS =====================
function requestNotifyPermission() {
    if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission().catch(function () { /* ignore */ });
    }
}
requestNotifyPermission();

function renderAlerts() {
    alertsList.innerHTML = "";
    if (alerts.length === 0) return;
    alerts.forEach(function (a) {
        const li = document.createElement("li");
        if (a.triggered) li.classList.add("triggered");
        const arrow = a.direction === "above" ? "≥" : "≤";
        li.innerHTML = `<span>${a.triggered ? "🔔" : "⏳"} 1 ${a.from} = ${arrow} ${a.target} ${a.to}</span>`;
        const removeBtn = document.createElement("button");
        removeBtn.className = "alert-remove";
        removeBtn.innerText = "✕";
        removeBtn.addEventListener("click", function () {
            alerts = alerts.filter(function (x) { return x.id !== a.id; });
            saveJSON("cx_alerts", alerts);
            renderAlerts();
        });
        li.appendChild(removeBtn);
        alertsList.appendChild(li);
    });
}

addAlertBtn.addEventListener("click", function () {
    const target = Number(alertTarget.value);
    if (!target || target <= 0) return;
    const fromOpt = fromCountry.options[fromCountry.selectedIndex];
    const toOpt = toCountry.options[toCountry.selectedIndex];
    if (!fromOpt || !toOpt) return;
    alerts.push({
        id: Date.now().toString(36),
        from: fromOpt.value,
        to: toOpt.value,
        target: target,
        direction: alertDirection.value,
        triggered: false
    });
    saveJSON("cx_alerts", alerts);
    alertTarget.value = "";
    renderAlerts();
});

function checkAlerts(from, to, exchangeRate) {
    let changed = false;
    alerts.forEach(function (a) {
        if (a.from !== from || a.to !== to || a.triggered) return;
        const hit = a.direction === "above" ? exchangeRate >= a.target : exchangeRate <= a.target;
        if (hit) {
            a.triggered = true;
            changed = true;
            const msg = `CurrencyX Alert: 1 ${from} = ${exchangeRate.toFixed(4)} ${to} (target ${a.target} reached)`;
            if ("Notification" in window && Notification.permission === "granted") {
                new Notification("CurrencyX Rate Alert", { body: msg });
            }
        }
    });
    if (changed) {
        saveJSON("cx_alerts", alerts);
        renderAlerts();
    }
}

// ===================== CONVERT =====================
async function convertCurrency() {
    resolveAmountField();
    const amountValue = Number(amount.value);
    const fromOpt = fromCountry.options[fromCountry.selectedIndex];
    const toOpt = toCountry.options[toCountry.selectedIndex];

    if (!fromOpt || !toOpt) return;

    const from = fromOpt.value;
    const to = toOpt.value;
    const fromLabel = fromOpt.dataset.country + " (" + from + ")";
    const toLabel = toOpt.dataset.country + " (" + to + ")";

    if (!amount.value || amountValue <= 0 || isNaN(amountValue)) {
        result.innerText = "Enter a valid amount";
        rate.innerText = "";
        return;
    }

    if (from === to) {
        const text = `${currencySymbol(to)}${amountValue.toFixed(2)} ${to}`;
        result.innerText = text;
        rate.innerText = `1 ${from} = 1 ${to}`;
        lastResultText = text;
        currentExchangeRate = 1;
        rateIntel.hidden = true;
        updateTravelCard();
        return;
    }

    result.innerText = "Loading...";
    rate.innerText = "Fetching exchange rate...";
    convertBtn.disabled = true;

    try {
        const exchangeRate = await fetchExchangeRate(from, to);

        if (exchangeRate === null) {
            result.innerText = "Conversion failed";
            rate.innerText = "This currency pair isn't supported by our data sources yet.";
            currentExchangeRate = null;
            rateIntel.hidden = true;
            travelCard.hidden = true;
            return;
        }

        currentExchangeRate = exchangeRate;
        const convertedAmount = amountValue * exchangeRate;
        const text = `${currencySymbol(to)}${convertedAmount.toFixed(2)} ${to}`;
        result.innerText = text;
        lastResultText = text;

        rate.innerText = `1 ${from} = ${exchangeRate.toFixed(4)} ${to}`;

        history.unshift({ from: fromLabel, to: toLabel, text: `${amountValue} ${from} = ${text}` });
        renderHistory();

        checkAlerts(from, to, exchangeRate);
        updateTravelCard();
        updateRateIntelligence(from, to); // non-blocking-ish, runs after main result

    } catch (error) {
        console.error(error);
        result.innerText = "Conversion failed";
        rate.innerText = "Check your internet connection and try again.";
    } finally {
        convertBtn.disabled = false;
    }
}

convertBtn.addEventListener("click", convertCurrency);

swapBtn.addEventListener("click", function () {
    const fromCountryName = fromCountry.options[fromCountry.selectedIndex].dataset.country;
    const toCountryName = toCountry.options[toCountry.selectedIndex].dataset.country;

    if (fromSearch) fromSearch.value = "";
    if (toSearch) toSearch.value = "";

    fillCountrySelect(fromCountry, toCountryName);
    fillCountrySelect(toCountry, fromCountryName);

    swapBtn.classList.add("spin");
    setTimeout(function () { swapBtn.classList.remove("spin"); }, 250);

    updateAmountSymbol();
    updateFavStars();
    convertCurrency();
});

fromCountry.addEventListener("change", function () {
    updateAmountSymbol();
    updateFavStars();
    convertCurrency();
});

toCountry.addEventListener("change", function () {
    updateFavStars();
    convertCurrency();
});

quickButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (fromSearch) fromSearch.value = "";
        if (toSearch) toSearch.value = "";
        fillCountrySelect(fromCountry, button.dataset.from);
        fillCountrySelect(toCountry, button.dataset.to);
        updateAmountSymbol();
        updateFavStars();
        convertCurrency();
    });
});

copyBtn.addEventListener("click", async function () {
    if (!lastResultText) return;
    try {
        await navigator.clipboard.writeText(lastResultText);
        copyBtn.innerText = "Copied!";
        copyBtn.classList.add("copied");
    } catch (err) {
        copyBtn.innerText = "Couldn't copy";
    }
    setTimeout(function () {
        copyBtn.innerText = "Copy";
        copyBtn.classList.remove("copied");
    }, 1500);
});

clearHistoryBtn.addEventListener("click", function () {
    history = [];
    renderHistory();
});

// ===== Init =====
updateAmountSymbol();
updateFavStars();
renderFavorites();
renderAlerts();
convertCurrency();

// ===== CurrencyX Trust Layer =====
(function () {
    const $ = function (id) { return document.getElementById(id); };
    const quotedRate = $("quotedRate"), feeAmount = $("feeAmount"), receivedAmount = $("receivedAmount");
    const trustBtn = $("trustBtn"), trustOut = $("trustOut");
    const trustLogEl = $("trustLog"), trustLogBox = $("trustLogBox"), clearTrustLog = $("clearTrustLog");

    let trustLog = loadJSON("cx_trust_log", []);
    let lastReport = null;

    function fmt(n, cur) {
        const locale = cur === "INR" ? "en-IN" : "en-US";
        return (n < 0 ? "-" : "") + currencySymbol(cur) + Math.abs(n).toLocaleString(locale, {
            minimumFractionDigits: 2, maximumFractionDigits: 2
        });
    }

    function codes() {
        const f = fromCountry.options[fromCountry.selectedIndex];
        const t = toCountry.options[toCountry.selectedIndex];
        return { from: f ? f.value : "—", to: t ? t.value : "—" };
    }

    function updateLabels() {
        const c = codes();
        $("tFrom").innerText = c.from; $("tFee").innerText = c.from;
        $("tTo").innerText = c.to; $("tRecv").innerText = c.to;
    }

    [fromCountry, toCountry].forEach(function (el) { el.addEventListener("change", updateLabels); });
    [fromSearch, toSearch].forEach(function (el) { if (el) el.addEventListener("input", updateLabels); });
    swapBtn.addEventListener("click", updateLabels);
    document.querySelectorAll(".quick-buttons button").forEach(function (b) { b.addEventListener("click", updateLabels); });

    function showMessage(text) {
        trustOut.hidden = false;
        trustOut.innerHTML = `<div class="verdict warn">${text}</div>`;
        lastReport = null;
    }

    function verdictFor(worst, quotedGiven, gapPct, from, to, ref) {
        if (quotedGiven && gapPct <= -0.5) {
            return { cls: "warn", text: `The offered rate is better than the reference rate (1 ${from} = ${ref.toFixed(4)} ${to}). That is unusual, so confirm the terms, fees and any conditions before you go ahead.` };
        }
        if (worst < 0.5) return { cls: "ok", text: "This is very close to the reference rate. The total cost looks small." };
        if (worst < 2) return { cls: "warn", text: "You are getting slightly less than the reference value. This is common, but compare a couple of options." };
        if (worst < 5) return { cls: "warn", text: "You are getting noticeably less than the reference value. Ask what fees and markup are included." };
        return { cls: "bad", text: "The offered rate is significantly different from the reference rate. Check fees and terms before exchanging." };
    }

    async function runCheck() {
        resolveAmountField();
        const amt = Number(amount.value);
        const c = codes(), from = c.from, to = c.to;
        updateLabels();

        if (!amt || amt <= 0) return showMessage("Enter a valid amount at the top first.");
        if (from === to) return showMessage("Pick two different currencies to compare.");
        const fee = Math.max(0, Number(feeAmount.value) || 0);
        if (fee >= amt) return showMessage("The fee is as big as the amount. Please check the fee value.");

        trustBtn.disabled = true;
        trustBtn.innerText = "Checking...";
        try {
            const ref = await fetchExchangeRate(from, to);
            if (ref === null) return showMessage("Could not get the reference rate for this pair. Try again later.");

            const quotedGiven = Number(quotedRate.value) > 0;
            const quoted = quotedGiven ? Number(quotedRate.value) : ref;
            const recv = Number(receivedAmount.value);

            const market = amt * ref;
            const feeCost = fee * ref;
            const markupCost = (amt - fee) * (ref - quoted);
            let final = (amt - fee) * quoted;
            let other = 0;
            if (recv > 0) { other = final - recv; final = recv; }

            const totalLoss = market - final;
            const lossPct = (totalLoss / market) * 100;
            const gapPct = ((ref - quoted) / ref) * 100;
            const effective = final / amt;
            const v = verdictFor(Math.max(quotedGiven ? gapPct : 0, lossPct), quotedGiven, gapPct, from, to, ref);

            let rows = `
                <div class="row"><span>You send</span><span>${fmt(amt, from)}</span></div>
                <div class="row"><span>Reference value (1 ${from} = ${ref.toFixed(4)} ${to})</span><span>${fmt(market, to)}</span></div>`;
            if (fee > 0) rows += `<div class="row minus"><span>Fixed fee</span><span>-${fmt(feeCost, to)}</span></div>`;
            if (quotedGiven) {
                rows += `<div class="row ${markupCost > 0 ? "minus" : "plus"}"><span>Rate difference (${quoted} vs ${ref.toFixed(4)})</span><span>${markupCost > 0 ? "-" : "+"}${fmt(Math.abs(markupCost), to)}</span></div>`;
            }
            if (recv > 0 && Math.abs(other) >= 0.01) {
                rows += `<div class="row ${other > 0 ? "minus" : "plus"}"><span>Other / unexplained charges</span><span>${other > 0 ? "-" : "+"}${fmt(Math.abs(other), to)}</span></div>`;
            }
            rows += `<div class="row total"><span>You get</span><span>${fmt(final, to)}</span></div>`;

            const parts = [];
            if (fee > 0) parts.push(`a fixed fee of ${fmt(fee, from)} (about ${fmt(feeCost, to)})`);
            if (quotedGiven && Math.abs(markupCost) >= 0.01) {
                parts.push(markupCost > 0
                    ? `a weaker exchange rate, which costs about ${fmt(markupCost, to)}`
                    : `a better exchange rate, which adds about ${fmt(Math.abs(markupCost), to)}`);
            }
            if (recv > 0 && other >= 0.01) parts.push(`${fmt(other, to)} that is not explained by the fee or the rate (possible extra charges)`);

            const speech = `You send ${fmt(amt, from)}. At the reference rate that is worth about ${fmt(market, to)}. You would get ${fmt(final, to)}, which is ${fmt(Math.abs(totalLoss), to)} ${totalLoss >= 0 ? "less" : "more"} than the reference value. Your effective rate is ${effective.toFixed(4)} ${to} per ${from}.`;
            const listHtml = parts.length ? `<ul>${parts.map(function (p) { return `<li>${p}</li>`; }).join("")}</ul>` : "";

            trustOut.hidden = false;
            trustOut.innerHTML = `
                <div class="verdict ${v.cls}" role="status">${v.text}</div>
                <div class="flow">${rows}</div>
                <p class="compare">Effective rate: <strong>1 ${from} = ${effective.toFixed(4)} ${to}</strong> · Reference: 1 ${from} = ${ref.toFixed(4)} ${to}<br>
                    Total cost vs reference: <strong>${fmt(totalLoss, to)}</strong> (${lossPct.toFixed(2)}%)</p>
                <div class="explain"><strong>In simple words:</strong> ${speech}
                    ${parts.length ? "<br>What caused the difference:" + listHtml : ""}</div>
                <div class="trust-actions">
                    <button type="button" id="speakBtn">🔊 Read aloud</button>
                    <button type="button" id="saveTxBtn">💾 Save this transaction</button>
                </div>`;

            lastReport = { d: new Date().toLocaleDateString(), from: from, to: to, amt: amt, final: final, diff: totalLoss };
            $("speakBtn").addEventListener("click", function () { speak(speech); });
            $("saveTxBtn").addEventListener("click", saveTransaction);
        } catch (e) {
            console.error(e);
            showMessage("Something went wrong. Check your internet connection and try again.");
        } finally {
            trustBtn.disabled = false;
            trustBtn.innerText = "Check real cost →";
        }
    }

    function speak(text) {
        if (!("speechSynthesis" in window)) return;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }

    function saveTransaction() {
        if (!lastReport) return;
        trustLog.unshift(lastReport);
        trustLog = trustLog.slice(0, 20);
        saveJSON("cx_trust_log", trustLog);
        renderTrustLog();
        const btn = $("saveTxBtn");
        if (btn) { btn.innerText = "✓ Saved"; btn.disabled = true; }
    }

    function renderTrustLog() {
        trustLogBox.hidden = trustLog.length === 0;
        trustLogEl.innerHTML = "";
        trustLog.slice(0, 5).forEach(function (t) {
            const li = document.createElement("li");
            const lost = t.diff >= 0;
            li.innerHTML = `<span>${t.d} · ${fmt(t.amt, t.from)} → ${fmt(t.final, t.to)}</span><span class="${lost ? "lost" : "gained"}">${lost ? "-" : "+"}${fmt(Math.abs(t.diff), t.to)}</span>`;
            trustLogEl.appendChild(li);
        });
    }

    trustBtn.addEventListener("click", runCheck);
    clearTrustLog.addEventListener("click", function () {
        trustLog = [];
        saveJSON("cx_trust_log", trustLog);
        renderTrustLog();
    });

    updateLabels();
    renderTrustLog();
})();