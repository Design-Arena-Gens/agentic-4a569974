import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mood-Based Workout Weaver AI",
  description: "Personalized hybrid workouts based on your energy levels",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
