import "@/styles/globals.css";
import type { AppProps } from "next/app";
import NoSSR from "react-no-ssr";
import { ReactElement, ReactNode } from "react";
import { NextPage } from "next";
import { Box } from "@mui/material";
import {
  ApolloProvider,
  ApolloClient,
  InMemoryCache,
  HttpLink,
  ApolloLink,
  split
} from "@apollo/client";
import { getMainDefinition } from "@apollo/client/utilities";
import { Toaster } from "react-hot-toast";
// const token = Cookies.get("token");

// Define your different HttpLinks
const httpLink = new HttpLink({
  uri: "https://api.dollarapp.me/graphql"
});

// const httpLinkRates = new HttpLink({
//   uri: "https://9924-41-72-200-174.ngrok-free.app/api/rates/graphql"
// });
// const httpLinkPayments = new HttpLink({
//   uri: "https://api.dollarapp.me/payments/graphql",
// });

// const httpLinkIp2p = new HttpLink({
//   uri: "https://56c0-102-213-93-35.ngrok-free.app/graphql",
// });

// const httpLinkExplore = new HttpLink({
//   uri: "https://api.dollarapp.me/explore/graphql",
// });

// Auth link to add the token to headers
const authLink = new ApolloLink((operation, forward) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  operation.setContext({
    headers: {
      authorization: token ? `Bearer ${token}` : ""
    }
  });
  return forward(operation);
});

// Function to decide which link to use based on the operation name
// const link = split(
//   ({ query }) => {
//     const { kind, name } = getMainDefinition(query);
//     if (kind === "OperationDefinition" && name) {
//       const operationName = name.value;
//       if (operationName.startsWith("Users")) {
//         return true; // Use httpLinkUsers
//       } else if (operationName.startsWith("Rate")) {
//         return false; // Continue to the next split
//       } else if (operationName.startsWith("Payments")) {
//         return false; // Continue to the next split
//       } else if (operationName.startsWith("Ip2p")) {
//         return false; // Continue to the next split
//       } else if (operationName.startsWith("Explore")) {
//         return false; // Continue to the next split
//       }
//     }
//     return false; // Continue to the next split if no match
//   },
//   authLink.concat(httpLinkUsers), // Link for Users
//   split(
//     ({ query }) => {
//       const { kind, name } = getMainDefinition(query);
//       if (kind === "OperationDefinition" && name) {
//         const operationName = name.value;
//         if (operationName.startsWith("Users")) {
//           return false; // Use httpLinkUsers
//         } else if (operationName.startsWith("Rate")) {
//           return false; // Continue to the next split
//         } else if (operationName.startsWith("Payments")) {
//           return false; // Continue to the next split
//         } else if (operationName.startsWith("Ip2p")) {
//           return false; // Continue to the next split
//         } else if (operationName.startsWith("Explore")) {
//           return true; // Continue to the next split
//         }
//       }
//       return false;
//     },
//     authLink.concat(httpLinkExplore), // Link for Explore

//     split(
//       ({ query }) => {
//         const { kind, name } = getMainDefinition(query);
//         if (kind === "OperationDefinition" && name) {
//           const operationName = name.value;
//           if (operationName.startsWith("Users")) {
//             return false; // Use httpLinkUsers
//           } else if (operationName.startsWith("Rate")) {
//             return true; // Continue to the next split
//           } else if (operationName.startsWith("Payments")) {
//             return false; // Continue to the next split
//           } else if (operationName.startsWith("Ip2p")) {
//             return false; // Continue to the next split
//           } else if (operationName.startsWith("Explore")) {
//             return false; // Continue to the next split
//           }
//         }
//         return false; // Continue to the next split if no match
//       },
//       authLink.concat(httpLinkRates),
//       split(
//         ({ query }) => {
//           const { kind, name } = getMainDefinition(query);
//           if (kind === "OperationDefinition" && name) {
//             const operationName = name.value;
//             if (operationName.startsWith("Users")) {
//               return false; // Use httpLinkUsers
//             } else if (operationName.startsWith("Rate")) {
//               return false; // Continue to the next split
//             } else if (operationName.startsWith("Payments")) {
//               return false; // Continue to the next split
//             } else if (operationName.startsWith("Ip2p")) {
//               return true; // Continue to the next split
//             } else if (operationName.startsWith("Explore")) {
//               return false; // Continue to the next split
//             }
//           }
//           return false; // Continue to the next split if no match
//         },
//         authLink.concat(httpLinkIp2p), // Link for Rates
//         authLink.concat(httpLinkPayments) // Link for Payments (fallback)
//       ) // Link for Rates
//     )
//   )
// );

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache()
});

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);
  return (
    <>
      <ApolloProvider client={client}>
        <Box>
          <Toaster />
          <NoSSR>{getLayout(<Component {...pageProps} />)}</NoSSR>
        </Box>
      </ApolloProvider>
    </>
  );
}
