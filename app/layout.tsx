/**
 * PURPOSE: Global Application Root Layout Shell
 * ARCHITECTURE LAYER: Presentation Framework Tier / View Shell
 * RESPONSIBILITIES: Provides the base HTML and body wrappers for all pages, 
 *                   and injects global styling directives across the application ecosystem.
 * INPUTS: React Node Children Components
 * OUTPUTS: Hydrated Core HTML Shell Structure
 * DEPENDENCIES: './globals.css', 'next'
 * WHY THIS EXISTS: Acts as the primary entrance node for the Next.js App Router,
 *                  ensuring global CSS variables and theme configurations initialize properly.
 */

import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become Workspace",
  description: "Operational Analytics & Identity Alignment Grid",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-black text-zinc-100 antialiased">
      <body className="min-h-screen bg-black text-zinc-100 selection:bg-green-500/30 selection:text-green-400">
        {children}
      </body>
    </html>
  );
}