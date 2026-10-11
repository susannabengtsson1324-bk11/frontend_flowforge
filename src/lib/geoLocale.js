// src/lib/geoLocale.js
// Helpers that turn a browser position into a language + currency
// that match what the app's switcher supports (en/sv and SEK/USD/EUR).

const EURO_COUNTRIES = new Set([
  "AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE",
  "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES",
]);

export const GEO_ERROR_MESSAGE = "Sorry, we are unable to get your location";

// Country code -> { language, currency }. Adjust the values if your
// switcher uses different identifiers (e.g. "sek" instead of "SEK").
export function localeForCountry(countryCode) {
  if (countryCode === "SE") return { language: "sv", currency: "SEK" };
  if (EURO_COUNTRIES.has(countryCode)) return { language: "en", currency: "EUR" };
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

// Promise wrapper around getCurrentPosition(success, fail)
export function getPosition() {
  return new Promise((success, fail) => {
    navigator.geolocation.getCurrentPosition(success, fail);
  });
}

// Reverse geocode to a country code. Uses BigDataCloud's free client
// endpoint (no API key). Returns null if the lookup fails.
export async function countryFromCoords(latitude, longitude) {
  try {
    const url =
      "https://api.bigdatacloud.net/data/reverse-geocode-client" +
      `?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
    const response = await fetch(url);
    if (!response.ok) return null;
    const data = await response.json();
    return data.countryCode || null;
  } catch {
    return null;
  }
}