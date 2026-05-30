import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnScan – Analyze Support Emails to Predict Customer Churn",
  description:
    "Connect Gmail or Outlook, scan support emails for churn signals, and get risk scores with actionable insights. Built for SaaS founders and customer success managers."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="02865ccb-b2cc-4968-b0c6-9e2d4bbceccd"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
