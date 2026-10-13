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
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

export function useGoldRates() {
  const [gold, setGold] = useState(GOLD_FALLBACK);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      fetchJson("https://api.gold-api.com/price/XAU", controller.signal),
      fetchJson("https://open.er-api.com/v6/latest/USD", controller.signal),
    ])
      .then(([price, fx]) => {
        const spotUSD = Number(price.price);
        if (!Number.isFinite(spotUSD)) return;

        setGold({
          spotUSD,
          asOf: price.updatedAt ?? new Date().toISOString(),
          live: true,
          currencies: Object.keys(FLAGS)
            .filter(
              (code) => code === "USD" || Number.isFinite(fx.rates?.[code]),
            )
            .map((code) => ({
              code,
              flag: FLAGS[code],
              perOz: code === "USD" ? spotUSD : spotUSD * fx.rates[code],
            })),
        });
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  return gold;
}
