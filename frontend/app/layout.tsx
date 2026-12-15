import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "../styles/globals.css";
import { Providers } from "@/context/providers";

const onest = Onest({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "Facet",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${onest.className} h-full antialiased`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
