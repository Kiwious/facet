"use client";

import Button, { buttonVariants } from "@/components/ui/button";
import Divider from "@/components/ui/divider";
import ErrorBox from "@/components/ui/error-box";
import Input from "@/components/ui/input";
import { useSignUpMutation } from "@/graphql/generated";
import { SignUpFormValues, signUpSchema } from "@/schemas/auth/sign-up.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function RegisterForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });
  const { isPending, error, mutate } = useSignUpMutation({
    onSuccess: () => {
      queryClient.resetQueries({ queryKey: ["Me"] });
      toast.success("Account erstellt.");
      router.push("/");
    },
  });

  function onSubmit(data: SignUpFormValues) {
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
        <Input
          name="email"
          type="email"
          placeholder="E-Mail"
          autoComplete="email"
        />
        <Input
          name="password"
          type="password"
          placeholder="Passwort"
          autoComplete="new-password"
        />
        <div className="space-y-2">
          <Button type="submit" variant="primary" disabled={isPending}>
            Registrieren
          </Button>
          <Divider />

          <Link
            href="/login"
            className={buttonVariants({ variant: "secondary" })}
          >
            Schon ein Account? Einloggen
          </Link>
        </div>
      </form>
    </FormProvider>
  );
}
