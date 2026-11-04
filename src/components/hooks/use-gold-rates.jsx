import { useEffect, useState } from "react";

/* Currencies shown in the gold strip, in display order. */
const FLAGS = { SEK: "🇸🇪", USD: "🇺🇸", EUR: "🇪🇺" };

const GOLD_URL = "https://api.gold-api.com/price/XAU";
const FX_URL = "https://open.er-api.com/v6/latest/USD";

/* Shown until live prices arrive, or if they never do.
   Dated and marked live: false, so the UI can say it is not today's price. */
export const GOLD_FALLBACK = {
  spotUSD: 4195.6,
  asOf: "2026-10-10T20:00:00Z",
  live: false,
  currencies: [
    { code: "SEK", flag: FLAGS.SEK, perOz: 41920 },
    { code: "USD", flag: FLAGS.USD, perOz: 4195.6 },
    { code: "EUR", flag: FLAGS.EUR, perOz: 3744.1 },
  ],
};

/* Debug output only while developing (npm run dev), never in the built app. */
const debug = import.meta.env.DEV ? console.debug.bind(console) : () => {};

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`${url} failed: ${response.status}`);
  return response.json();
}

/* Price per troy ounce in each currency, from the USD spot price and USD rates. */
function toCurrencies(spotUSD, rates = {}) {
  return Object.keys(FLAGS)
    .filter((code) => code === "USD" || Number.isFinite(rates[code]))
    .map((code) => ({
      code,
      flag: FLAGS[code],
      perOz: code === "USD" ? spotUSD : spotUSD * rates[code],
    }));
}

/* Live gold price in SEK, USD and EUR.
   Starts with GOLD_FALLBACK and keeps it if either request fails,
   so the strip never mixes live and old prices. */
export function useGoldRates() {
  const [gold, setGold] = useState(GOLD_FALLBACK);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const [price, fx] = await Promise.all([
          fetchJson(GOLD_URL, controller.signal),
          fetchJson(FX_URL, controller.signal),
        ]);

        const spotUSD = Number(price.price);
        if (!Number.isFinite(spotUSD)) {
          debug("Gold price is not a number, keeping fallback:", price.price);
          return;
        }

        setGold({
          spotUSD,
          asOf: price.updatedAt ?? new Date().toISOString(),
          live: true,
          currencies: toCurrencies(spotUSD, fx.rates),
        });
      } catch (error) {
        // AbortError = the component was removed before the answer came; not a fault.
        if (error.name !== "AbortError") {
          console.error(
            "Gold prices could not be loaded; showing the fallback.",
            error,
          );
        }
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return gold;
}
