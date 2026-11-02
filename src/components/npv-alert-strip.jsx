import { useState } from "react";
import { Info } from "lucide-react";
import Abbr from "./ui/abbr.jsx";

const NPV = <Abbr title="Net present value">NPV</Abbr>;
const PV = <Abbr title="Present value">PV</Abbr>;
const TEXT = {
  en: {
    title: "What moves NPV",
    show: "Show",
    hide: "Hide",
    events: [
      {
        key: "cashflows",
        label: "Cash-flow amounts",
        impact: <>Any change to costs or benefits shifts {NPV} directly.</>,
      },
      {
        key: "timing",
        label: "Timing of cash flows",
        impact: (
          <>Later cash flows discount harder, so moving a flow changes {PV}.</>
        ),
      },
      {
        key: "rate",
        label: "Discount rate (r)",
        impact: (
          <>
            Higher r shrinks future {PV}; the single biggest {NPV} driver.
          </>
        ),
      },
      {
        key: "cf0",
        label: "Initial investment (CF₀)",
        impact:
          "Upfront cost is never discounted, so it is added at face value.",
      },
      {
        key: "risk",
        label: "Risk profile",
        impact: <>Higher risk means a higher r and a lower {NPV}.</>,
      },
      {
        key: "growth",
        label: "Growth assumptions",
        impact: <>Growing inflows raise {PV}; r−g narrows the margin.</>,
      },
      {
        key: "terminal",
        label: "Terminal value",
        impact: "Long-lived projects gain PV = CF / r at the horizon.",
      },
      {
        key: "frequency",
        label: "Compounding frequency",
        impact: <>Monthly vs annual changes the per-period rate and {NPV}.</>,
      },
    ],
  },
  sv: {
    title: "Vad påverkar nettonuvärdet",
    show: "Visa",
    hide: "Dölj",
    events: [
      {
        key: "cashflows",
        label: "Kassaflödesbelopp",
        impact:
          "Ändrade kostnader eller intäkter påverkar nettonuvärdet direkt.",
      },
      {
        key: "timing",
        label: "Kassaflödenas tidpunkt",
        impact:
          "Senare kassaflöden diskonteras hårdare, så om du flyttar ett flöde ändras nuvärdet.",
      },
      {
        key: "rate",
        label: "Diskonteringsränta (r)",
        impact:
          "Högre r minskar framtida nuvärde; den enskilt största drivkraften.",
      },
      {
        key: "cf0",
        label: "Initial investering (CF₀)",
        impact:
          "Utgiften i början diskonteras aldrig, så den räknas till fullt belopp.",
      },
      {
        key: "risk",
        label: "Riskprofil",
        impact: "Högre risk ger högre r och lägre nettonuvärde.",
      },
      {
        key: "growth",
        label: "Tillväxtantaganden",
        impact: "Växande inflöden höjer nuvärdet; r−g minskar marginalen.",
      },
      {
        key: "terminal",
        label: "Restvärde",
        impact:
          "Långlivade projekt får nuvärdet CF / r i slutet av tidshorisonten.",
      },
      {
        key: "frequency",
        label: "Kapitaliseringsfrekvens",
        impact: "Månadsvis eller årsvis ändrar periodräntan och nettonuvärdet.",
      },
    ],
  },
};

const isDesktop = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 768px)").matches;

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
    </details>
  );
}
