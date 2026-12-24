"use client";

import Button, { buttonVariants } from "@/components/ui/button";
import Divider from "@/components/ui/divider";
import ErrorBox from "@/components/ui/error-box";
import Input from "@/components/ui/input";
import { useSignInMutation } from "@/graphql/generated";
import { SignInFormValues, signInSchema } from "@/schemas/auth/sign-in.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function LoginForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });
  const { isPending, error, mutate } = useSignInMutation({
    onSuccess: () => {
      queryClient.resetQueries({ queryKey: ["Me"] });
      toast.success("Willkommen zurück!");
      router.push("/");
    },
  });

  function onSubmit(data: SignInFormValues) {
    mutate({ data });
  }

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {error && <ErrorBox>{error.message}</ErrorBox>}
        <Input
          autoFocus
          name="username"
          placeholder="Benutzername"
          autoComplete="username"
        />
        <div className="space-y-2">
          <Input
            name="password"
            type="password"
            placeholder="Passwort"
            autoComplete="current-password"
          />
          <Link
            href="/recovery"
            className="block text-right text-sm text-muted-foreground hover:text-foreground"
          >
            Passwort vergessen?
          </Link>
        </div>
        <div className="space-y-2">
          <Button type="submit" variant="primary" disabled={isPending}>
            Einloggen
          </Button>
          {/* <Button variant="secondary">
            <KeyRound />
            Mit Passkey
          </Button>
          <Button variant="secondary">
            <QrCode />
            QR-Code
          </Button> */}
          <Divider />
          <Link
            href="/register"
            className={buttonVariants({ variant: "secondary" })}
          >
            Account erstellen
          </Link>
        </div>
      </form>
    </FormProvider>
  );
}
