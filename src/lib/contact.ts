export const CONTACT_LIMITS = { name: 80, email: 120, message: 4000, minMessage: 10 } as const;

export type ContactFields = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

export function validateContact(input: Partial<Record<keyof ContactFields, unknown>>): {
  ok: boolean;
  errors: ContactErrors;
  values: ContactFields;
} {
  const values: ContactFields = {
    name: String(input.name ?? "").trim(),
    email: String(input.email ?? "").trim(),
    message: String(input.message ?? "").trim(),
  };
  const errors: ContactErrors = {};
  if (!values.name) errors.name = "Please tell us your name.";
  else if (values.name.length > CONTACT_LIMITS.name) errors.name = "That name is a bit long.";
  if (!values.email) errors.email = "We need an email address to reply to.";
  else if (values.email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(values.email))
    errors.email = "That email address does not look right.";
  if (!values.message) errors.message = "What would you like to say?";
  else if (values.message.length < CONTACT_LIMITS.minMessage) errors.message = "A little more detail, please.";
  else if (values.message.length > CONTACT_LIMITS.message) errors.message = "That is longer than we can take. Please trim it.";
  return { ok: Object.keys(errors).length === 0, errors, values };
}
