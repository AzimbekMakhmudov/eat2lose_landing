import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "eat2lose - Lose Weight by Eating Smarter, Not Less",
  description:
    "Transform your health with personalized AI-powered meal plans. Get a 7-day custom meal plan designed for your taste and weight loss goals. Start your free trial today!",
  keywords: [
    "weight loss",
    "meal planning",
    "AI meal plans",
    "healthy eating",
    "diet app",
    "personalized nutrition",
    "grocery list",
    "recipe app",
  ],
  authors: [{ name: "eat2lose" }],
  openGraph: {
    title: "eat2lose - Lose Weight by Eating Smarter, Not Less",
    description:
      "Personalized AI meal plans designed for your taste and goals. Start your weight loss journey with a 7-day free trial.",
    url: "https://eat2lose.app",
    siteName: "eat2lose",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "eat2lose - AI-Powered Meal Planning",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "eat2lose - Lose Weight by Eating Smarter, Not Less",
    description:
      "Personalized AI meal plans designed for your taste and goals. Start your free trial today!",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Analytics - Replace with your GA4 ID */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
