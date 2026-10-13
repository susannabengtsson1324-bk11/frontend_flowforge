import { useState } from "react";
import { Card, CardContent } from "./ui/card.jsx";
import { Slider } from "./ui/slider.jsx";
import { makeCurrencyFormatter } from "../lib/currency-formatter.js";

const TEXT = {
  en: {
    title: "Investment allocation",
    allocated: "Allocated",
    remaining: "Remaining",
  },
  sv: {
    title: "Investeringsfördelning",
    allocated: "Allokerat",
    remaining: "Återstår",
  },
};

export default function InvestmentAllocation({
  initialAmount,
  currency,
  language = "en",
}) {
  const text = TEXT[language] ?? TEXT.en;
  const [sliderValue, setSliderValue] = useState([50]);

  const allocated = (initialAmount * (sliderValue[0] || 0)) / 100;
  const remaining = initialAmount - allocated;
  const formatAmount = makeCurrencyFormatter(language, currency);

  return (
    <section aria-label={text.title} className="investment-allocation">
      <Card className="investment-allocation__card">
        <div className="investment-allocation__header">
          <span className="investment-allocation__label">{text.title}</span>
          <output
            htmlFor="investment-slider"
            className="investment-allocation__percent"
          >
            {sliderValue[0]}%
          </output>
        </div>

        <Slider
          id="investment-slider"
          aria-label={text.title}
          min={0}
          max={100}
          step={1}
          value={sliderValue}
          onValueChange={setSliderValue}
          className="investment-allocation__slider"
          trackClassName="h-2 bg-white/10"
          rangeClassName="bg-gradient-to-r from-emerald-500 via-green-400 to-lime-300"
          thumbClassName="h-5 w-5 border-2 border-emerald-300 bg-gradient-to-br from-white to-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.65)] focus-visible:ring-2 focus-visible:ring-emerald-300"
        />

        <div className="investment-allocation__scale" aria-hidden="true">
          <span>0%</span>
          <span>100%</span>
        </div>
      </Card>

      <div className="investment-allocation__stats">
        <Card className="investment-allocation__stat investment-allocation__stat--allocated">
          <CardContent className="investment-allocation__stat-body">
            <p className="investment-allocation__stat-label">
              {text.allocated}
            </p>
            <p className="investment-allocation__stat-value investment-allocation__stat-value--allocated">
              {formatAmount(allocated)}
            </p>
          </CardContent>
        </Card>

        <Card className="investment-allocation__stat investment-allocation__stat--remaining">
          <CardContent className="investment-allocation__stat-body">
            <p className="investment-allocation__stat-label">
              {text.remaining}
            </p>
            <p className="investment-allocation__stat-value">
              {formatAmount(remaining)}
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
