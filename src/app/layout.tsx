import type { Metadata } from "next";
import { ClerkProvider, Show, UserButton, SignInButton } from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bookshelf",
  description: "A shared class bookshelf",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col bg-background text-foreground">
          <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-stone-200 dark:border-stone-800">
            <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
              <nav className="flex items-center gap-1">
                <a
                  href="/"
                  className="text-xl font-bold tracking-tight mr-6 text-stone-900 dark:text-stone-50"
                >
                  Bookshelf
                </a>
                <a
                  href="/"
                  className="px-3 py-1.5 rounded-md text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors dark:text-stone-400 dark:hover:text-stone-50 dark:hover:bg-stone-800"
                >
                  Home
                </a>
                <a
                  href="/search"
                  className="px-3 py-1.5 rounded-md text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors dark:text-stone-400 dark:hover:text-stone-50 dark:hover:bg-stone-800"
                >
                  Search
                </a>
                <Show when="signed-in">
                  <a
                    href="/my-books"
                    className="px-3 py-1.5 rounded-md text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors dark:text-stone-400 dark:hover:text-stone-50 dark:hover:bg-stone-800"
                  >
                    My Books
                  </a>
                </Show>
              </nav>
              <div className="flex items-center gap-3">
                <Show when="signed-in">
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "w-9 h-9",
                      },
                    }}
                  />
                </Show>
                <Show when="signed-out">
                  <SignInButton>
                    <button className="px-4 py-2 rounded-lg bg-stone-900 text-white text-sm font-medium hover:bg-stone-800 transition-colors dark:bg-stone-50 dark:text-stone-900 dark:hover:bg-stone-200">
                      Sign In
                    </button>
                  </SignInButton>
                </Show>
              </div>
            </div>
          </header>
          <main className="flex-1">{children}</main>
        </body>
      </html>
    </ClerkProvider>
  );
}
