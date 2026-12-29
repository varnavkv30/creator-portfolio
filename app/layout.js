import './globals.css';

export const metadata = {
  title: 'Varna VK · Content Creator & Visual Storyteller',
  description: 'UGC, beauty, tech and travel content by Varna VK.',
};

export default function RootLayout({ children }) {
  return (
    // the inline script adds the "js" class before paint, so the server and client markup differ on purpose
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
