import { metricsConfig } from "@/lib/metrics-config";
import PortfolioMetrics from "@/components/PortfolioMetrics";
import ViewModeProvider from "@/components/ViewModeProvider";
import { getSortedLogsData } from "@/lib/markdown";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { profile, experience } from "@/data/profile";
import { siteOrigin } from "@/data/site";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import TerminalWrapper from "@/components/TerminalWrapper";
import "./globals.css";
import "./portfolio.css";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: profile.name + " | " + profile.role,
  description: profile.intro,
  authors: [{ name: profile.name, url: siteOrigin }],
  creator: profile.name,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const person = {
    "@context": "https://schema.org", "@type": "Person",
    name: profile.name, jobTitle: experience[0].role,
    worksFor: { "@type": "Organization", name: experience[0].company },
    url: siteOrigin, sameAs: [profile.github, profile.linkedin],
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ViewModeProvider>
          <a className="skip" href="#main-content">Skip to content</a>
          <Navbar />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <TerminalWrapper posts={getSortedLogsData().map(({ slug, title, tags, projectId }) => ({ slug, title, tags, projectId }))} />
          {metricsConfig() && <PortfolioMetrics />}
          </ViewModeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
