import "./globals.css";
import Header from "@/components/Header";
import Guide from "@/components/Guide";
import { siteUrl } from "@/lib/site";

const SITE = siteUrl();

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: "FundMe | Where startups meet investors", template: "%s | FundMe" },
  description:
    "FundMe is where small startups show what they are building and where investors pick the ones they want to back. List your startup in three minutes or browse startups looking for backers.",
  openGraph: {
    type: "website",
    siteName: "FundMe",
    title: "FundMe | Where startups meet investors",
    description: "List your startup or browse startups looking for backers.",
    images: ["/logo.jpg"],
  },
  twitter: { card: "summary", title: "FundMe", description: "List your startup or browse startups looking for backers." },
};

export const viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=DM+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="wrap">
          <Header />
          <main id="main">{children}</main>
          <footer className="site-foot">
            <span><b>FundMe</b> · base camp for new startups</span>
            <span>Pledges show interest only. No investment money moves through this site.</span>
          </footer>
        </div>
        <Guide />
      </body>
    </html>
  );
}
