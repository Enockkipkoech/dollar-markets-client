import { gql } from "@apollo/client";

export const PAYMENT_METHODS_QUERY = gql`
  query Ip2pMethods {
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

export const GET_SINGLE_AD = gql`
  query Ip2pAdvertisementsSingle($where: AdWhereUniqueInput!) {
    ad(where: $where) {
      advertiser {
        id
        phone
        phoneVerified
        email
        emailVerified
        firstName
        lastName
        photo
        username
        isActive
        createdAt
        updatedAt
      }
      advertiserId
      available
      coin {
        createdAt
        id
        name
        status
        symbol
        updatedAt
      }
      duration
      coinId
      createdAt
      fiat {
        id
        name
        symbol
        country {
          id
          name
          code
          dial
          isActive
          createdAt
          updatedAt
        }
        countryId
        isActive
        createdAt
        updatedAt
      }
      fiatId
      id
      isActive
      limit
      paymentMethods {
        id
        name
        category
        countryId
        isActive
        createdAt
        updatedAt
      }
      price
      side
      terms
      updatedAt
    }
  }
`;

export const GET_COINS = gql`
  query Ip2pAdvertisementsGetCoins {
    coins {
      id
      name
      symbol
      networkId
      network {
        id
      }
      status
      createdAt
      updatedAt
    }
  }
`;

export const CREATE_TRANSACTION_MUTATION = gql`
  mutation Ip2pCreateTransaction($data: TransactionCreateInput) {
    createTransaction(data: $data) {
      message
      success
      transaction {
        id
        invoiceNumber
        paymentSecureId
        phone
        type
        receiver {
          id
        }
        receiverId
        receiverAddress
        amount
        amountReceived
        quantity
        fiat {
          id
        }
        fiatId
        coin {
          id
        }
        coinId
        paymentMethod {
          id
        }
        paymentMethodId
        status
        paymentUrl
        note
        createdAt
        updatedAt
        ad {
          id
        }
      }
    }
  }
`;

export const GET_TRANSACTION = gql`
  query Ip2pTransaction($where: TransactionWhereUniqueInput) {
    transaction(where: $where) {
      id
      invoiceNumber
      paymentSecureId
      phone
      type
      receiver {
        id
      }
      receiverId
      receiverAddress
      amount
      amountReceived
      fiat {
        id
      }
      fiatId
      coin {
        id
      }
      coinId
      paymentMethod {
        id
      }
      paymentMethodId
      status
      paymentUrl
      note
      createdAt
      updatedAt
    }
  }
`;

export const NOTIFY_TRANSACTION = gql`
  mutation Mutation($where: TransactionWhereUniqueInput) {
    notifyTransaction(where: $where) {
      id
      invoiceNumber
      paymentSecureId
      phone
      type
      adId
      receiver {
        id
        firstName
        lastName
      }
      receiverId
      receiverAddress
      amount
      amountReceived
      quantity
      fiat {
        id
      }
      fiatId
      coin {
        id
      }
      coinId
      paymentMethod {
        id
        name
      }
      paymentMethodId
      status
      paymentUrl
      note
      createdAt
      updatedAt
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

export const GET_FIAT_DATA = gql`
  query Fiats {
    fiats {
      id
      name
      symbol
      country {
        id
      }
      countryId
      isActive
      createdAt
      updatedAt
      ads {
        id
      }
    }
  }
`;
