"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { Controller, FormProvider, useFormContext } from "react-hook-form";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const Form = FormProvider;

const FormFieldContext = React.createContext(null);
const FormItemContext = React.createContext(null);

function FormField({ ...props }) {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
}

function useFormField() {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  if (!fieldContext) {
    throw new Error("useFormField must be used within <FormField>.");
  }

  if (!itemContext) {
    throw new Error("useFormField must be used within <FormItem>.");
  }

  const fieldState = getFieldState(fieldContext.name, formState);
  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
}

const FormItem = React.forwardRef(function FormItem(
  { className, ...props },
  ref,
) {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div
        ref={ref}
        className={cn("space-y-2 hint-field", className)}
        {...props}
      />
    </FormItemContext.Provider>
  );
});

const FormLabel = React.forwardRef(function FormLabel(
  { className, ...props },
  ref,
) {
  const { error, formItemId } = useFormField();

  return (
    <label
      ref={ref}
      htmlFor={formItemId}
      className={cn(error && "text-destructive", className)}
      {...props}
    />
  );
});

const FormControl = React.forwardRef(function FormControl(props, ref) {
  const { error, formItemId, formDescriptionId, formMessageId } =
    useFormField();

  return (
    <Slot
      ref={ref}
      id={formItemId}
      aria-describedby={
        error ? `${formDescriptionId} ${formMessageId}` : formDescriptionId
      }
      aria-invalid={Boolean(error)}
      {...props}
    />
  );
});

const FormDescription = React.forwardRef(function FormDescription(
  { className, ...props },
  ref,
) {
  const { formDescriptionId } = useFormField();

  return (
    <p
      ref={ref}
      id={formDescriptionId}
      className={cn("field-hint", className)}
      {...props}
    />
  );
});

const FormMessage = React.forwardRef(function FormMessage(
  { className, children, ...props },
  ref,
) {
  const { error, formMessageId } = useFormField();
  const body = error?.message ? String(error.message) : children;

  if (!body) {
    return null;
  }

  return (
    <p
      ref={ref}
      id={formMessageId}
      className={cn("text-[0.8rem] font-medium text-destructive", className)}
      {...props}
    >
      {body}
    </p>
  );
});

// ---- Input hints, used by every form ----

const HELP_TEXT = {
  en: {
    title: "Good to know",
    privacy: "Privacy",
    policy: "How we handle your data (optional)",
    policyText:
      "This demo has no server. Your email stays in this browser tab until you log out or close it. Notes are saved in this browser. Your password is never saved.",
  },
  sv: {
    title: "Bra att veta",
    privacy: "Integritet",
    policy: "Så hanterar vi dina uppgifter (valfritt)",
    policyText:
      "Demon har ingen server. Din e-post finns kvar i fliken tills du loggar ut eller stänger den. Anteckningar sparas i webbläsaren. Ditt lösenord sparas aldrig.",
  },
};

// Short hint below a field. Put the label, the field and the hint inside an
// element with className="hint-field": index.css then shows the hint only
// while the field has focus. Its space is always reserved, so nothing jumps.
// visible: optional extra condition, e.g. visible={password.length > 0}.
function FieldHint({ id, visible = true, className, children }) {
  return (
    <p
      id={id}
      className={cn("field-hint", !visible && "field-hint--off", className)}
    >
      {children}
    </p>
  );
}

// ---- Input prompts, used by every form ----

const PROMPT_TEXT = {
  en: {
    fillIn: (what) => `Fill in ${what}`,
    toContinue: "to continue.",
    optional: "(optional)",
  },
  sv: {
    fillIn: (what) => `Fyll i ${what}`,
    toContinue: "för att fortsätta.",
    optional: "(valfritt)",
  },
};

// The prompt inside an empty field. End it with a noun that names the input:
// fillIn("your email", "en") gives "Fill in your email".
function fillIn(what, language = "en") {
  return (PROMPT_TEXT[language] ?? PROMPT_TEXT.en).fillIn(what);
}

// Label inside the field. While the field is empty, its placeholder is the
// prompt. As soon as something is typed, the label floats up in its place.
// children: one input, textarea or select. Give the input a placeholder.
// htmlFor is only needed outside <FormItem>, which already knows the id.
function FloatingField({
  label,
  htmlFor,
  icon: Icon,
  optional = false,
  language = "en",
  children,
}) {
  const item = React.useContext(FormItemContext);
  const t = PROMPT_TEXT[language] ?? PROMPT_TEXT.en;

  return (
    <div className={cn("float-field", Icon && "auth-input-with-icon")}>
      {Icon && <Icon size={16} aria-hidden="true" />}
      {children}
      <label
        className="float-field__label"
        htmlFor={htmlFor ?? (item ? `${item.id}-form-item` : undefined)}
      >
        {label}
        {optional && ` ${t.optional}`}
      </label>
    </div>
  );
}

// Says what is still empty while the button is off. Its space is always
// reserved, so the button never moves.
// missing: a list such as ["your email", "your password"].
function MissingNote({ missing, language = "en" }) {
  const t = PROMPT_TEXT[language] ?? PROMPT_TEXT.en;
  const list = new Intl.ListFormat(language).format(missing);

  return (
    <p className="missing-note">
      {missing.length > 0 && `${t.fillIn(list)} ${t.toContinue}`}
    </p>
  );
}

// A link-like question that opens its answer, e.g. "Why do we ask ...?".
function HelpLink({ question, children }) {
  return (
    <details className="help-link">
      <summary>{question}</summary>
      <p>{children}</p>
    </details>
  );
}

// Longer help: to the right of the form on wide screens, below it on small.
function HelpPanel({ language = "en", privacy, children }) {
  const t = HELP_TEXT[language] ?? HELP_TEXT.en;

  return (
    <aside className="help-panel" aria-label={t.title}>
      <p className="help-panel__title">{t.title}</p>
      {children}
      {privacy && (
        <>
          <p className="help-panel__privacy">
            <strong>{t.privacy}:</strong> {privacy}
          </p>
          <HelpLink question={t.policy}>{t.policyText}</HelpLink>
        </>
      )}
    </aside>
  );
}

export {
  fillIn,
  FloatingField,
  MissingNote,
  FieldHint,
  HelpLink,
  HelpPanel,
  useFormField,
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
};
