import ThemeProvider from "@/components/Providers/ThemeProvider";
import Navbar from "@/components/sections/Navbar";
import { geistMono, geistSans } from "@/lib/fonts";
import { ReactNode } from "react";
import "./globals.css";
import { Archivo_Black } from "next/font/google";

type RootLayoutProps = {
  children: ReactNode;
};

const archivo = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
});

const RootLayout = ({ children }: Readonly<RootLayoutProps>) => {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ThemeProvider
          attribute={"class"}
          defaultTheme="dark"
          enableSystem={false}>
          <Navbar />

          <main className="relative bg-white dark:bg-black">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
