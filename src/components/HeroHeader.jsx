import { fmtPct, fmtCurrency } from "../lib/finance.js";
import technologyBackground from "../assets/technology-green-lines-background.jpg";

export default function HeroHeader({ scenario, npvValue, ear, compounding }) {
  const isContinuous = compounding === "continuous" || compounding === Infinity;

  return (
    <header
      className="relative w-full overflow-hidden border-b border-border"
      style={{
        backgroundImage: `linear-gradient(rgb(0 0 0 / 45%), rgb(0 0 0 / 55%)), url(${technologyBackground})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="pointer-events-none absolute inset-0 stripe-mesh opacity-80" />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary/20 blur-3xl sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-secondary/15 blur-3xl sm:h-72 sm:w-72" />

      <div className="relative w-full px-3 py-5 sm:px-6 sm:py-10">
        <div className="mb-3 flex min-w-0 items-center gap-2 text-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:text-[11px] sm:tracking-[0.2em]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-primary shadow-glow-purple" />
          <span className="truncate" style={{ color: "#ff6610" }}>
            TVCE // {isContinuous ? "CONTINUOUS" : "DISCRETE"} MODE
          </span>
        </div>

        <h1
          className="max-w-full break-words text-[clamp(2rem,11vw,4.5rem)] font-bold leading-[0.95] tracking-tight"
          style={{
            fontFamily: "'Hanken Grotesk', sans-serif",
            color: "#ffffff",
          }}
        >
          <span
            style={{
              backgroundImage: "linear-gradient(90deg, #00ff66, #ffffff)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            <span
              style={{
                fontFamily: "'Limelight', cursive",
                WebkitTextStroke: "0.5px rgb(0 255 102 / 40%)",
                paintOrder: "stroke fill",
                textShadow: `
                  0.05em 0 rgb(0 255 102 / 18%),
                  -0.035em 0.015em 0 rgb(0 255 102 / 25%),
                  0.015em -0.04em 0 rgb(0 255 102 / 20%)
                `,
              }}
            >
              T
            </span>
            IME
          </span>{" "}
          VALUE
          <br />
          CAPITAL{" "}
          <span
            style={{
              backgroundImage: "linear-gradient(90deg, #00ff66, #ffffff)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            <span
              style={{
                fontFamily: "'Limelight', cursive",
                WebkitTextStroke: "0.5px rgb(0 255 102 / 40%)",
                paintOrder: "stroke fill",
                textShadow: `
                  0.05em 0 rgb(0 255 102 / 18%),
                  -0.035em 0.015em 0 rgb(0 255 102 / 25%),
                  0.015em -0.04em 0 rgb(0 255 102 / 20%)
                `,
              }}
            >
              E
            </span>
            NGINE
          </span>
        </h1>

        <div className="mt-3 max-w-xl rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-sm">
          <p
            className="text-sm leading-relaxed"
            style={{
              fontFamily: "'Literaturnaya', serif",
              color: "#ffffff",
            }}
          >
            {scenario.subtitle} — {scenario.description}
          </p>
        </div>

        <div className="mt-5 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
          <div className="min-w-0 rounded-xl border border-border glass px-4 py-3 shadow-soft sm:px-5 sm:py-4">
            <div
              className="hero-metric-label mb-1 text-[10px] uppercase tracking-wider"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Net Present Value
            </div>
            <div
              className="break-words font-mono-data text-[clamp(1.5rem,8vw,2.5rem)] font-semibold"
              style={{ color: "#ff6610" }}
            >
              {fmtCurrency(npvValue, 0)}
            </div>
          </div>

          <div className="min-w-0 rounded-xl border border-border glass px-4 py-3 shadow-soft sm:px-5 sm:py-4">
            <div
              className="hero-metric-label mb-1 text-[10px] uppercase tracking-wider"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Effective Annual Rate
            </div>
            <div className="break-words font-mono-data text-[clamp(1.25rem,6vw,1.75rem)] font-semibold text-white">
              {fmtPct(ear, 4)}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
