import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style dangerouslySetInnerHTML={{ __html: `
          * { box-sizing: border-box; padding: 0; margin: 0; }
          html, body { max-width: 100vw; overflow-x: hidden; font-family: 'Inter', 'Segoe UI', 'Roboto', sans-serif; background-color: #F8F7F2; color: #333333; }
          a { color: inherit; text-decoration: none; }
        ` }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}