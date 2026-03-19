import type { Metadata } from "next";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";

export const metadata: Metadata = {
  title: "COMMAND — Your AI Chief of Staff",
  description:
    "COMMAND doesn't just organize your calendar. It protects your life. Morning briefings, live co-pilot, evening debriefs, and a Life Balance Engine.",
  keywords: [
    "AI",
    "chief of staff",
    "life organizer",
    "scheduling",
    "life balance",
    "productivity",
  ],
  openGraph: {
    title: "COMMAND — Your AI Chief of Staff",
    description:
      "Every scheduling app optimizes for productivity. COMMAND optimizes for your life.",
    type: "website",
    siteName: "COMMAND",
  },
  twitter: {
    card: "summary_large_image",
    title: "COMMAND — Your AI Chief of Staff",
    description:
      "Every scheduling app optimizes for productivity. COMMAND optimizes for your life.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0F172A] text-[#F8FAFC] font-sans">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
