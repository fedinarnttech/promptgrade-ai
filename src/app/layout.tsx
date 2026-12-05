import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PromptGrade AI — AI Response Evaluation",
  description: "Grade AI responses with rubrics: Accuracy, Helpfulness, Clarity, Safety. A/B comparison for AI trainers and evaluators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}