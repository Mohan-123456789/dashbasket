import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DashBasket | Groceries in a dash",
  description: "Fresh groceries, everyday essentials, and handy electronics delivered to your door.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
