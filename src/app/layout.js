import localFont from "next/font/local";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const googleSans = localFont({
  src: [
    {
      path: "../../public/fonts/GoogleSans-VariableFont_GRAD,opsz,wght.ttf",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "../../public/fonts/GoogleSans-Italic-VariableFont_GRAD,opsz,wght.ttf",
      style: "italic",
      weight: "100 900",
    },
  ],
  variable: "--font-montserrat",
});

export const metadata = {
  title: "Hypocrates | AI Healthcare Management System",
  description: "The AI Management System for Modern Healthcare Clinics",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${googleSans.variable}`}>
      <body>
        <div className="ambient-background">
          <div className="glow-bubble bubble-1"></div>
          <div className="glow-bubble bubble-2"></div>
        </div>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
