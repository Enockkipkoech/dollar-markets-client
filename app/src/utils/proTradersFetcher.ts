import Cookies from "js-cookie";

const GRAPHQL_ENDPOINT = "https://api.dollarapp.me/graphql";

const getToken = () => {
  if (typeof window === "undefined") {
    // Server-side
    return Cookies.get("token") || "";
  } else {
    // Client-side
    return localStorage.getItem("token") || "";
  }
};

export const fetcher = async (query: string, variables = {}) => {
  const token = getToken(); // Retrieve the token based on environment

  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch data: ${response.statusText}`);
  }

  const { data, errors } = await response.json();

  if (errors) {
    throw new Error(`GraphQL errors: ${errors.map((err) => err.message).join(", ")}`);
  }

  return data;
};