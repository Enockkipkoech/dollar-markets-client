import { gql } from "@apollo/client";

export const PAYMENT_METHODS_QUERY = gql`
  query PaymentMethods {
    paymentMethods {
      category
      countryId
      createdAt
      id
      isActive
      name
      updatedAt
    }
  }
`;
