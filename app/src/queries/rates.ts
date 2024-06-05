import { gql } from "@apollo/client";

export const GET_RATE_CATEGORIES = gql`
  query rateCategories {
    rateCategories {
      id
      name
    }
  }
`;

export const GET_RATES_BY_CATEGORY = gql`
  query rateProviders($where: RateProviderWhereInput) {
    rateProviders(where: $where) {
      id
      icon
      name
      rates {
        buy
        sell
        monthlyChange
        fiat {
          name
          symbol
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

export const RATES_SUBSCRIPTION = gql`
  mutation SubscribeToPlan($data: SubscriptionInput) {
    subscribeToPlan(data: $data) {
      msg
      status
      token
      user {
        phone
        createdAt
        phoneVerified
        updatedAt
      }
    }
  }
`;

export const SUBSCRIPTION_PLAN = gql`
  query MySubscriptionPlans {
    mySubscriptionPlans {
      userId
      updatedAt
      package
      id
      endDate
      fiatTransaction {
        userId
        amount
        status
        isActive
        paymentLines {
          amount
        }
        phone
        createdAt
        updatedAt
      }
    }
  }
`;
