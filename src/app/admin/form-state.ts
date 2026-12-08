export type FormState = { errors?: Record<string, string>; values?: Record<string, string> };

export const ERROR_TEXT: Record<string, string> = {
  required: "Required.",
  too_long: "Too long.",
  invalid: "Please choose one.",
};
