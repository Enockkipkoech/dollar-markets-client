import { gql } from "@apollo/client";

export const GET_RATE_CATEGORIES = gql`
  query RatesCategoryId {
    rateCategories {
      id
      name
    }
  }
`;

export const GET_RATES_BY_CATEGORY = gql`
  query RatesProvidersFiltered($rateCategoryId: String) {
    rateProvidersFiltered(rateCategoryId: $rateCategoryId) {
      id
      icon
      name
      rates {
        buy
        sell
        monthlyChange
        currency {
          code
        }
        updatedAt
      }
    }
  }
`;

export const GET_RATE_PROVIDERS = gql`
  query RatesProviders {
    rateProviders {
      name
      id
    }
  }
`;
export const GET_CRYPTO_RATES = gql`
  query RatesCountries {
    cryptoRates {
      id
      market
      percentageChange
      price
    }
  }
`;
