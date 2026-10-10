import { useForm } from "react-hook-form";
import { Button } from "./UI/button.jsx";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./UI/dialog.jsx";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./UI/form.jsx";
import { Input } from "./UI/input.jsx";
import { Progress } from "./UI/progress.jsx";
import { RadioGroup, RadioGroupItem } from "./UI/radiogroup.jsx";
import { Separator } from "./UI/seperator.jsx";
import { Textarea } from "./UI/textarea.jsx";
import { NOTES_MAX } from "../lib/scenarioNotes.js";

const COMPLETENESS_FIELDS = ["name", "periodFrom", "periodTo"];
const CURRENCIES = ["SEK", "USD", "EUR"];
const NAME_SUGGESTIONS = ["Capital Planning", "Loan Comparison", "Savings Plan", "Retirement"].map(
  (label) => `${label} ${new Date().getFullYear() + 1}`,
);

export default function NewScenarioDialog({ open, onOpenChange, onCreate }) {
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
      <DialogContent size="sm">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="new-scenario">
            <DialogHeader>
              <DialogTitle>New scenario</DialogTitle>
              <DialogDescription>
                Name your scenario and choose its currency and period.
              </DialogDescription>
            </DialogHeader>

            <div className="new-scenario__completeness">
              <div className="new-scenario__completeness-label">
                <span>Completeness</span>
                <span>
                  {filledCount}/{COMPLETENESS_FIELDS.length} fields
                </span>
              </div>
              <Progress
                value={completeness}
                aria-label="Scenario completeness"
                className="new-scenario__progress"
              />
            </div>

            <FormField
              control={form.control}
              name="name"
              rules={{
                validate: (value) =>
                  String(value ?? "").trim().length > 0 ||
                  "Enter a scenario name.",
              }}
              render={({ field }) => (
                <FormItem className="new-scenario__field">
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      list="scenario-name-suggestions"
                      autoComplete="off"
                      placeholder="e.g. Capital Planning 2027"
                    />
                  </FormControl>
                  <datalist id="scenario-name-suggestions">
                    {NAME_SUGGESTIONS.map((name) => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                  <FormDescription>
                    Choose a name for this scenario.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="currency"
              render={({ field }) => (
                <FormItem className="new-scenario__field">
                  <FormLabel>Currency</FormLabel>
                  <FormControl>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                      className="new-scenario__radios"
                      aria-label="Scenario currency"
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
                  <FormDescription>Select the scenario currency.</FormDescription>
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
                    <FormLabel>Period start</FormLabel>
                    <FormControl>
                      <Input {...field} type="date" />
                    </FormControl>
                    <FormDescription>Optional start date.</FormDescription>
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
                      !value ||
                      !from ||
                      value >= from ||
                      "End date must be on or after the start date."
                    );
                  },
                }}
                render={({ field }) => (
                  <FormItem className="new-scenario__field">
                    <FormLabel>Period end</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="date"
                        min={values.periodFrom || undefined}
                      />
                    </FormControl>
                    <FormDescription>Optional end date.</FormDescription>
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
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      rows={3}
                      maxLength={NOTES_MAX}
                      placeholder="Optional notes about this scenario"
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
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">Create scenario</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
