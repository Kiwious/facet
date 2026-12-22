import { z } from "zod";

export const signInSchema = z.object({
  username: z.string().trim().min(1, "Benutzername ist erforderlich"),
  password: z.string().min(1, "Passwort ist erforderlich"),
});

export type SignInFormValues = z.infer<typeof signInSchema>;
