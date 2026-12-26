import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";
import GoogleAnalytics from "./components/GoogleAnalytics";
import CustomCursor from "./components/CustomCursor";

const inter = Inter({ subsets: ["latin"] });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });

export const metadata = {
  title: "Manish Suriyal",
  description: "Manish Suriyal, Full Stack Developer and Software Engineer in Dehradun. React, Next.js, TypeScript and Node.js.",
  icons : {
    icon:"/favicon.svg"
  }
 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${bricolage.variable}`}>
        <GoogleAnalytics />
        <ThemeProvider>       {/* ← handles dark + Navbar */}
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}