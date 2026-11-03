const WORDS = {
  en: { positive: "positive", negative: "negative" },
  sv: { positive: "positivt", negative: "negativt" },
};

export default function FlowValue({ positive, language = "en", children }) {
  const words = WORDS[language] ?? WORDS.en;

  return (
    <>
      <span aria-hidden="true" className="flow-sign">
        {positive ? "▲" : "▼"}
      </span>
      <span className="sr-only">
        {positive ? words.positive : words.negative}{" "}
      </span>
      {children}
    </>
  );
}
