import { gql } from "@apollo/client";

export const CRYPTO_TRANSACTIONS_QUERY = gql`
  query CryptoTransactions($where: CryptoTransactionWhereInput) {
    cryptoTransactions(where: $where) {
      from
      to
      createdAt
      fee
      gas
      gasPrice
      gasUsed
      hash
      id
      methodId
      status
      timeStamp
      tokenAddress
      tokenSymbol
      transactionIndex
      txreceipt_status
      type
      updatedAt
      value
      userId
    }
  }
`;

export const CRYPTO_RECEIPT_QUERY = gql`
  query CryptoTransaction($where: CryptoTransactionWhereUniqueInput!) {
    cryptoTransaction(where: $where) {
      from
      id
      to
      userId
      confirmations
      blockNumber
      createdAt
      fee
      hash
      methodId
      status
      timeStamp
      tokenAddress
      tokenSymbol
      transactionIndex
      txreceipt_status
      type
      updatedAt
      value
    }
  }
`;
