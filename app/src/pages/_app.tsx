import "@/styles/globals.css";
import type { AppProps } from "next/app";
import NoSSR from "react-no-ssr";
import { ReactElement, ReactNode, useEffect, useState } from "react";
import { NextComponentType, NextPage } from "next";
import { Box, styled } from "@mui/material";
import {
  ApolloProvider,
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from "@apollo/client";
import { Toaster } from "react-hot-toast";
import Cookies from "js-cookie";
import { AuthProvider } from "@/context/AuthProvider";
import { ThemeProvider } from "@/context/ThemeContext";
import CssBaseline from "@mui/material/CssBaseline";
import LaunchComponent from "@/components/navbar/launch";
import { useRouter } from "next/router";
import PasswordWrapperProvider, {
  usePasswordWrapper,
} from "@/components/hooks/usePasswordWrapper";
import AllowPasswordWrapper from "@/components/Wrapper/AllowPasswordWrapper";

// Define your different HttpLinks
const httpLink = new HttpLink({
  uri: "https://api.dollarapp.me/graphql",
});

// Auth link to add the token to headers
const authLink = new ApolloLink((operation, forward) => {
  const token: String | undefined = Cookies.get("token");

  if (token) {
    operation.setContext({
      headers: {
        authorization: `Bearer ${token}`,
      },
    });
    // that checks if the token is valid
    // query the current user to check if the token is valid
  } else {
    operation.setContext({
      headers: {},
    });
  }

  return forward(operation);
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const router = useRouter();
  const { query } = router;
  const getLayout = Component.getLayout ?? ((page) => page);

  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      console.log("beforeinstallprompt event fired");
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
      console.log("Deferred prompt set, showInstallPrompt set to true");
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User choice outcome: ${outcome}`);
      if (outcome === "accepted") {
        console.log("User accepted the install prompt");
      } else {
        console.log("User dismissed the install prompt");
      }
      setDeferredPrompt(null);
      setShowInstallPrompt(false);
    }
  };

  const handleClose = () => {
    setShowInstallPrompt(false);
  };

  // useEffect(() => {
  //   const handleInstallFromQuery = async () => {
  //     console.log(query); // Log query parameters to the console
  //     if (query?.action === "install") {
  //       await handleInstallClick();
  //     }
  //   };

  //   const timeoutId = setTimeout(() => {
  //     handleInstallFromQuery();
  //   }, 5000); // 5000 milliseconds = 5 seconds

  //   return () => {
  //     clearTimeout(timeoutId); // Clean up the timeout if the component unmounts before 5 seconds
  //   };
  // }, [query, handleInstallClick]);

  return (
    <PasswordWrapperProvider>
      <ThemeProvider>
        <CssBaseline />
        <ApolloProvider client={client}>
          <AuthProvider>
            <Box>
              <Toaster />
              {showInstallPrompt && (
                <LaunchComponent
                  onInstallClick={handleInstallClick}
                  onClose={() => setShowInstallPrompt(false)}
                />
              )}
              <NoSSR>
                {getLayout(
                  <ProtectedComponent
                    Component={Component}
                    pageProps={pageProps}
                  />
                )}
              </NoSSR>
            </Box>
          </AuthProvider>
        </ApolloProvider>
      </ThemeProvider>
    </PasswordWrapperProvider>
  );
}

//password protection
interface ProtectedComponentProps {
  Component: NextComponentType;
  pageProps: Record<string, any>;
}

function ProtectedComponent({ Component, pageProps }: ProtectedComponentProps) {
  const { isAllowed } = usePasswordWrapper();

  return (
    <>{isAllowed ? <Component {...pageProps} /> : <AllowPasswordWrapper />}</>
  );
}
