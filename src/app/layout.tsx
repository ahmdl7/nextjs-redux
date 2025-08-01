"use client";
import { store } from "@/redux/store";
import { Provider } from "react-redux";
import { ReactNode } from "react";
import "./globals.css";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Provider store={store}>
      <html lang="en" className="bg-gray-50">
        <body className="min-h-screen font-sans antialiased">
          <main className="container mx-auto px-4 py-8 max-w-3xl">
            {children}
          </main>
        </body>
      </html>
    </Provider>
  );
}
