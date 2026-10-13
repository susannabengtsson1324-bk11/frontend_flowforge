import { useId, useMemo } from "react";
import { useForm } from "react-hook-form";
import { Button } from "./ui/button.jsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog.jsx";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form.jsx";
import { Input } from "./ui/input.jsx";
import { Progress } from "./ui/progress.jsx";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group.jsx";
// NOTE: the file was spelled "seperator.jsx". Rename it to separator.jsx.
import { Separator } from "./ui/separator.jsx";
import { Textarea } from "./ui/textarea.jsx";
// NOTE: rename scenarioNotes.js -> scenario-notes.js
import { NOTES_MAX } from "../lib/scenario-notes.js";

const COMPLETENESS_FIELDS = ["name", "periodFrom", "periodTo"];
const CURRENCIES = ["SEK", "USD", "EUR"];

const TEXT = {
  en: {
    title: "New scenario",
    description: "Name your scenario and choose its currency and period.",
    close: "Close",
    completeness: "Completeness",
    fields: "fields",
    completenessLabel: "Scenario completeness",
    name: "Name",
    eg: "e.g.",
    nameHelp: "Choose a name for this scenario.",
    nameRequired: "Enter a scenario name.",
    suggestions: [
      "Capital Planning",
      "Loan Comparison",
      "Savings Plan",
      "Retirement",
    ],
    currency: "Currency",
    currencyHelp: "Select the scenario currency.",
    periodStart: "Period start",
    periodStartHelp: "Optional start date.",
    periodEnd: "Period end",
    periodEndHelp: "Optional end date.",
    periodError: "End date must be on or after the start date.",
    notes: "Notes",
    notesPlaceholder: "Optional notes about this scenario",
    cancel: "Cancel",
    create: "Create scenario",
  },
  sv: {
    title: "Nytt scenario",
    description: "Namnge ditt scenario och välj valuta och period.",
    close: "Stäng",
    completeness: "Fullständighet",
    fields: "fält",
    completenessLabel: "Scenariots fullständighet",
    name: "Namn",
    eg: "t.ex.",
    nameHelp: "Välj ett namn för scenariot.",
    nameRequired: "Ange ett scenarionamn.",
    suggestions: ["Kapitalplanering", "Lånejämförelse", "Sparplan", "Pension"],
    currency: "Valuta",
    currencyHelp: "Välj scenariots valuta.",
    periodStart: "Periodens start",
    periodStartHelp: "Valfritt startdatum.",
    periodEnd: "Periodens slut",
    periodEndHelp: "Valfritt slutdatum.",
    periodError: "Slutdatumet får inte vara före startdatumet.",
    notes: "Anteckningar",
    notesPlaceholder: "Valfria anteckningar om scenariot",
    cancel: "Avbryt",
    create: "Skapa scenario",
  },
};

export default function NewScenarioDialog({
  open,
  onOpenChange,
  onCreate,
  language = "en",
}) {
  const t = TEXT[language] ?? TEXT.en;
  const currencyLabelId = useId();

  // Built per language (was computed once at module load, English only).
  const nameSuggestions = useMemo(() => {
    const year = new Date().getFullYear() + 1;
    return t.suggestions.map((label) => `${label} ${year}`);
  }, [t]);

  const form = useForm({
    defaultValues: {
      name: "",
      currency: "SEK",
      periodFrom: "",
      periodTo: "",
      notes: "",
    },
  });

  const values = form.watch();
  const filledCount = COMPLETENESS_FIELDS.filter(
    (key) => String(values[key] ?? "").trim() !== "",
  ).length;
  const completeness = Math.round(
    (filledCount / COMPLETENESS_FIELDS.length) * 100,
  );

  const handleSubmit = (submitted) => {
    onCreate({
      ...submitted,
      name: String(submitted.name ?? "").trim(),
      notes: String(submitted.notes ?? "").trim(),
    });
    onOpenChange(false);
    form.reset();
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) form.reset();
      }}
    >
      <DialogContent size="sm" closeLabel={t.close}>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="new-scenario"
          >
            <DialogHeader>
              <DialogTitle>{t.title}</DialogTitle>
              <DialogDescription>{t.description}</DialogDescription>
            </DialogHeader>

            <div className="new-scenario__completeness">
              <div className="new-scenario__completeness-label">
                <span>{t.completeness}</span>
                <span>
                  {filledCount}/{COMPLETENESS_FIELDS.length} {t.fields}
                </span>
              </div>
              <Progress
                value={completeness}
                aria-label={t.completenessLabel}
                className="new-scenario__progress"
              />
            </div>

            <FormField
              control={form.control}
              name="name"
              rules={{
                validate: (value) =>
                  String(value ?? "").trim().length > 0 || t.nameRequired,
              }}
              render={({ field }) => (
                <FormItem className="new-scenario__field">
                  <FormLabel>{t.name}</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      list="scenario-name-suggestions"
                      autoComplete="off"
                      aria-required="true"
                      placeholder={`${t.eg} ${nameSuggestions[0]}`}
                    />
                  </FormControl>
                  <datalist id="scenario-name-suggestions">
                    {nameSuggestions.map((name) => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                  <FormDescription>{t.nameHelp}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="currency"
              render={({ field }) => (
                <FormItem className="new-scenario__field">
                  {/* FormLabel renders <label for=...>, and a radio group is
                      not a labelable element, so the validator rejects it.
                      A span + aria-labelledby gives the same result. */}
                  <span id={currencyLabelId} className="new-scenario__legend">
                    {t.currency}
                  </span>
                  <FormControl>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                      className="new-scenario__radios"
                      aria-labelledby={currencyLabelId}
                    >
                      {CURRENCIES.map((code) => (
                        <label
                          key={code}
                          htmlFor={`currency-${code}`}
                          className="new-scenario__radio"
                        >
                          <RadioGroupItem
                            id={`currency-${code}`}
                            value={code}
                            className="new-scenario__radio-item"
                          />
                          {code}
                        </label>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormDescription>{t.currencyHelp}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="new-scenario__row">
              <FormField
                control={form.control}
                name="periodFrom"
                render={({ field }) => (
                  <FormItem className="new-scenario__field">
                    <FormLabel>{t.periodStart}</FormLabel>
                    <FormControl>
                      <Input {...field} type="date" />
                    </FormControl>
                    <FormDescription>{t.periodStartHelp}</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="periodTo"
                rules={{
                  validate: (value) => {
                    const from = form.getValues("periodFrom");
                    return !value || !from || value >= from || t.periodError;
                  },
                }}
                render={({ field }) => (
                  <FormItem className="new-scenario__field">
                    <FormLabel>{t.periodEnd}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="date"
                        min={values.periodFrom || undefined}
                      />
                    </FormControl>
                    <FormDescription>{t.periodEndHelp}</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem className="new-scenario__field">
                  <FormLabel>{t.notes}</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={3}
                      maxLength={NOTES_MAX}
                      placeholder={t.notesPlaceholder}
                    />
                  </FormControl>
                  <FormDescription>
                    {String(field.value ?? "").length} / {NOTES_MAX}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Separator className="separator" />

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  {t.cancel}
                </Button>
              </DialogClose>
              <Button type="submit">{t.create}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
