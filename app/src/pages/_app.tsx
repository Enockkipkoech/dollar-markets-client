// /pages/_app.js

import "@/styles/globals.css";
import { AppProps } from "next/app";
import {
  useEffect,
  useState,
  useContext,
  ReactElement,
  ReactNode,
} from "react";
import {
  useInstallWrapper,
  InstalledWrapperContext,
} from "@/components/hooks/useInstallWrapper";
import { ThemeProvider } from "@/context/ThemeContext";
import CssBaseline from "@mui/material/CssBaseline";
import {
  ApolloProvider,
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
} from "@apollo/client";
import Cookies from "js-cookie";
import { Toaster } from "react-hot-toast";
import NoSSR from "react-no-ssr";
import { Box } from "@mui/material";
import AllowInstallPwaWrapper from "@/components/Wrapper/AllowInstallPwaWrapper";
import AllowPasswordWrapper from "@/components/Wrapper/AllowPasswordWrapper";
import PasswordWrapperProvider, {
  usePasswordWrapper,
} from "@/components/hooks/usePasswordWrapper";
import { useRouter } from "next/router";
import { AuthProvider } from "@/context/AuthProvider";
import { NextPage } from "next";
import InstallPwaWrapperProvider from "@/components/hooks/useInstallWrapper";

// Define Apollo Client setup
const httpLink = new HttpLink({ uri: "https://api.dollarapp.me/graphql" });

const authLink = new ApolloLink((operation, forward) => {
  const token = Cookies.get("token");
  operation.setContext({
    headers: {
      authorization: token ? `Bearer ${token}` : "",
    },
  });
  return forward(operation);
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
});

// Types for page and layout props
export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

// Component for PWA installation handling
function InstallPwaComponent({ Component, pageProps, installPrompt }) {
  const { isInstalled } = useInstallWrapper();

  return (
    <>
      {!isInstalled ? (
        <ProtectedComponent Component={Component} pageProps={pageProps} />
      ) : (
        <AllowInstallPwaWrapper installPrompt={installPrompt} />
      )}
    </>
  );
}

// Component for password protection handling
function ProtectedComponent({ Component, pageProps }) {
  const { isAllowed } = usePasswordWrapper();

  return (
    <>{isAllowed ? <Component {...pageProps} /> : <AllowPasswordWrapper />}</>
  );
}

// Main App component
export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);

  const context = useContext(InstalledWrapperContext);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallPrompt(true);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    // Check if the app is running in standalone mode
    if (checkStandaloneMode()) {
      context?.setIsInstalled(true);
    }
    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  // Function to check if the app is running in standalone mode
  const checkStandaloneMode = () => {
    const checks =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.matchMedia("(display-mode: fullscreen)").matches ||
      window.matchMedia("(display-mode: minimal-ui)").matches ||
      // window.navigator.standalone
      document.referrer.startsWith("android-app://");
    return checks;
  };

  const handleInstallClick = async () => {
    console.log("User choice: ", deferredPrompt);

    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;

      if (outcome === "accepted") {
        context?.setIsInstalled(true);
      }
      setDeferredPrompt(null);
      setShowInstallPrompt(false);
    }
  };

  return (
    <InstallPwaWrapperProvider>
      <PasswordWrapperProvider>
        <ThemeProvider>
          <CssBaseline />
          <ApolloProvider client={client}>
            <AuthProvider>
              <Box>
                <Toaster />
                <NoSSR>
                  {getLayout(
                    <InstallPwaComponent
                      Component={Component}
                      pageProps={pageProps}
                      installPrompt={handleInstallClick}
                    />
                  )}
                </NoSSR>
              </Box>
            </AuthProvider>
          </ApolloProvider>
        </ThemeProvider>
      </PasswordWrapperProvider>
    </InstallPwaWrapperProvider>
  );
}
