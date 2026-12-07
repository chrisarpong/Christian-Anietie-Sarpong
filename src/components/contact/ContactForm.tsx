"use client";

import { useRef, useState } from "react";
import type { FormEvent, RefObject } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { profile } from "@/data/profile";
import { siteConfig } from "@/data/site";
import { contactSchema, type ContactFormValues } from "@/lib/contactSchema";

type FieldName = "name" | "email" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type FormRef = RefObject<HTMLInputElement | HTMLTextAreaElement | null>;

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const inputBaseClasses =
  "w-full min-h-12 rounded-[var(--radius-md)] border bg-background px-3.5 py-2.5 text-base text-foreground transition-colors placeholder:text-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text";

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {}
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [preparedDraft, setPreparedDraft] = useState<{
    subject: string;
    body: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (field: FieldName, value: string) => {
    const result = contactSchema.shape[field].safeParse(value);
    return result.success ? undefined : result.error.issues[0]?.message;
  };

  const handleChange = (field: FieldName, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setPreparedDraft(null);

    if (touched[field] || errors[field]) {
      setErrors((current) => ({
        ...current,
        [field]: validateField(field, value),
      }));
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({
      ...current,
      [field]: validateField(field, values[field]),
    }));
  };

  const focusFirstError = (fieldErrors: FieldErrors) => {
    const refs: Array<[FieldName, FormRef]> = [
      ["name", nameRef],
      ["email", emailRef],
      ["subject", subjectRef],
      ["message", messageRef],
    ];
    for (const [field, ref] of refs) {
      if (fieldErrors[field]) {
        ref.current?.focus();
        return;
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = contactSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const nextErrors: FieldErrors = {
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        subject: fieldErrors.subject?.[0],
        message: fieldErrors.message?.[0],
      };
      setTouched({ name: true, email: true, subject: true, message: true });
      setErrors(nextErrors);
      setPreparedDraft(null);
      focusFirstError(nextErrors);
      return;
    }

    const { contactPage } = siteConfig;
    const labels = contactPage.emailMessageLabels;
    setPreparedDraft({
      subject: parsed.data.subject,
      body: [
        contactPage.emailMessageIntro,
        "",
        `${labels.name}: ${parsed.data.name}`,
        `${labels.email}: ${parsed.data.email}`,
        "",
        `${labels.message}:`,
        parsed.data.message,
      ].join("\n"),
    });
  };

  const emailUrl = preparedDraft
    ? `mailto:${profile.email}?subject=${encodeURIComponent(preparedDraft.subject)}&body=${encodeURIComponent(preparedDraft.body)}`
    : undefined;
  const { fields } = siteConfig.contactPage;

  return (
    <Card>
      <CardHeader>
        <CardTitle as="h2">{siteConfig.contactPage.formTitle}</CardTitle>
        <p className="text-sm text-muted">
          {siteConfig.contactPage.formDescription}
        </p>
      </CardHeader>

      <CardContent>
        <form noValidate onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-name"
              className="text-sm font-medium text-foreground"
            >
              {fields.nameLabel} <span className="text-accent-text">*</span>
            </label>
            <span id="contact-name-hint" className="text-xs text-muted">
              {fields.nameHint}
            </span>
            <input
              ref={nameRef}
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              enterKeyHint="next"
              value={values.name}
              onChange={(event) => handleChange("name", event.target.value)}
              onBlur={() => handleBlur("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name
                  ? "contact-name-hint contact-name-error"
                  : "contact-name-hint"
              }
              className={`${inputBaseClasses} ${errors.name ? "border-red-400" : "border-border-strong hover:border-foreground/50"}`}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                className="text-sm font-medium text-red-400"
              >
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="text-sm font-medium text-foreground"
            >
              {fields.emailLabel} <span className="text-accent-text">*</span>
            </label>
            <span id="contact-email-hint" className="text-xs text-muted">
              {fields.emailHint}
            </span>
            <input
              ref={emailRef}
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={values.email}
              onChange={(event) => handleChange("email", event.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email
                  ? "contact-email-hint contact-email-error"
                  : "contact-email-hint"
              }
              className={`${inputBaseClasses} ${errors.email ? "border-red-400" : "border-border-strong hover:border-foreground/50"}`}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                className="text-sm font-medium text-red-400"
              >
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-subject"
              className="text-sm font-medium text-foreground"
            >
              {fields.subjectLabel} <span className="text-accent-text">*</span>
            </label>
            <span id="contact-subject-hint" className="text-xs text-muted">
              {fields.subjectHint}
            </span>
            <input
              ref={subjectRef}
              id="contact-subject"
              name="subject"
              type="text"
              required
              enterKeyHint="next"
              value={values.subject}
              onChange={(event) => handleChange("subject", event.target.value)}
              onBlur={() => handleBlur("subject")}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={
                errors.subject
                  ? "contact-subject-hint contact-subject-error"
                  : "contact-subject-hint"
              }
              className={`${inputBaseClasses} ${errors.subject ? "border-red-400" : "border-border-strong hover:border-foreground/50"}`}
            />
            {errors.subject ? (
              <p
                id="contact-subject-error"
                className="text-sm font-medium text-red-400"
              >
                {errors.subject}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-message"
              className="text-sm font-medium text-foreground"
            >
              {fields.messageLabel} <span className="text-accent-text">*</span>
            </label>
            <span id="contact-message-hint" className="text-xs text-muted">
              {fields.messageHint}
            </span>
            <textarea
              ref={messageRef}
              id="contact-message"
              name="message"
              rows={5}
              required
              value={values.message}
              onChange={(event) => handleChange("message", event.target.value)}
              onBlur={() => handleBlur("message")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message
                  ? "contact-message-hint contact-message-error"
                  : "contact-message-hint"
              }
              className={`${inputBaseClasses} min-h-32 resize-y ${errors.message ? "border-red-400" : "border-border-strong hover:border-foreground/50"}`}
            />
            {errors.message ? (
              <p
                id="contact-message-error"
                className="text-sm font-medium text-red-400"
              >
                {errors.message}
              </p>
            ) : null}
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            {siteConfig.contactPage.submitLabel}
          </Button>

          {preparedDraft ? (
            <section
              aria-labelledby="email-preview-heading"
              aria-live="polite"
              className="space-y-4 rounded-[var(--radius-md)] border border-accent/40 bg-accent-subtle p-4 sm:p-5"
            >
              <div>
                <h3
                  id="email-preview-heading"
                  className="font-display text-lg font-semibold text-foreground"
                >
                  {siteConfig.contactPage.emailPreviewTitle}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {siteConfig.contactPage.successMessage}
                </p>
              </div>
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-[var(--radius-sm)] border border-border bg-background p-3 font-sans text-sm leading-6 text-foreground">
                {preparedDraft.body}
              </pre>
              {emailUrl ? (
                <Button
                  href={emailUrl}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {siteConfig.contactPage.emailOpenLabel}
                </Button>
              ) : null}
              <p className="text-xs leading-5 text-muted">
                {siteConfig.contactPage.emailSendHint}
              </p>
            </section>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
