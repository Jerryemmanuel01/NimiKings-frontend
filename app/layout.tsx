import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";

export const metadata: Metadata = {
  title: "NIMI KINGS | Real Estate. Construction. Agriculture.",
  description: "NIMI KINGS: Real estate, construction, and agriculture, integrated across Nigeria. Buy land, build with confidence, and cultivate what you own.",
  keywords: ["Real Estate Nigeria", "Land Sourcing Abuja", "Construction Nigeria", "Agricultural Activation", "Property Verification"],
};

import { StoreProvider } from "@/components/providers/StoreProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden max-w-full" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-white text-[#1C1916] antialiased flex flex-col min-h-screen max-w-full overflow-x-hidden selection:bg-[#C9A84C] selection:text-[#070D1F]"
      >
        <StoreProvider>
          <Preloader />
          <Header />
          <main className="flex-1 w-full max-w-full overflow-x-hidden">{children}</main>
          <Footer />
        </StoreProvider>

        {/* Smartsupp Live Chat Loader Script */}
        <Script id="smartsupp-chat" strategy="afterInteractive">
          {`
            var _smartsupp = _smartsupp || {};
            _smartsupp.key = '484cd7474c37d967079e31bf5b638ae0baf3f246';
            window.smartsupp||(function(d) {
              var s,c,o=smartsupp=function(){ o._.push(arguments)};o._=[];
              s=d.getElementsByTagName('script')[0];c=d.createElement('script');
              c.type='text/javascript';c.charset='utf-8';c.async=true;
              c.src='https://www.smartsuppchat.com/loader.js?';s.parentNode.insertBefore(c,s);
            })(document);
          `}
        </Script>
      </body>
    </html>
  );
}
