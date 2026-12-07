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
  const [whatsappHref, setWhatsappHref] = useState(
    profile.whatsappContacts[0]?.href ?? ""
  );
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);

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
    setPreparedMessage(null);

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
      setPreparedMessage(null);
      focusFirstError(nextErrors);
      return;
    }

    const { contactPage } = siteConfig;
    const labels = contactPage.whatsappMessageLabels;
    setPreparedMessage(
      [
        contactPage.whatsappMessageIntro,
        "",
        `${labels.name}: ${parsed.data.name}`,
        `${labels.email}: ${parsed.data.email}`,
        `${labels.subject}: ${parsed.data.subject}`,
        "",
        `${labels.message}:`,
        parsed.data.message,
      ].join("\n")
    );
  };

  const selectedContact = profile.whatsappContacts.find(
    (contact) => contact.href === whatsappHref
  );
  const whatsappUrl =
    preparedMessage && selectedContact
      ? `${selectedContact.href}?text=${encodeURIComponent(preparedMessage)}`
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

          <fieldset className="space-y-2">
            <legend className="text-sm font-medium text-foreground">
              {siteConfig.contactPage.whatsappRecipientLabel}
            </legend>
            <p className="text-xs text-muted">
              {siteConfig.contactPage.whatsappRecipientHint}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {profile.whatsappContacts.map((contact) => (
                <label
                  key={contact.href}
                  className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-md)] border px-3 py-2 text-sm transition-colors ${
                    whatsappHref === contact.href
                      ? "border-accent bg-accent-subtle text-foreground"
                      : "border-border-strong bg-background text-muted hover:border-foreground/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="whatsapp-recipient"
                    value={contact.href}
                    checked={whatsappHref === contact.href}
                    onChange={() => {
                      setWhatsappHref(contact.href);
                      setPreparedMessage(null);
                    }}
                    className="size-4 accent-accent"
                  />
                  <span>{contact.display}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            {siteConfig.contactPage.submitLabel}
          </Button>

          {preparedMessage ? (
            <section
              aria-labelledby="whatsapp-preview-heading"
              aria-live="polite"
              className="space-y-4 rounded-[var(--radius-md)] border border-accent/40 bg-accent-subtle p-4 sm:p-5"
            >
              <div>
                <h3
                  id="whatsapp-preview-heading"
                  className="font-display text-lg font-semibold text-foreground"
                >
                  {siteConfig.contactPage.whatsappPreviewTitle}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {siteConfig.contactPage.successMessage}
                </p>
              </div>
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-[var(--radius-sm)] border border-border bg-background p-3 font-sans text-sm leading-6 text-foreground">
                {preparedMessage}
              </pre>
              {whatsappUrl ? (
                <Button
                  href={whatsappUrl}
                  external
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {siteConfig.contactPage.whatsappOpenLabel}
                </Button>
              ) : null}
              <p className="text-xs leading-5 text-muted">
                {siteConfig.contactPage.whatsappSendHint}
              </p>
            </section>
          ) : null}
        </form>
      </CardContent>
    </Card>
  );
}
