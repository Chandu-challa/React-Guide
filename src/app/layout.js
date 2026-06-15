import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ReactPrep - React Interview Study Hub",
  description: "A premium, interactive dashboard for studying React interview questions and answers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrainsMono.variable} h-full`}>
      <body className="min-h-full bg-[#090d16] text-[#f8fafc] flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
