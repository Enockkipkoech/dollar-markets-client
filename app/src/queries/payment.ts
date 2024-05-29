import { gql } from "@apollo/client";

export const GET_FIAT_WALLET_QUERY = gql`
  query PaymentsGetFiatWalletQuery {
    fiatWallet {
      id
      balance
      status
      userId
      isActive
      createdAt
      updatedAt
    }
  }
`;

export const TRANSACTION_QUERY = gql`
  query PaymentsTransactions(
    $skip: Int
    $take: Int
    $filter: GqlTransactionFilterInput
  ) {
    transactions(skip: $skip, take: $take, filter: $filter) {
      id
      amount
      invoiceNumber
      status
      updatedAt
      type
      currency {
        id
        name
        code
        createdAt
        isActive
        countryId
      }
      user {
        id
        email
        phone
        firstName
        lastName
      }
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
  mutation PaymentsLoadWalletWithCardMutation(
    $input: GqlDepositFiatWalletWithCardInput
  ) {
    loadFiatWalletWithCard(input: $input) {
      message
      paymentUrl
    }
  }
`;
