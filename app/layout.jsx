import "./globals.css";

export const metadata = {
  title: "AnuLM",
  description: "AnuLM: a small Hindi-first AI that runs fully offline on Android phones. Free study app for children, offline Hindi help for apps.",
  icons: { icon: "/icon.svg" },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ffc83d" };

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Kalam&family=Mukta:wght@400;600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
