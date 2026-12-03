import type { Metadata } from "next";
import "./globals.css";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: "DashBasket | Groceries in a dash",
  description: "Fresh groceries, everyday essentials, and handy electronics delivered to your door.",
  applicationName: "DashBasket",
  alternates: { canonical: "/" },
  openGraph: {
    title: "DashBasket | Groceries in a dash",
    description: "Fresh groceries and everyday essentials, brought to your door.",
    siteName: "DashBasket",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
