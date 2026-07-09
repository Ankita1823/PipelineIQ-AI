import type { Metadata } from "next";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PipelineIQ AI — AI-Powered CRM & Sales Management Platform",
    template: "%s | PipelineIQ AI",
  },
  description:
    "PipelineIQ AI is the next-generation AI-powered CRM platform that helps sales teams close more deals faster with intelligent lead scoring, automated follow-ups, and predictive revenue analytics.",
  keywords: [
    "CRM",
    "Sales Management",
    "AI CRM",
    "Lead Management",
    "Sales Pipeline",
    "Revenue Analytics",
    "PipelineIQ",
  ],
  authors: [{ name: "PipelineIQ AI" }],
  creator: "PipelineIQ AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://pipelineiq.ai",
    title: "PipelineIQ AI — AI-Powered CRM & Sales Management",
    description:
      "Close more deals with AI-powered insights, intelligent lead scoring, and automated sales workflows.",
    siteName: "PipelineIQ AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "PipelineIQ AI — AI-Powered CRM",
    description: "The CRM that thinks like your best sales rep.",
    creator: "@pipelineiq",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <Toaster theme="dark" position="bottom-right" className="!font-sans" />
        </ThemeProvider>
      </body>
    </html>
  );
}
