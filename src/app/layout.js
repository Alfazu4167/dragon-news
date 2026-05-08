import {  Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";


const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400","600","700"]
})
export const metadata = {
  title: "The Dragon News | Home",
  description: "Visit for latest news First and foremost.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme= "light"
      className={`h-full antialiased`}
    >
      <body className={` ${poppins.className} min-h-full flex flex-col`}>
        
        {children}
      </body>
    </html>
  );
}
