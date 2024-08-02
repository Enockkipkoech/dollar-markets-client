import AllowPasswordWrapper from "@/components/Wrapper/AllowPasswordWrapper";
import PasswordWrapperProvider, {
  usePasswordWrapper,
} from "@/components/hooks/usePasswordWrapper";
import "@/styles/globals.css";
import { NextComponentType } from "next";
import type { AppProps } from "next/app";

interface ProtectedComponentProps {
  Component: NextComponentType;
  pageProps: Record<string, any>;
}

function ProtectedComponent({ Component, pageProps }: ProtectedComponentProps) {
  const { isAllowed } = usePasswordWrapper();

  // return (
  //   <>{isAllowed ? <Component {...pageProps} /> : <AllowPasswordWrapper />}</>
  // );
  return (
   <Component {...pageProps} />
  );
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <PasswordWrapperProvider>
      <ProtectedComponent Component={Component} pageProps={pageProps} />
    </PasswordWrapperProvider>
  );
}
