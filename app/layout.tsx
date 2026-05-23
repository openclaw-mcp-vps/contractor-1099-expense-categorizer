import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "1099 Expense Categorizer – Auto-categorize contractor expenses for tax deductions",
  description: "AI-powered expense categorization for 1099 contractors and freelancers. Upload receipts or bank statements and get IRS-compliant tax deduction categories instantly."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a504debb-affc-40f9-add2-83bdd388125c"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
