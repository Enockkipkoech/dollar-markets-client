import axios from "axios";
import { CountryType } from "./countries";

export const getCountries = async (
  where?: object,
  orderBy?: object
): Promise<Array<CountryType> | []> => {
  try {
    const response = await axios.post(
      "https://api.dollarapp.me/graphql",
      {
        query: `
          query GetCountries($where: CountryWhereInput, $orderBy: CountryOrderByInput) {
            countries(where: $where, orderBy: $orderBy) {
              id
              name
              code
              dial
              currency
              flag
              isActive
              createdAt
              updatedAt
            }
          }
        `,
        variables: {
          where,
          orderBy,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return response?.data?.data?.countries.map((country: any) => ({
      id: country.id,
      country_code: country.code,
      country: country.name,
      dial: country.dial,
      code: country.currency,
      url: country.flag,
    }));
  } catch (error) {
    console.error("Error fetching countries:", error);
    return [];
  }
};
