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
  query RatesProvidersFiltered {
    rateProvidersFiltered {
      id
      icon
      name
      rates {
        buy
        sell
        currency {
          code
        }
        updatedAt
      }
    }
  }
`;

export const GET_RATE_PROVIDERS = gql`
  query RateProviders {
    rateProviders {
      name
      icon
      id
    }
  }
`;
