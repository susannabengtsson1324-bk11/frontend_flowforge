import { useEffect, useState } from "react";

const FLAGS = { SEK: "🇸🇪", USD: "🇺🇸", EUR: "🇪🇺" };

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

async function fetchJson(url, signal) {
  console.log("➡️ Fetching:", url);
  const response = await fetch(url, { signal });
  console.log("⬅️ Response:", url, response.status);

  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

export function useGoldRates() {
  const [gold, setGold] = useState(GOLD_FALLBACK);

  // 1. Runs every time the hook runs — shows which data is in use
  console.log("useGoldRates render, live:", gold.live);

  useEffect(() => {
    console.log("🚀 Effect started, fetching live prices");
    console.time("gold fetch");

    const controller = new AbortController();

    Promise.all([
      fetchJson("https://api.gold-api.com/price/XAU", controller.signal),
      fetchJson("https://open.er-api.com/v6/latest/USD", controller.signal),
    ])
      .then(([price, fx]) => {
        console.timeEnd("gold fetch");

        // 2. See exactly what the APIs sent back
        console.group("API data");
        console.log("Gold API:", price);
        console.log("Rates for our currencies:", {
          SEK: fx.rates?.SEK,
          EUR: fx.rates?.EUR,
        });
        console.groupEnd();

        const spotUSD = Number(price.price);
        console.log({ spotUSD });

        if (!Number.isFinite(spotUSD)) {
          // 3. Explains why the fallback is kept
          console.warn("Gold price is not a valid number:", price.price);
          return;
        }

        const currencies = Object.keys(FLAGS)
          .filter(
            (code) => code === "USD" || Number.isFinite(fx.rates?.[code]),
          )
          .map((code) => ({
            code,
            flag: FLAGS[code],
            perOz: code === "USD" ? spotUSD : spotUSD * fx.rates[code],
          }));

        // 4. The calculated prices as a table
        console.table(currencies);

        setGold({
          spotUSD,
          asOf: price.updatedAt ?? new Date().toISOString(),
          live: true,
          currencies,
        });
        console.log("✅ Live prices saved");
      })
      .catch((error) => {
        // 5. Shows what went wrong (instead of silently ignoring it)
        if (error.name === "AbortError") {
          console.log("⏹️ Request canceled (component removed)");
        } else {
          console.error("❌ Fetching gold failed, keeping fallback:", error);
        }
      });

    return () => {
      console.log("🧹 Cleanup, canceling any unfinished requests");
      controller.abort();
    };
  }, []);

  return gold;
}