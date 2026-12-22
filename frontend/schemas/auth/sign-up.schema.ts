import { z } from "zod";

// mirrors backend SignUpInput validation
export const signUpSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Mindestens 3 Zeichen")
    .max(32, "Höchstens 32 Zeichen")
    .regex(/^[a-zA-Z0-9_]+$/, "Nur Buchstaben, Zahlen und _"),
  email: z.email("Ungültige E-Mail"),
  password: z
    .string()
    .min(7, "Mindestens 7 Zeichen")
    .max(128, "Höchstens 128 Zeichen"),
});

export type SignUpFormValues = z.infer<typeof signUpSchema>;
