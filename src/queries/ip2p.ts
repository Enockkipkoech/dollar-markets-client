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
        createdAt
        email
        emailVerified
        firstName
        id
        isActive
        lastName
        phone
        phoneVerified
        photo
        updatedAt
        username
      }
      advertiserId
      price
      fiat {
        id
        name
        symbol
        country {
          code
          dial
          name
          isActive
          updatedAt
        }
        countryId
        isActive
        createdAt
        updatedAt
      }
      fiatId
      coinId
      limit
      available
      side
      paymentMethods {
        id
        name
        category
        isActive
        createdAt
        updatedAt
        countryId
      }
      duration
      terms
      isActive
      createdAt
      updatedAt
      coin {
        id
        name
        symbol
        networkId
        network {
          id
          name
          symbol
          explorer
          nativeToken
          isActive
          createdAt
          updatedAt
        }
        status
        createdAt
        updatedAt
      }
    }
  }
`;
