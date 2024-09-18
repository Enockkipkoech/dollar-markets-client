// /pages/_app.js

import "@/styles/globals.css";
import { AppProps } from "next/app";
import { useEffect, useState, ReactElement, ReactNode } from "react";
import { useInstallWrapper } from "@/components/hooks/useInstallWrapper";
import { ThemeProvider } from "@/context/ThemeContext";
import CssBaseline from "@mui/material/CssBaseline";
import { Toaster } from "react-hot-toast";
// import NoSSR from "react-no-ssr";
import { Box } from "@mui/material";
import AllowInstallPwaWrapper from "@/components/Wrapper/AllowInstallPwaWrapper";
import PasswordWrapperProvider from "@/components/hooks/usePasswordWrapper";
import { AuthProvider } from "@/context/AuthProvider";
import { NextPage } from "next";
import InstallPwaWrapperProvider from "@/components/hooks/useInstallWrapper";
import { useRouter } from "next/router";
import { ApolloWrapper } from "@/apollo/ApolloWrapper";
import { LoadingProvider } from "@/context/LoadingProvider";
import Loading from "@/components/Loading/Loader";
import dynamic from "next/dynamic";
import { PriceProvider } from "@/context/PriceContext";
import Script from "next/script";
import { WalletProvider } from "@/context/WalletContext";

const MoonPayProvider = dynamic(
  () => import("@moonpay/moonpay-react").then((mod) => mod.MoonPayProvider),
  { ssr: false }
);

// Define Apollo Client setup
// // const httpLink = new HttpLink({ uri: "http://localhost:4000/graphql" });
// const httpLink = new HttpLink({ uri: "https://api.dollarapp.me/graphql" });

// const authLink = new ApolloLink((operation, forward) => {
//   const token = Cookies.get("token");
//   operation.setContext({
//     headers: {
//       authorization: token ? `Bearer ${token}` : "",
//     },
//   });
//   return forward(operation);
// });

// const client = new ApolloClient({
//   link: authLink.concat(httpLink),
//   cache: new InMemoryCache(),
// });

// Types for page and layout props
export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

// Component for PWA installation handling
function InstallPwaComponent({
  Component,
  pageProps,
  installPrompt,
  pwaInstance,
}) {
  const { isInstalled } = useInstallWrapper();

  return (
    <>
      {pwaInstance ? (
        <ProtectedComponent Component={Component} pageProps={pageProps} />
      ) : (
        <AllowInstallPwaWrapper installPrompt={installPrompt} />
      )}
    </>
  );
}

// Component for password protection handling
function ProtectedComponent({ Component, pageProps }) {
  // const { isAllowed } = usePasswordWrapper();

  // return (
  //   <>{isAllowed ? <Component {...pageProps} /> : <AllowPasswordWrapper />}</>
  // );

  return <Component {...pageProps} />;
}

// Main App component .
export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const router = useRouter();
  const getLayout = Component.getLayout ?? ((page) => page);

  let pwaInstance = null;

  if (typeof window !== "undefined") {
    const storedInstance = localStorage.getItem("PWA_INSTANCE");
    if (storedInstance) {
      try {
        pwaInstance = JSON.parse(storedInstance);
      } catch (error) {
        console.error("Error parsing localStorage item:", error);
      }
    }
  }

  const [isInstalled, setIsInstalled] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    // Function to check if service worker is controlling the page
    const checkServiceWorker = () => {
      if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
        setIsInstalled(true);
        localStorage.setItem("PWA_INSTANCE", JSON.stringify(true));
      } else {
        setIsInstalled(false);
        localStorage.setItem("PWA_INSTANCE", JSON.stringify(false));
      }
    };

    // Check service worker on component mount
    checkServiceWorker();

    // Event listener for when service worker becomes active
    navigator.serviceWorker?.addEventListener(
      "controllerchange",
      checkServiceWorker
    );

    return () => {
      // Clean up event listener
      navigator.serviceWorker?.removeEventListener(
        "controllerchange",
        checkServiceWorker
      );
    };
  }, []);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      // console.log("event", e);
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstalled(false);
      localStorage.setItem("PWA_INSTANCE", JSON.stringify(false));
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  useEffect(() => {
    const handleAppInstalled = (e) => {
      // console.log("App installed!", e);
      e.preventDefault();
      // Perform any actions you want when the app is installed
      // For example, send analytics data, update UI, etc.

      localStorage.setItem("PWA_INSTANCE", JSON.stringify(true));
      setIsInstalled(true); // Update installation state
    };

    window.addEventListener("appinstalled", handleAppInstalled);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;

      if (outcome === "accepted") {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
      setIsInstalled(false);
    }
  };

  return (
    <InstallPwaWrapperProvider
      isInstalled={isInstalled}
      setIsInstalled={setIsInstalled}
    >
      <PriceProvider>
        <PasswordWrapperProvider>
          <MoonPayProvider apiKey="pk_test_7Ycbc7J9gLs10CFBJA8MMxn0YxgRjh1e">
            <ThemeProvider>
              <CssBaseline />
              <ApolloWrapper>
                <LoadingProvider>
                  <Loading />
                  <AuthProvider>
                    <WalletProvider>
                      <Box>
                        <Toaster />
                        {/* <NoSSR> */}
                        {getLayout(
                          <ProtectedComponent
                            Component={Component}
                            pageProps={pageProps}
                          />
                        )}
                        {/* </NoSSR> */}
                      </Box>
                    </WalletProvider>
                  </AuthProvider>
                </LoadingProvider>
              </ApolloWrapper>
            </ThemeProvider>
          </MoonPayProvider>
        </PasswordWrapperProvider>
      </PriceProvider>
    </InstallPwaWrapperProvider>
  );
}
