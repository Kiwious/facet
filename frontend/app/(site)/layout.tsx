import Header from "@/widgets/header";
import Menu from "@/widgets/menu";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-dvh flex flex-col bg-[#28292B]">
      <Header />
      <div className="flex w-full flex-1 bg-[#19181A] rounded-t-3xl p-8">
        <Menu />
        <main className="mx-auto min-w-0 max-w-2xl flex-1">{children}</main>
      </div>
    </div>
  );
}
