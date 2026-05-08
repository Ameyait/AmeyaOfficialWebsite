import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
export const metadata = {
  title: {
    default: "Ameya IT Solutions",
    template: "%s | Ameya IT Solutions",
  },
  description:
    "Ameya IT Solutions provides custom web development, mobile apps, automation tools, and scalable business solutions.",
  keywords: [
    "web development",
    "app development",
    "custom software",
    "startup tech partner",
    "Ameya IT Solutions",
    "Ameya",
    "web development company",
    "app development company",
    "software company near me",
    "SAP CPI integration",
    "SAP solutions company",
    "custom software development",
    "startup tech partner",
  ],
  authors: [{ name: "Ameya IT Solutions" }],
  creator: "Ameya IT Solutions",
  metadataBase: new URL("https://www.ameyait.com"),

  openGraph: {
    title: "Ameya IT Solutions",
    description:
      "We build scalable web apps, automation tools, and enterprise solutions.",
    url: "https://www.ameyait.com",
    siteName: "Ameya IT Solutions",
    type: "website",
  },

 icons: {
  icon: [
    { url: "/logo_ameya_png.png", type: "image/png" },
  ],
  shortcut: "/logo_ameya_png.png",
  apple: "/logo_ameya_png.png",
},
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
