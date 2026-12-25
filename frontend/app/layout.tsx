import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "../styles/globals.css";
import { Providers } from "@/context/providers";
import { Toaster } from "react-hot-toast";

const onest = Onest({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Facet",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${onest.className} h-full antialiased`}>
      <body>
        <Toaster
          position="bottom-right"
          toastOptions={{
            className:
              "!rounded-2xl !bg-[#212023] !text-foreground !px-4 !py-3",
            success: {
              iconTheme: { primary: "#ededed", secondary: "#212023" },
            },
            error: { iconTheme: { primary: "#f87171", secondary: "#212023" } },
          }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
