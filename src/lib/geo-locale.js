// src/lib/geo-locale.js
// Helpers that turn a browser position into a language + currency
// that match what the app's switcher supports (en/sv and SEK/USD/EUR).

const EURO_COUNTRIES = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PT",
  "SK",
  "SI",
  "ES",
]);

// How long to wait for the browser position and for the country lookup.
const POSITION_TIMEOUT_MS = 10000;
const LOOKUP_TIMEOUT_MS = 8000;

export const GEO_ERROR_MESSAGE = "Sorry, we are unable to get your location";

// Country code -> { language, currency }. Adjust the values if your
// switcher uses different identifiers (e.g. "sek" instead of "SEK").
export function localeForCountry(countryCode) {
  if (countryCode === "SE") return { language: "sv", currency: "SEK" };
  if (EURO_COUNTRIES.has(countryCode))
    return { language: "en", currency: "EUR" };
  return { language: "en", currency: "USD" };
}

// Modernizr feature test when the script is loaded, plain check otherwise.
export function isGeolocationSupported() {
  if (typeof window === "undefined") return false;
  if (window.Modernizr && "geolocation" in window.Modernizr) {
    return Boolean(window.Modernizr.geolocation);
  }
  return "geolocation" in navigator;
}

// Promise wrapper around getCurrentPosition(success, fail).
// The timeout makes a slow lookup fail with code 3 instead of waiting forever.
export function getPosition() {
  return new Promise((success, fail) => {
    navigator.geolocation.getCurrentPosition(success, fail, {
      timeout: POSITION_TIMEOUT_MS,
      maximumAge: 300000,
    });
  });
}

// Reverse geocode to a country code. Uses BigDataCloud's free client
// endpoint (no API key). Returns null if the lookup fails.
export async function countryFromCoords(latitude, longitude) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), LOOKUP_TIMEOUT_MS);

  try {
    // A country does not need an exact position, so only ~1 km precision
    // (two decimals) is sent to the third-party service.
    const lat = Number(latitude).toFixed(2);
    const lon = Number(longitude).toFixed(2);
    const url =
      "https://api.bigdatacloud.net/data/reverse-geocode-client" +
      `?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) return null;
    const data = await response.json();
    const code = String(data.countryCode ?? "").toUpperCase();

    return /^[A-Z]{2}$/.test(code) ? code : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
