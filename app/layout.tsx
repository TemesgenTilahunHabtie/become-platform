import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Become | Identity-Behavior OS",
  description: "Transform intention into daily execution.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: "#fafafa", fontFamily: "sans-serif", color: "#111" }}>
        {children}
      </body>
    </html>
  );
}