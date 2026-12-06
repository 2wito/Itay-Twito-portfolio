import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import { Providers } from "@/components/providers";
import { profile } from "@/data/profile";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["600", "700", "800"] });

const description =
  "Itay Twito — Software Engineer in Tel Aviv. B.Sc. Computer Science (96 GPA, Dean's List). Full-stack TypeScript, Node.js, C++ and AI projects. Open to software engineering roles.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} — Software Engineer`, template: `%s · ${profile.name}` },
  description,
  keywords: [
    "Itay Twito",
    "Software Engineer",
    "Junior Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "C++",
    "Tel Aviv",
    "Israel",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: profile.name,
    title: `${profile.name} — Software Engineer`,
    description,
    locale: "en_US",
    firstName: profile.firstName,
    lastName: profile.lastName,
  },
  twitter: { card: "summary_large_image", title: `${profile.name} — Software Engineer`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: profile.siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Tel Aviv", addressCountry: "IL" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Holon Institute of Technology" },
  sameAs: ["https://github.com/2wito", "https://www.linkedin.com/in/itay-twito"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
