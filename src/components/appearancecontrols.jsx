export default function AppearanceControls({
  theme,
  setTheme,
  accent,
  setAccent,
  titleSize,
  setTitleSize
}) {
  return (
    <section className="module">
      <h2 className="subtitle subtitle-large">Appearance controls</h2>
      <h3 className="subtitle subtitle-semibold">Semibold subtitle against slim text</h3>
      <h4 className="semititle semititle-cursive">Cursive semititle against block text</h4>

      <label className="half-tab">
        Theme
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="dark">Dark (black backdrop, green text)</option>
          <option value="light">Light (contrast testing)</option>
        </select>
      </label>

      <label className="half-tab">
        Accent intensity
        <input
          type="range"
          min="0"
          max="100"
          value={accent}
          onChange={(e) => setAccent(Number(e.target.value))}
        />
      </label>

      <label className="half-tab">
        Title size
        <input
          type="range"
          min="24"
          max="40"
          value={titleSize}
          onChange={(e) => setTitleSize(Number(e.target.value))}
        />
      </label>
    </section>
  )
}
