import { Cormorant_Garamond, Dancing_Script, Poppins } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const script = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-script",
});
const sans = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Jhea | Portfolio",
  icons: {
    icon: "/logo.jpg",
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${script.variable} ${sans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
