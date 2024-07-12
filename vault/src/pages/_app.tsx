import config from "@/config/configs";
import "@/styles/globals.css";
import { darkTheme, Locale, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { AppProps } from "next/app";
import { ApolloClient, InMemoryCache, HttpLink, ApolloProvider } from "@apollo/client";

const local = "http://localhost:4000/graphql";
const prod = "https://api.dollarapp.me/graphql";

const httpLink = new HttpLink({ uri: prod });
const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ApolloProvider client={client}>
      <Component {...pageProps} />
    </ApolloProvider>
  );
}

import { useRouter } from "next/router";
import { WagmiProvider } from "wagmi";

export default function App({ Component, pageProps }: AppProps) {
  const { locale } = useRouter() as { locale: Locale };
  const queryClient = new QueryClient();
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider locale={locale} theme={darkTheme()}>
          <Component {...pageProps} />
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider >
  )
}

