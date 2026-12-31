import { useEffect, useId, useMemo } from "react";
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
  fillIn,
  FloatingField,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
  HelpLink,
  HelpPanel,
} from "./ui/form.jsx";
import { Combobox } from "./ui/combobox.jsx";
import { Input } from "./ui/input.jsx";
import { Progress } from "./ui/progress.jsx";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group.jsx";

import { Separator } from "./ui/separator.jsx";
import { Textarea } from "./ui/textarea.jsx";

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
    aName: "a name",
    nameHelp: "Pick from the list, or type your own.",
    nameList: "Name suggestions",
    nameRequired: "Enter a scenario name.",
    suggestions: [
      "Capital Planning",
      "Loan Comparison",
      "Savings Plan",
      "Retirement",
    ],
    currency: "Currency",
    currencyHelp: "Used for all amounts.",
    periodStart: "Period start",
    periodStartHelp: "The first day it covers.",
    periodEnd: "Period end",
    periodEndHelp: "The last day it covers.",
    periodError: "End date must be on or after the start date.",
    notes: "Notes",
    yourNotes: "your notes (optional)",
    cancel: "Cancel",
    create: "Create scenario",
    why: "Why do we ask for this information?",
    whyText:
      "The currency changes how amounts are shown in all of FlowForge. Your notes appear in the sidebar. The name and period are not saved yet in this demo.",
    privacy: "notes are saved in this browser. Leave out account numbers.",
  },
  sv: {
    title: "Nytt scenario",
    description: "Namnge ditt scenario och välj valuta och period.",
    close: "Stäng",
    completeness: "Fullständighet",
    fields: "fält",
    completenessLabel: "Scenariots fullständighet",
    name: "Namn",
    aName: "ett namn",
    nameHelp: "Välj i listan eller skriv ett eget.",
    nameList: "Namnförslag",
    nameRequired: "Ange ett scenarionamn.",
    suggestions: ["Kapitalplanering", "Lånejämförelse", "Sparplan", "Pension"],
    currency: "Valuta",
    currencyHelp: "Används för alla belopp.",
    periodStart: "Periodens start",
    periodStartHelp: "Första dagen den gäller.",
    periodEnd: "Periodens slut",
    periodEndHelp: "Sista dagen den gäller.",
    periodError: "Slutdatumet får inte vara före startdatumet.",
    notes: "Anteckningar",
    yourNotes: "dina anteckningar (valfritt)",
    cancel: "Avbryt",
    create: "Skapa scenario",
    why: "Varför frågar vi efter det här?",
    whyText:
      "Valutan styr hur belopp visas i hela FlowForge. Dina anteckningar visas i sidomenyn. Namn och period sparas inte ännu i demon.",
    privacy: "anteckningar sparas i webbläsaren. Skriv inte kontonummer.",
  },
};

export default function NewScenarioDialog({
  open,
  onOpenChange,
  onCreate,
  language = "en",
  currency = "SEK",
}) {
  const t = TEXT[language] ?? TEXT.en;
  const currencyLabelId = useId();

  const nameSuggestions = useMemo(() => {
    const year = new Date().getFullYear() + 1;
    return t.suggestions.map((label) => `${label} ${year}`);
  }, [t]);

  const form = useForm({
    defaultValues: {
      name: "",
      currency,
      periodFrom: "",
      periodTo: "",
      notes: "",
    },
  });

  // Start with the currency that is already used in the rest of the app.
  useEffect(() => {
    if (open) form.setValue("currency", currency);
  }, [open, currency, form]);

  const values = form.watch();
  const hasName = String(values.name ?? "").trim() !== "";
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
      <DialogContent
        size="help"
        closeLabel={t.close}
        onEscapeKeyDown={(event) => {
          // Esc closes an open suggestion list first, then the dialog.
          if (document.activeElement?.getAttribute("aria-expanded") === "true")
            event.preventDefault();
        }}
      >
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

            <div className="form-with-help">
              <div className="form-with-help__fields">
                <FormField
                  control={form.control}
                  name="name"
                  rules={{
                    validate: (value) =>
                      String(value ?? "").trim().length > 0 || t.nameRequired,
                  }}
                  render={({ field }) => (
                    <FormItem className="new-scenario__field">
                      <FloatingField label={t.name} language={language}>
                        <FormControl>
                          <Combobox
                            {...field}
                            options={nameSuggestions}
                            listLabel={t.nameList}
                            aria-required="true"
                            placeholder={fillIn(t.aName, language)}
                          />
                        </FormControl>
                      </FloatingField>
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
                      <span
                        id={currencyLabelId}
                        className="new-scenario__legend"
                      >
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
                        <FloatingField
                          label={t.periodStart}
                          language={language}
                          optional
                        >
                          <FormControl>
                            <Input {...field} type="date" />
                          </FormControl>
                        </FloatingField>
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
                        return (
                          !value || !from || value >= from || t.periodError
                        );
                      },
                    }}
                    render={({ field }) => (
                      <FormItem className="new-scenario__field">
                        <FloatingField
                          label={t.periodEnd}
                          language={language}
                          optional
                        >
                          <FormControl>
                            <Input
                              {...field}
                              type="date"
                              min={values.periodFrom || undefined}
                            />
                          </FormControl>
                        </FloatingField>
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
                      <FloatingField
                        label={t.notes}
                        language={language}
                        optional
                      >
                        <FormControl>
                          <Textarea
                            {...field}
                            rows={3}
                            maxLength={NOTES_MAX}
                            placeholder={fillIn(t.yourNotes, language)}
                          />
                        </FormControl>
                      </FloatingField>
                      <FormDescription>
                        {String(field.value ?? "").length} / {NOTES_MAX}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <HelpPanel language={language} privacy={t.privacy}>
                <HelpLink question={t.why}>{t.whyText}</HelpLink>
              </HelpPanel>
            </div>

            <Separator className="separator" />

            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  {t.cancel}
                </Button>
              </DialogClose>
              <Button type="submit" disabled={!hasName}>
                {t.create}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
