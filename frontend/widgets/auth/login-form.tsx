"use client";

import Button from "@/components/ui/button";
import ErrorBox from "@/components/ui/error-box";
import Input from "@/components/ui/input";
import { useSignInMutation } from "@/graphql/generated";
import { SignInFormValues, signInSchema } from "@/schemas/auth/sign-in.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound, QrCode } from "lucide-react";
import Link from "next/link";
import { FormProvider, useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function LoginForm() {
  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  const { isPending, error, mutate } = useSignInMutation({
    onSuccess: () => {
      toast.success("Willkommen zurück!");
    },
  });

  function onSubmit(data: SignInFormValues) {
    mutate({ data });
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {error && <ErrorBox>{error.message}</ErrorBox>}
        <Input name="username" placeholder="Login oder E-Mail" />
        <div className="space-y-2">
          <Input name="password" type="password" placeholder="Passwort" />
          <Link
            href="/recovery"
            className="block text-right text-sm text-muted-foreground hover:text-foreground"
          >
            Passwort vergessen?
          </Link>
        </div>
        <div className="space-y-2">
          <Button type="submit" variant="primary" disabled={isPending}>
            Weiter
          </Button>
          <Button variant="secondary">
            <KeyRound />
            Mit Passkey
          </Button>
          <Button variant="secondary">
            <QrCode />
            QR-Code
          </Button>
          <Button variant="secondary" className="mt-4">
            Registrieren
          </Button>
        </div>
      </form>
    </FormProvider>
  );
}
