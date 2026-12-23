"use client";

import { useActionState, useId } from "react";
import {
  submitContactForm,
  type ContactFormState,
} from "@/app/[locale]/contact/actions";
import { SubmitButton } from "@/components/submit-button";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

const initialContactState: ContactFormState = {
  status: "idle",
  message: "",
};

const fieldClass =
  "w-full rounded-lg border border-deep-sea/15 bg-white px-4 py-3 text-ink placeholder:text-ink/55 focus:border-sea-blue focus:ring-2 focus:ring-sea-blue/30 focus:outline-none";
const labelClass =
  "block text-sm font-semibold text-deep-sea";
const errorClass = "mt-1 text-sm text-red-600";

export function ContactForm({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const t = dict.contact.form;
  const [state, formAction] = useActionState(
    submitContactForm.bind(null, locale),
    initialContactState
  );
  const nameId = useId();
  const emailId = useId();
  const subjectId = useId();
  const messageId = useId();
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} noValidate className="space-y-5">
      {state.status === "error" && state.message && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
        >
          {state.message}
        </p>
      )}

      {/* Honeypot — visually hidden, ignored by humans, off the tab order. */}
      <div aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
        <label htmlFor="company">{t.companyLabel}</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor={nameId} className={labelClass}>
          {t.nameLabel}
        </label>
        <input
          id={nameId}
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${nameId}-error` : undefined}
          className={`${fieldClass} mt-2`}
          placeholder={t.namePlaceholder}
        />
        {errors.name && (
          <p id={`${nameId}-error`} className={errorClass}>
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={emailId} className={labelClass}>
          {t.emailLabel}
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${emailId}-error` : undefined}
          className={`${fieldClass} mt-2`}
          placeholder={t.emailPlaceholder}
        />
        {errors.email && (
          <p id={`${emailId}-error`} className={errorClass}>
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor={subjectId} className={labelClass}>
          {t.subjectLabel}{" "}
          <span className="font-normal text-ink/65">{t.subjectOptional}</span>
        </label>
        <input
          id={subjectId}
          name="subject"
          type="text"
          className={`${fieldClass} mt-2`}
          placeholder={t.subjectPlaceholder}
        />
      </div>

      <div>
        <label htmlFor={messageId} className={labelClass}>
          {t.messageLabel}
        </label>
        <textarea
          id={messageId}
          name="message"
          rows={5}
          required
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${messageId}-error` : undefined}
          className={`${fieldClass} mt-2 resize-y`}
          placeholder={t.messagePlaceholder}
        />
        {errors.message && (
          <p id={`${messageId}-error`} className={errorClass}>
            {errors.message}
          </p>
        )}
      </div>

      <SubmitButton
        pendingText={t.submitting}
        className="btn btn-primary w-full sm:w-auto"
      >
        {t.submit}
      </SubmitButton>
    </form>
  );
}
