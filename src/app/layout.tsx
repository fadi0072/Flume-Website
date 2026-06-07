import { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import ClientWrapper from "@/components/client-wrapper";
import "@/styles/globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});
export const metadata: Metadata = {
  title: "Flume Technologies",
  description: "Let’s Build the Backbone of Your Business",
  icons: {
    icon: "/logo/flume_favicon.ico",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} font-sans antialiased`}>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}

