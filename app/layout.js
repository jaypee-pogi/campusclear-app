import { Inter } from "next/font/google";
import "./globals.css";
import "./extra.css";
import { AppProvider } from "@/lib/AppContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Campusclear",
  description: "Student clearance portal",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}