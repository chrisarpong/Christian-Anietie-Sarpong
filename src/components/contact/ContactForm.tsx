"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { siteConfig } from "@/data/site";
import { contactSchema, type ContactFormValues } from "@/lib/contactSchema";

type FieldName = "name" | "email" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; text: string }
  | { state: "error"; text: string };

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
    {}
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (
    field: FieldName,
    value: string
  ): string | undefined => {
    const fieldSchema = contactSchema.shape[field];
    const result = fieldSchema.safeParse(value);
    return result.success ? undefined : result.error.issues[0]?.message;
  };

  const handleChange = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status.state === "success" || status.state === "error") {
      setStatus({ state: "idle" });
    }
    if (touched[field] || errors[field]) {
      const nextErr = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErr = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: nextErr }));
  };

  const focusFirstError = (fieldErrors: FieldErrors) => {
    const order: [
      FieldName,
      React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>,
    ][] = [
      ["name", nameRef],
      ["email", emailRef],
      ["subject", subjectRef],
      ["message", messageRef],
    ];
    for (const [key, ref] of order) {
      if (fieldErrors[key]) {
        ref.current?.focus();
        break;
      }
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      const nextErrors: FieldErrors = {
        name: flattened.name?.[0],
        email: flattened.email?.[0],
        subject: flattened.subject?.[0],
        message: flattened.message?.[0],
      };
      setTouched({ name: true, email: true, subject: true, message: true });
      setErrors(nextErrors);
      focusFirstError(nextErrors);
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[] | undefined>;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          const serverErrors: FieldErrors = {
            name: data.fieldErrors.name?.[0],
            email: data.fieldErrors.email?.[0],
            subject: data.fieldErrors.subject?.[0],
            message: data.fieldErrors.message?.[0],
          };
          setErrors(serverErrors);
          focusFirstError(serverErrors);
        }
        setStatus({
          state: "error",
          text: data.error || siteConfig.contactPage.errorFallbackMessage,
        });
        return;
      }

      setValues(initialValues);
      setTouched({});
      setErrors({});
      setStatus({
        state: "success",
        text: siteConfig.contactPage.successMessage,
      });
    } catch {
      setStatus({
        state: "error",
        text: siteConfig.contactPage.errorFallbackMessage,
      });
    }
  };

  const { fields } = siteConfig.contactPage;

  const inputBaseClasses =
    "w-full min-h-12 rounded-[var(--radius-md)] border bg-background px-3.5 py-2.5 text-base text-foreground transition-colors placeholder:text-muted/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text";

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
          {/* Spam honeypot hidden from visual users and assistive technology */}
          <div className="visually-hidden" aria-hidden="true">
            <label htmlFor="contact-company">{fields.honeypotLabel}</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.company}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, company: e.target.value }))
              }
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-name"
              className="text-sm font-medium text-foreground"
            >
              {fields.nameLabel}{" "}
              <span aria-hidden="true" className="text-accent-text">
                *
              </span>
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
              onChange={(e) => handleChange("name", e.target.value)}
              onBlur={() => handleBlur("name")}
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={
                errors.name
                  ? "contact-name-hint contact-name-error"
                  : "contact-name-hint"
              }
              className={`${inputBaseClasses} ${
                errors.name
                  ? "border-red-400"
                  : "border-border-strong hover:border-foreground/50"
              }`}
            />
            {errors.name ? (
              <p
                id="contact-name-error"
                className="text-sm font-medium text-red-400"
              >
                <span aria-hidden="true">! </span>
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-email"
              className="text-sm font-medium text-foreground"
            >
              {fields.emailLabel}{" "}
              <span aria-hidden="true" className="text-accent-text">
                *
              </span>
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
              onChange={(e) => handleChange("email", e.target.value)}
              onBlur={() => handleBlur("email")}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={
                errors.email
                  ? "contact-email-hint contact-email-error"
                  : "contact-email-hint"
              }
              className={`${inputBaseClasses} ${
                errors.email
                  ? "border-red-400"
                  : "border-border-strong hover:border-foreground/50"
              }`}
            />
            {errors.email ? (
              <p
                id="contact-email-error"
                className="text-sm font-medium text-red-400"
              >
                <span aria-hidden="true">! </span>
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-subject"
              className="text-sm font-medium text-foreground"
            >
              {fields.subjectLabel}{" "}
              <span aria-hidden="true" className="text-accent-text">
                *
              </span>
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
              onChange={(e) => handleChange("subject", e.target.value)}
              onBlur={() => handleBlur("subject")}
              aria-invalid={errors.subject ? "true" : "false"}
              aria-describedby={
                errors.subject
                  ? "contact-subject-hint contact-subject-error"
                  : "contact-subject-hint"
              }
              className={`${inputBaseClasses} ${
                errors.subject
                  ? "border-red-400"
                  : "border-border-strong hover:border-foreground/50"
              }`}
            />
            {errors.subject ? (
              <p
                id="contact-subject-error"
                className="text-sm font-medium text-red-400"
              >
                <span aria-hidden="true">! </span>
                {errors.subject}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-message"
              className="text-sm font-medium text-foreground"
            >
              {fields.messageLabel}{" "}
              <span aria-hidden="true" className="text-accent-text">
                *
              </span>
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
              onChange={(e) => handleChange("message", e.target.value)}
              onBlur={() => handleBlur("message")}
              aria-invalid={errors.message ? "true" : "false"}
              aria-describedby={
                errors.message
                  ? "contact-message-hint contact-message-error"
                  : "contact-message-hint"
              }
              className={`${inputBaseClasses} min-h-32 resize-y ${
                errors.message
                  ? "border-red-400"
                  : "border-border-strong hover:border-foreground/50"
              }`}
            />
            {errors.message ? (
              <p
                id="contact-message-error"
                className="text-sm font-medium text-red-400"
              >
                <span aria-hidden="true">! </span>
                {errors.message}
              </p>
            ) : null}
          </div>

          {status.state === "success" ? (
            <div
              role="status"
              className="rounded-[var(--radius-md)] border border-accent/40 bg-accent-subtle p-4 text-sm text-foreground"
            >
              <span aria-hidden="true" className="font-mono text-accent-text">
                OK:{" "}
              </span>
              {status.text}
            </div>
          ) : null}

          {status.state === "error" ? (
            <div
              role="alert"
              className="rounded-[var(--radius-md)] border border-red-400/50 bg-red-950/20 p-4 text-sm text-red-300"
            >
              <span aria-hidden="true" className="font-mono">
                Error:{" "}
              </span>
              {status.text}
            </div>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={status.state === "submitting"}
            className="w-full sm:w-auto"
          >
            {status.state === "submitting"
              ? siteConfig.contactPage.submittingLabel
              : siteConfig.contactPage.submitLabel}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
