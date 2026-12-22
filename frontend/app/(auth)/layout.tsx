import Card from "@/components/ui/card";
import Logo from "@/components/logo";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="sm:mx-auto min-w-0 sm:max-w-6xl w-full flex-1">
      <div className="flex min-h-screen items-center justify-center">
        <Card className="w-[350px] max-sm:bg-transparent">
          <Logo />
          {children}
        </Card>
      </div>
    </main>
  );
}
