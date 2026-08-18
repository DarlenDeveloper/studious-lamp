import type { Metadata } from "next";
import "./globals.css";
import "./premium.css";
import "./icons.css";
import "./refined.css";
import "./final-polish.css";
import "./uia-brand.css";
import "./logo.css";
import "./simplify.css";
import "./dark-sidebar.css";
import "./true-black.css";
import "./chart-polish.css";

export const metadata: Metadata = {
  title: "UIA | Investment Facilitation Platform",
  description: "Illustrative demonstration of UIA's investment facilitation workspace."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
