import Card from "@/components/ui/card";
import Logo from "@/components/logo";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="w-full min-w-0 flex-1 sm:mx-auto sm:max-w-6xl">
      <div className="flex min-h-screen items-center justify-center">
        <Card className="w-[350px] max-sm:bg-transparent">
          <Logo />
          {children}
        </Card>
      </div>
    </main>
  );
}
