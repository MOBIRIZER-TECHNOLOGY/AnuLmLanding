import "./globals.css";

export const metadata = {
  title: "AnuLM: मुफ़्त ऑफ़लाइन स्टडी ऐप",
  description: "AnuLM study app: a free, offline study app for children (CBSE and Bihar Board). Add your own book, and the tutor अनु teaches from it in Hindi and English, on the phone, with no account. In testing.",
  icons: { icon: "/icon.svg" },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#ffc83d" };

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Mukta:wght@400;600;700&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
