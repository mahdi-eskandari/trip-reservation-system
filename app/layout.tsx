
import type { Metadata } from "next";
import { Poppins, Vazirmatn } from "next/font/google";
import "./globals.css";
import Header from "../components/Header"
import Hero from "../components/Hero"
import connectDB from "../lib/mongodb"
import Footer from "@/components/Footer";



const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "RideEasy",
  description: "Bus reservation system",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  

  await connectDB()

  return (
    <html
      lang="fa"
      dir="ltr"
      className={`${poppins.variable} ${vazirmatn.variable}`}
    >
      <head>
         <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
          referrerPolicy="no-referrer"
        />
      </head>

      <body>
       <div>
        <Header />
        
        </div> 
        {children}

        <Footer />
        
        </body>
    </html>
  );
}
