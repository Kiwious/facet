import Header from "@/widgets/header/header";
import Menu from "@/widgets/menu";
import { Suspense } from "react";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-dvh flex-col bg-[#28292B]">
      <Header />
      <div className="flex w-full flex-1 rounded-t-3xl bg-[#19181A] p-8">
        <div className="relative hidden sm:block">
          <Suspense fallback={<div className="w-[200px]" />}>
            <Menu />
          </Suspense>
        </div>
        <main className="w-full min-w-0 flex-1 sm:mx-auto sm:max-w-6xl">
          {children}
        </main>
      </div>
    </div>
  );
}
