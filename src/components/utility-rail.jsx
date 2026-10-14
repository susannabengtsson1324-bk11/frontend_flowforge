import { useEffect, useRef } from "react";
import { Download, FileJson } from "lucide-react";
import { fmtPct } from "../lib/finance.js";

const LABELS = {
  en: {
    nav: "Scenario utilities",
    scenario: "Scenario",
    scenarios: "Available scenarios",
    json: "Export JSON payload",
    excel: "Export CSV",
    rates: "Rates",
  },
  sv: {
    nav: "Scenariofunktioner",
    scenario: "Scenario",
    scenarios: "Tillgängliga scenarier",
    json: "Exportera JSON",
    excel: "Exportera CSV",
    rates: "Räntor",
  },
};

export default function UtilityRail({
  branding,
  menu,
  scenarios = [],
  activeKey,
  onSelect,
  ticker = [],
  onExportExcel,
  onExportJSON,
  language = "en",
}) {
  const text = LABELS[language] ?? LABELS.en;
  const groupRef = useRef(null);

  // Keep the active scenario visible when the list scrolls horizontally.
  useEffect(() => {
    const active = groupRef.current?.querySelector('[aria-pressed="true"]');
    active?.scrollIntoView?.({ block: "nearest", inline: "nearest" });
  }, [activeKey]);

  const handleKeyDown = (event) => {
    const keys = ["ArrowLeft", "ArrowRight", "Home", "End"];
    if (!keys.includes(event.key)) return;

    const buttons = [...groupRef.current.querySelectorAll("button")];
    const current = buttons.indexOf(document.activeElement);
    if (current === -1) return;

    event.preventDefault();
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % buttons.length;
    if (event.key === "ArrowLeft")
      next = (current - 1 + buttons.length) % buttons.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = buttons.length - 1;

    buttons[next].focus();
    onSelect?.(scenarios[next].key);
  };

  return (
    <nav aria-label={text.nav} className="utility-rail-bar">
      <div className="utility-rail-bar__row">
        <div className="utility-rail-bar__brand">{branding}</div>

        <div className="utility-rail-bar__actions">
          <button
            type="button"
            onClick={onExportJSON}
            disabled={!onExportJSON}
            aria-label={text.json}
            title={text.json}
            className="utility-action-button utility-rail-bar__action"
          >
            <FileJson size={16} aria-hidden="true" />
            <span className="utility-rail-bar__action-label">JSON</span>
          </button>

          <button
            type="button"
            onClick={onExportExcel}
            disabled={!onExportExcel}
            aria-label={text.excel}
            title={text.excel}
            className="utility-action-button utility-rail-bar__action utility-rail-bar__action--primary"
          >
            <Download size={16} aria-hidden="true" />
            <span className="utility-rail-bar__action-label">CSV</span>
          </button>

          {menu}
        </div>

        <div className="utility-rail-bar__scenario-box">
          <span className="utility-rail-bar__scenario-label">
            {text.scenario}
          </span>

          <div
            ref={groupRef}
            role="group"
            aria-label={text.scenarios}
            onKeyDown={handleKeyDown}
            className="utility-rail__scenarios utility-rail-bar__scenarios"
          >
            {scenarios.map((scenario) => (
              <button
                key={scenario.key}
                type="button"
                aria-pressed={activeKey === scenario.key}
                title={scenario.name}
                onClick={() => onSelect?.(scenario.key)}
                className={`utility-rail__scenario utility-rail-bar__scenario${
                  activeKey === scenario.key
                    ? " utility-rail__scenario--active"
                    : ""
                }`}
              >
                {scenario.name}
              </button>
            ))}
          </div>
        </div>

        {ticker.length > 0 && (
          // aria-label is not allowed on a plain div, so the group has a role.
          <div
            className="utility-rail-bar__ticker"
            role="group"
            aria-label={text.rates}
          >
            {ticker.map((item, index) => {
              const valueClass =
                item.kind === "ear"
                  ? "utility-rail-bar__ticker-value utility-rail-bar__ticker-value--ear"
                  : "utility-rail-bar__ticker-value";

              // A rate with an onSelect is a button that takes the visitor to
              // the place where it can be changed.
              if (item.onSelect) {
                return (
                  <button
                    key={`${item.label}-${index}`}
                    type="button"
                    onClick={item.onSelect}
                    title={item.hint}
                    className="utility-rail-bar__ticker-item utility-rail-bar__ticker-item--action"
                  >
                    <span className="utility-rail-bar__ticker-label">
                      {item.label}
                    </span>
                    <span className={valueClass}>{fmtPct(item.value, 3)}</span>
                    <span className="utility-rail-bar__ticker-hint">
                      {item.hint}
                    </span>
                  </button>
                );
              }

              return (
                <span
                  key={`${item.label}-${index}`}
                  className="utility-rail-bar__ticker-item"
                >
                  <span className="utility-rail-bar__ticker-label">
                    {item.label}
                  </span>
                  <span className={valueClass}>{fmtPct(item.value, 3)}</span>
                </span>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
