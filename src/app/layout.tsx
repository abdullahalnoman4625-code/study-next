import type { Metadata } from "next";
import { Inter, Playfair_Display, Noto_Serif_Bengali, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const bangla = Noto_Serif_Bengali({
  subsets: ["bengali"],
  variable: "--font-bangla",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Study Next Malaysia | Premium Education Consultancy",
  description:
    "Study Next Malaysia — Bangladesh's most trusted education consultancy for studying in Malaysia. Personalized mentorship, university admissions, visa assistance, and full student support.",
  keywords: [
    "study in Malaysia",
    "Malaysian university admission",
    "education consultancy Bangladesh",
    "student visa Malaysia",
    "Study Next Malaysia",
    "Malaysian education",
  ],
  authors: [{ name: "Study Next Malaysia" }],
  openGraph: {
    title: "Study Next Malaysia | Premium Education Consultancy",
    description:
      "Your gateway to Malaysian higher education. Personalized mentorship, university admissions, visa assistance.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} ${bangla.variable} ${mono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster position="top-right" richColors closeButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
