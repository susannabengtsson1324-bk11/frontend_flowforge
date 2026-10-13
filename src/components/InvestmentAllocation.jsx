import { useState } from "react";
import { Card, CardContent } from "./UI/card.jsx";
import { Slider } from "./UI/slider.jsx";

const TEXT = {
  en: {
    title: "Investment allocation",
    allocated: "Allocated",
    remaining: "Remaining",
    locale: "en-US",
  },
  sv: {
    title: "Investeringsfördelning",
    allocated: "Allokerat",
    remaining: "Återstår",
    locale: "sv-SE",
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
  const formatAmount = (amount) =>
    new Intl.NumberFormat(text.locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section aria-label={text.title} className="ia">
      <Card className="ia__card">
        <div className="ia__header">
          <span className="ia__label">{text.title}</span>
          <output htmlFor="investment-slider" className="ia__percent">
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
          className="ia__slider"
          trackClassName="h-2 bg-white/10"
          rangeClassName="bg-gradient-to-r from-emerald-500 via-green-400 to-lime-300"
          thumbClassName="h-5 w-5 border-2 border-emerald-300 bg-gradient-to-br from-white to-emerald-200 shadow-[0_0_12px_rgba(52,211,153,0.65)] focus-visible:ring-2 focus-visible:ring-emerald-300"
        />

        <div className="ia__scale" aria-hidden="true">
          <span>0%</span>
          <span>100%</span>
        </div>
      </Card>

      <div className="ia__stats">
        <Card className="ia__stat ia__stat--allocated">
          <CardContent className="ia__stat-body">
            <p className="ia__stat-label">{text.allocated}</p>
            <p className="ia__stat-value ia__stat-value--allocated">
              {formatAmount(allocated)}
            </p>
          </CardContent>
        </Card>

        <Card className="ia__stat ia__stat--remaining">
          <CardContent className="ia__stat-body">
            <p className="ia__stat-label">{text.remaining}</p>
            <p className="ia__stat-value">{formatAmount(remaining)}</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
