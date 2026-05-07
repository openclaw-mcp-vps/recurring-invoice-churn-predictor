import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Churn Predictor — Predict Which Recurring Invoices Will Fail",
  description: "Analyze payment patterns and predict invoice failures before they happen. Built for SaaS companies and subscription businesses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b044d924-758d-4246-8062-9568c505e2fb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
