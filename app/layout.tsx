import "./globals.css";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/footer";
const inter = Inter({ subsets: ["latin"] });
export const metadata = {
  title: "ChurchAssist",
  description: "Tamil Christian Songs, PPT, Worship Tools",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {/* Prevent content hiding behind navbar */}
        <div className="pt-24">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}