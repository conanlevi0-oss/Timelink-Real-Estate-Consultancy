import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Timelink Real Estate Consultancy | Lira, Uganda",
  description: "Expert Real Estate Consultancy in Lira. Dealers in Land, Houses, and Vehicles for Sales and Rentals. Trust Timelink for your property needs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
