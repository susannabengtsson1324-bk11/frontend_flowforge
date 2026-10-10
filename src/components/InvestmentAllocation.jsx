import { useState } from "react";
import { Card, CardContent } from "./UI/card.jsx";
import { Slider } from "./UI/slider.jsx";

export default function InvestmentAllocation({ initialAmount, currency }) {
  const [sliderValue, setSliderValue] = useState([50]);

  const allocated = (initialAmount * (sliderValue[0] || 0)) / 100;
  const remaining = initialAmount - allocated;
  const formatAmount = (amount) =>
    new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section
      aria-label="Investment allocation"
      className="my-5 w-full max-w-md space-y-3"
    >
      <Card className="w-full rounded-xl border border-white/10 bg-black/40 p-4 shadow-lg">
        <div className="mb-3 flex items-center justify-between gap-3">
          <label
            htmlFor="investment-slider"
            className="text-sm font-medium text-white"
            style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
          >
            Investment allocation
          </label>
          <output
            htmlFor="investment-slider"
            className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-sm font-semibold text-emerald-300"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            {sliderValue[0]}%
          </output>
        </div>

        <Slider
          id="investment-slider"
          aria-label="Investment allocation"
          min={0}
          max={100}
          step={1}
          value={sliderValue}
          onValueChange={setSliderValue}
          className="py-2"
          trackClassName="h-2 bg-white/10"
          rangeClassName="bg-gradient-to-r from-emerald-500 via-green-400 to-lime-300"
          thumbClassName="h-5 w-5 border-2 border-emerald-300 bg-gradient-to-br from-white to-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.65)] focus-visible:ring-2 focus-visible:ring-emerald-300"
        />

        <div
          className="mt-2 flex justify-between text-[10px] text-white/50"
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          <span>0%</span>
          <span>100%</span>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Card className="rounded-lg border border-emerald-400/30 bg-emerald-400/10">
          <CardContent className="p-3">
            <p
              className="text-[10px] font-medium uppercase tracking-wider text-white/60"
              style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              Allocated
            </p>
            <p
              className="mt-1 text-lg font-semibold text-emerald-300"
              style={{ fontFamily: "'Literaturnaya', serif" }}
            >
              {formatAmount(allocated)}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-lg border border-white/10 bg-white/5">
          <CardContent className="p-3">
            <p
              className="text-[10px] font-medium uppercase tracking-wider text-white/60"
              style={{ fontFamily: "'Hanken Grotesk', sans-serif" }}
            >
              Remaining
            </p>
            <p
              className="mt-1 text-lg font-semibold text-white"
              style={{ fontFamily: "'Literaturnaya', serif" }}
            >
              {formatAmount(remaining)}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
