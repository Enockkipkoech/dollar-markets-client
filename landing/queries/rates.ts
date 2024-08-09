import { gql } from "@apollo/client";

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
