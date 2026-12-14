import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.your-site.com"),
  title: {
    template: "%s | Acme Outdoor",
    default: "Acme Outdoor",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <a href="/">Acme Outdoor</a>
          <nav>
            <a href="/about">About us</a> <a href="/repairs">Repairs</a> <a href="/rentals">Rentals</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
