import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Complaint Resolution",
  description: "Platform for students to submit complaints and lecturers to provide feedback",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
