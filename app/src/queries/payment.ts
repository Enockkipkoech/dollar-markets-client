import { gql } from "@apollo/client";

export const GET_FIAT_WALLET_QUERY = gql`
  query PaymentsGetFiatWalletQuery {
    fiatWallet {
      id
      user {
        id
        firstName
        lastName
        phone
        phoneVerified
      }
      userId
      fiat {
        id
        symbol
        name
      }
      fiatId
      balance
      createdAt
      updatedAt
    }
  }
`;

export const TRANSACTION_QUERY = gql`
  query FiatTransactions(
    $where: FiatTransactionWhereInput
    $orderBy: FiatTransactionOrderByInput
    $take: Int
    $skip: Int
  ) {
    fiatTransactions(
      where: $where
      orderBy: $orderBy
      take: $take
      skip: $skip
    ) {
      id
      invoiceNumber
      user {
        id
        firstName
        lastName
        phone
        phoneVerified
      }
      userId
      fiat {
        id
        symbol
        name
      }
      amount
      fiatId
      status
      type
      narations
      isActive
      paymentSecureId
      paymentLines {
        id
        paidOn
        amount
        fiatTransactionId
        photo
      }
      phone
      createdAt
      updatedAt
    }
  }
`;

export const LOAD_WALLET_WITH_MPESA = gql`
  mutation PaymentsLoadWalletWithMpesaMutation(
    $input: GqlDepositFiatWalletInput
  ) {
    loadFiatWallet(input: $input) {
      message
    }
  }
`;

export const LOAD_WALLET_WITH_CARD = gql`
  mutation LoadFiatWalletWithCard($data: LoadFiatWalletWithCardInput!) {
    loadFiatWalletWithCard(data: $data) {
      status
      msg
      token
    }
  }
`;
