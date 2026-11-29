import "./globals.css";

export const metadata = {
  title: "Namrata & Nikhil – Wedding Invitation",
  description: "Join us on 13–14 December 2026, Nagpur.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
