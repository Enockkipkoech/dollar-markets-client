import Head from "next/head";
import { useRouter } from "next/router";

type HeadMetaDataProps = {
  pageTitle?: string;
};

const DEFAULT_TITLE = "Dollars App | Your mega app for all things dollars";
const DESCRIPTION =
  "Dollars App is a mega app for all things dollars. Get the latest news, trends, and insights on the dollar market.";
const LOGO_URL = "/logo.svg";

const HeadMetaData = ({ pageTitle }: HeadMetaDataProps) => {
  const router = useRouter();
  const title = pageTitle ? `Dollars App | ${pageTitle} ` : DEFAULT_TITLE;
  const ogUrl = router.pathname ? router.pathname : "";

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={DESCRIPTION} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href={LOGO_URL} />

      {/* Open Graph Protocol */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:url" content={ogUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={LOGO_URL} />

      {/* Twitter card protocol */}
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:site" content="@DollarMarketsPro" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={DESCRIPTION} />
      <meta name="twitter:image" content={LOGO_URL} />
    </Head>
  );
};

export default HeadMetaData;
