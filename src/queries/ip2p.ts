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
export const ADVERTSIMENTS__QUERY = gql`
  query Advertisements {
    ads {
      id
      advertiser {
        id
        phone
        phoneVerified
        email
        lastName
        firstName
        photo
        username
        isActive
        createdAt
        updatedAt
      }
      advertiserId
      price
      fiat {
        id
        name
        symbol
        countryId
        isActive
        createdAt
        updatedAt
      }
      limit
      available
      side
      paymentMethods {
        id
        name
        category
        countryId
        isActive
        createdAt
        updatedAt
      }
      duration
      terms
      isActive
      createdAt
      updatedAt
    }
  }
`;
