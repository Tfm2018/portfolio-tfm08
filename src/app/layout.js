import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Portfolio - El Hadji Fallou Mbacké Thiam",
  description:
    "Portfolio d'El Hadji Fallou Mbacké Thiam, ingénieur industriel en électromécanique et automatique.",
  openGraph: {
    title: "Portfolio - El Hadji Fallou Mbacké Thiam",
    description:
      "Portfolio d'El Hadji Fallou Mbacké Thiam, ingénieur industriel en électromécanique et automatique.",
    url: "https://portfolio-tfm08.vercel.app",
    siteName: "Portfolio Fallou Thiam",
    images: [
      {
        url: "/social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "El Hadji Fallou Mbacké Thiam",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio - El Hadji Fallou Mbacké Thiam",
    description:
      "Portfolio d'El Hadji Fallou Mbacké Thiam, ingénieur industriel en électromécanique et automatique.",
    images: ["/social-preview.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Open Graph Meta Tags */}
        <meta property="og:title" content={metadata.openGraph.title} />
        <meta
          property="og:description"
          content={metadata.openGraph.description}
        />
        <meta property="og:image" content={metadata.openGraph.images[0].url} />
        <meta property="og:url" content={metadata.openGraph.url} />
        <meta property="og:type" content="website" />

        {/* Twitter Meta Tags */}
        <meta name="twitter:card" content={metadata.twitter.card} />
        <meta name="twitter:title" content={metadata.twitter.title} />
        <meta
          name="twitter:description"
          content={metadata.twitter.description}
        />
        <meta name="twitter:image" content={metadata.twitter.images[0]} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
