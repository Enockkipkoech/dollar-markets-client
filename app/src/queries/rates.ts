import { gql } from "@apollo/client";

export const GET_RATE_CATEGORIES = gql`
  query RateCategories {
    rateCategories {
      name
      description
      id
      updatedAt
      isActive
    }
  }
`;

export const GET_RATES_BY_COUNTRY_CATEGORY = gql`
  query RateProviders($where: RateProviderWhereInput) {
    rateProviders(where: $where) {
      country
      createdAt
      icon
      id
      isActive
      name
      updatedAt
      rateCategory {
        name
        updatedAt
        isActive
        id
        icon
        description
        createdAt
      }
      rates {
        buy
        sell
        updatedAt
        monthlyChange
        id
        datePosted
        createdAt
      }
    }
  }
`;

export const GET_RATES_BY_CATEGORY = gql`
  query RateCategories($where: RateCategoryWhereInput) {
    rateCategories(where: $where) {
      name
      rateProviders {
        name
        icon
        country
        rates {
          buy
          sell
          updatedAt
          id
          datePosted
          createdAt
        }
        createdAt
        id
        isActive
        updatedAt
      }
    }
  }
`;

export const GET_RATE_PROVIDERS = gql`
  query GetRateProviders {
    rateProviders {
      id
      name
      country
      rateCategory {
        id
        name
      }
      rates {
        id
        buy
        sell
        fiat {
          name
          symbol
        }
      }
      icon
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

export const CURRENCY_RATES_CONVERTER = gql`
  query CurrencyRate($input: CurrencyRateInput) {
    currencyRate(input: $input) {
      data {
        code
        value
      }
      meta {
        last_updated_at
      }
    }
  }
`;

export const CRYPTO_RATES_CONVERTER = gql`
  query CryptoRate($input: CryptoRateInput) {
    cryptoRate(input: $input) {
      meta {
        last_updated_at
      }
      data {
        BTC {
          value
        }
        ETH {
          value
        }
        BNB {
          value
        }
        SOL {
          value
        }
      }
    }
  }
`;

export const Rates_Cat = gql`
  query rateCategories($where: RateCategoryWhereInput) {
    rateCategories(where: $where) {
      name
      id
      rateProviders {
        country
        icon
        id
        name
        updatedAt
        rates {
          buy
          monthlyChange
          sell
          updatedAt
          fiat {
            id
            symbol
          }
        }
      }
    }
  }
`;

export const GET_COUNTRIES = gql`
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
`;
