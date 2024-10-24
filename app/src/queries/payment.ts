import { gql } from "@apollo/client";

export const GET_FIAT_WALLET_QUERY = gql`
  query GetFiatWallet {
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

export const WALLET_BALANCE = gql`
  query FiatWallet {
    fiatWallet {
      id
      userId
      fiatId
      balance
      createdAt
      updatedAt
    }
  }
`;

export const FIAT_TRANSACTION_QUERY = gql`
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
      direction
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
      transactionInfo 
    }
  }
`;

export const LOAD_WALLET_WITH_MPESA = gql`
  mutation LoadWalletWithMpesa($data: LoadFiatWalletMpesaInput!) {
    loadFiatWalletWithMpesa(data: $data) {
      status
      msg
    }
  }
`;

export const LOAD_WALLET_WITH_CARD = gql`
  mutation LoadFiatWalletWithCard($data: LoadFiatWalletWithCardInput!) {
    loadFiatWalletWithCard(data: $data) {
      status
      msg
      token
      user {
        id
        phone
        firstName
        lastName
        email
      }
    }
  }
`;

export const FIAT_WALLET_SEND_MONEY = gql`
  mutation FiatWalletSendMoney($data: FiatWalletSendMoneyInput!) {
    fiatWalletSendMoney(data: $data) {
      msg
      status
    }
  }
`;

export const COPY_THE_TRADER_MUTATION = gql`
  mutation ($data: CopyTradeWhereInput!) {
    copyTheTrader(data: $data) {
      message
      # copyTrade {
      #   id
      #   amount
      #   leverage
      #   period
      #   status
      #   traderId
      #   TradeGroup {
      #     id
      #     unrealizedProfit
      #     realizedProfit
      #     totalInvestment
      #     createdAt
      #     updatedAt
      #   }
      #   userId
      #   createdAt
      #   updatedAt
      #   tradeGroupId
      #   user {
      #     id
      #     phone
      #     phoneVerified
      #     email
      #     emailVerified
      #     firstName
      #     lastName
      #     pkAddress
      #   }
      # }
    }
  }
`;

export const SHILLER_QUERY = gql`
  query ShillerQuery($take: Int, $skip: Int, $where: ShillWhereOrderByInput) {
    shillers(take: $take, skip: $skip, where: $where) {
      id
      name
      tradeCount
      pnlLoss
      pnlWin
      avgProfit
      avgLoss
      maxProfit
      maxLoss
      gross
      winCount
      lossCount
      winRate
      winPercentage
      avgVolume
      date
      createdAt
      updatedAt
    }
  }
`;

// V1 version of loading the wallet with mobile money
export const USER_REQUEST_ON_FIAT_WALLET = gql`
  mutation UserRequestOnFiatWallet($data: WalletLoadWhereInput!) {
    userRequestOnFiatWallet(data: $data) {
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

export const CASHEIR_MARK_AS_COMPLETED = gql`
  mutation AdminMarkFiatWalletRequestAsCompleted(
    $data: CompleteWalletLoadWhereInput!
  ) {
    adminMarkFiatWalletRequestAsCompleted(data: $data) {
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

export const GET_FIAT_TRANSACTION = gql`
  query QueryFiatTransaction($data: GetFiatTransaction!) {
    getFiatTransaction(data: $data) {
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
