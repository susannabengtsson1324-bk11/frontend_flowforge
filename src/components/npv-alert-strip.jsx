import { useState } from "react";
import { Info } from "lucide-react";
import Abbr from "./ui/abbr.jsx";
import { MOBILE_QUERY } from "./hooks/use-mobile.js";

const NPV = <Abbr title="Net present value">NPV</Abbr>;
const PV = <Abbr title="Present value">PV</Abbr>;
const TEXT = {
  en: {
    title: "What decides whether it pays off",
    show: "Show",
    hide: "Hide",
    quote: "Remember that time is money.",
    quoteSource: (
      <>
        — Benjamin Franklin, <cite>Advice to a Young Tradesman</cite>, 1748
      </>
    ),
    events: [
      {
        key: "cashflows",
        label: "Money in and out",
        impact: (
          <>
            Any change to costs or income shifts the net present value ({NPV})
            directly.
          </>
        ),
      },
      {
        key: "timing",
        label: "When the money arrives",
        impact: (
          <>
            Money that arrives later is worth less today, so moving a cash flow
            changes its present value ({PV}).
          </>
        ),
      },
      {
        key: "rate",
        label: "Discount rate (r)",
        impact: (
          <>
            A higher r makes future money worth less today. It is the single
            biggest driver of {NPV}.
          </>
        ),
      },
      {
        key: "cf0",
        label: "Starting amount (CF₀)",
        impact:
          "What you pay at the start is already in today's money, so it counts in full.",
      },
      {
        key: "risk",
        label: "Risk profile",
        impact:
          "The less certain the investment, the higher the return you should demand, and the lower its value today.",
      },
      {
        key: "growth",
        label: "Expected growth",
        impact:
          "If the inflows grow every year, the investment is worth more today. But the closer growth gets to the rate, the less reliable the estimate.",
      },
      {
        key: "terminal",
        label: "Value after the last year",
        impact:
          "If the investment keeps paying after the last year, like a flat you keep, that is added as a final value.",
      },
      {
        key: "frequency",
        label: "How often interest is added",
        impact:
          "Interest added monthly grows a little faster than interest added once a year.",
      },
    ],
  },
  sv: {
    title: "Vad avgör om investeringen lönar sig",
    show: "Visa",
    hide: "Dölj",
    quote: "Remember that time is money.",
    quoteSource: (
      <>
        – Benjamin Franklin, <cite>Advice to a Young Tradesman</cite>, 1748
      </>
    ),
    events: [
      {
        key: "cashflows",
        label: "Belopp in och ut",
        impact:
          "Ändrade kostnader eller intäkter påverkar nettonuvärdet direkt.",
      },
      {
        key: "timing",
        label: "När pengarna kommer",
        impact:
          "Pengar som kommer senare är värda mindre i dag, så om du flyttar ett kassaflöde ändras dess nuvärde.",
      },
      {
        key: "rate",
        label: "Diskonteringsränta (r)",
        impact:
          "Högre r gör framtida pengar mindre värda i dag. Det är den enskilt största faktorn för nettonuvärdet.",
      },
      {
        key: "cf0",
        label: "Startbelopp (CF₀)",
        impact:
          "Det du betalar i början är redan i dagens pengar, så det räknas till fullt belopp.",
      },
      {
        key: "risk",
        label: "Riskprofil",
        impact:
          "Ju osäkrare investeringen är, desto högre avkastning bör du kräva, och desto lägre blir värdet i dag.",
      },
      {
        key: "growth",
        label: "Förväntad tillväxt",
        impact:
          "Om inflödena växer varje år blir investeringen mer värd i dag. Men ju närmare tillväxten ligger räntan, desto osäkrare blir kalkylen.",
      },
      {
        key: "terminal",
        label: "Värde efter sista året",
        impact:
          "Om investeringen ger pengar även efter sista året, till exempel en lägenhet du behåller, räknas det in som ett slutvärde.",
      },
      {
        key: "frequency",
        label: "Hur ofta räntan läggs till",
        impact:
          "Ränta som läggs till varje månad växer lite snabbare än ränta som läggs till en gång om året.",
      },
    ],
  },
};

// Open by default on desktop, closed on phones.
// Uses the shared breakpoint from use-mobile, so it always matches the sidebar.
const isDesktop = () =>
  typeof window !== "undefined" && !window.matchMedia(MOBILE_QUERY).matches;

export default function NpvAlertStrip({ language = "en" }) {
  const text = TEXT[language] ?? TEXT.en;
  const [open, setOpen] = useState(isDesktop);

  return (
    <details
      className="npv-strip"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary className="npv-strip__summary">
        <Info className="npv-strip__icon" aria-hidden="true" />
        <span className="npv-strip__title">{text.title}</span>
        <span className="npv-strip__hint" aria-hidden="true">
          {open ? text.hide : text.show}
        </span>
      </summary>

      <ul className="npv-strip__list">
        {text.events.map((event) => (
          <li key={event.key} className="npv-strip__item">
            <span className="npv-strip__label">{event.label}</span>
            <span className="npv-strip__impact">{event.impact}</span>
          </li>
        ))}
      </ul>

      <blockquote className="npv-strip__quote">
        <p lang="en">{text.quote}</p>
        <footer>{text.quoteSource}</footer>
      </blockquote>
    </details>
  );
}
