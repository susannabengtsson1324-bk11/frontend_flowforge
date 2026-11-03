import { useId, useRef, useState } from "react";
import { Download, FileJson } from "lucide-react";
import { fmtPct } from "../lib/finance.js";
import { Switch } from "./ui/switch.jsx";

const LABELS = {
  en: {
    nav: "Scenario utilities",
    scenario: "Scenario",
    scenarios: "Available scenarios",
    json: "Export JSON payload",
    excel: "Export CSV",
    rates: "Rates",
    showAll: "Show all",
    more: (n) => `+${n}`,
  },
  sv: {
    nav: "Scenariofunktioner",
    scenario: "Scenario",
    scenarios: "Tillgängliga scenarier",
    json: "Exportera JSON",
    excel: "Exportera CSV",
    rates: "Räntor",
    showAll: "Visa alla",
    more: (n) => `+${n}`,
  },
};

const NAV_KEYS = ["ArrowLeft", "ArrowRight", "Home", "End"];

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
  visibleCount = 3,
}) {
  const text = LABELS[language] ?? LABELS.en;
  const groupRef = useRef(null);
  const groupId = useId();
  const switchId = useId();
  const [showAll, setShowAll] = useState(false);

  const hasMore = scenarios.length > visibleCount;
  let visible =
    showAll || !hasMore ? scenarios : scenarios.slice(0, visibleCount);

  // Keep the active scenario visible even when it falls outside the first slots.
  if (!visible.some((scenario) => scenario.key === activeKey)) {
    const active = scenarios.find((scenario) => scenario.key === activeKey);
    if (active) visible = [...visible.slice(0, visibleCount - 1), active];
  }

  const hiddenCount = scenarios.length - visible.length;

  // Roving tabindex: Tab enters the group once (on the active scenario),
  // arrow keys, Home and End move between scenarios.
  const hasActiveVisible = visible.some(
    (scenario) => scenario.key === activeKey,
  );

  function handleKeyDown(event) {
    if (!NAV_KEYS.includes(event.key)) return;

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
    onSelect?.(visible[next].key);
  }

  return (
    <nav aria-label={text.nav} className="utility-rail-bar">
      {/* Source order = reading and Tab order: brand, scenario, actions,
          ticker. The CSS grid places them; the DOM order stays logical. */}
      <div className="utility-rail-bar__row">
        <div className="utility-rail-bar__brand">{branding}</div>

        <div className="utility-rail-bar__scenario-box">
          <span className="utility-rail-bar__scenario-label">
            {text.scenario}
          </span>

          <div
            id={groupId}
            ref={groupRef}
            role="group"
            aria-label={text.scenarios}
            onKeyDown={handleKeyDown}
            className="utility-rail__scenarios utility-rail-bar__scenarios"
          >
            {visible.map((scenario, index) => {
              const isActive = activeKey === scenario.key;
              const isTabStop = hasActiveVisible ? isActive : index === 0;

              return (
                <button
                  key={scenario.key}
                  type="button"
                  aria-pressed={isActive}
                  tabIndex={isTabStop ? 0 : -1}
                  title={scenario.name}
                  onClick={() => onSelect?.(scenario.key)}
                  className={`utility-rail__scenario utility-rail-bar__scenario${
                    isActive ? " utility-rail__scenario--active" : ""
                  }`}
                >
                  {scenario.name}
                </button>
              );
            })}
          </div>

          {hasMore && (
            <div className="utility-rail-bar__more">
              <Switch
                id={switchId}
                checked={showAll}
                onCheckedChange={setShowAll}
                aria-controls={groupId}
              />
              <label
                htmlFor={switchId}
                className="utility-rail-bar__more-label"
              >
                {text.showAll}
                {!showAll && (
                  <span className="utility-rail-bar__more-count">
                    {" "}
                    {text.more(hiddenCount)}
                  </span>
                )}
              </label>
            </div>
          )}
        </div>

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

        {ticker.length > 0 && (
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
