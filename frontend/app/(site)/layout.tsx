import Header from "@/widgets/header/header";
import Menu from "@/widgets/menu";
import { Suspense } from "react";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-dvh flex flex-col bg-[#28292B]">
      <Header />
      <div className="flex w-full flex-1 bg-[#19181A] rounded-t-3xl p-8">
        <div className="hidden sm:block relative">
          <Suspense fallback={<div className="w-[200px]" />}>
            <Menu />
          </Suspense>
        </div>
        <main className="sm:mx-auto min-w-0 sm:max-w-6xl w-full flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
