import { Html, Head,  Main, NextScript } from "next/document";
import Link from "next/link";

export default function Document() {
  return (
    <Html lang="en">
      <Head >
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
         {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-3HZNT1GGPH"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-3HZNT1GGPH');
            `,
          }}
        />
        </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
