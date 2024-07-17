import { gql } from "@apollo/client";

export const ADVERTSIMENTS__QUERY = gql`
  query Ip2pAdvertisements {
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
      isApproved
    }
  }
`;

export const CREATE_AD_MUTATION = gql`
  mutation CreateAd($data: AdCreateInput!) {
    createAd(data: $data) {
      id
      advertiser {
        id
        firstName
        lastName
      }
      advertiserId
      price
      fiat {
        id
      }
      fiatId
      coin {
        id
      }
      coinId
      limit
      available
      side
      paymentMethods {
        id
      }
      duration
      terms
      isActive
      createdAt
      updatedAt
      isApproved
    }
  }
`;

export const UPDATE_AD_MUTATION = gql`
  mutation UpdateAd($where: AdWhereUniqueInput!, $data: AdUpdateInput) {
    updateAd(where: $where, data: $data) {
      id
      advertiser {
        id
      }
      advertiserId
      price
      fiat {
        id
      }
      fiatId
      coin {
        id
      }
      coinId
      limit
      available
      side
      paymentMethods {
        id
      }
      duration
      terms
      isActive
      createdAt
      updatedAt
      isApproved
    }
  }
`;
