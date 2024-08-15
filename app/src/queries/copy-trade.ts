import { gql } from "@apollo/client";

export interface IUser {
  firstName: string;
  lastName: string;
  photo: string;
  email: string;
  phone: string;
  pkAddress: string;
  username: string;
}

export interface ITradeGroup {
  id: string;
  unrealizedProfit: number;
  realizedProfit: number;
  totalInvestment: number;
  createdAt: string;
  updatedAt: string;
}

export interface IStrategy {
  id: string;
  createdAt: string;
  updatedAt: string;
  strategyId: string;
  traderId: string;
  name: string;
  description: string;
  averageReturn: number;
  riskLevel: number;
}

export interface IContact {
  id: string;
  traderId: string;
  email: string;
  twitter: string;
  linkedin: string;
  createdAt: string;
  updatedAt: string;
}

export interface IMonthlyPerformance {
  id: string;
  createdAt: string;
  updatedAt: string;
  month: string;
  percentage: number;
  performanceId: string;
  performance: {
    monthlyPerformance: {
      performance: {
        year: number;
      };
    };
  };
}

export interface IPerformanceHistory {
  id: string;
  createdAt: string;
  updatedAt: string;
  year: number;
  traderId: string;
  monthlyPerformance: IMonthlyPerformance[];
}

export interface ITrader {
  bio: string;
  averageReturn: number;
  createdAt: string;
  followers: number;
  id: string;
  name: string;
  platform: string;
  riskLevel: number;
  successRate: number;
  tradesCopied: number;
  tradingStyle: string;
  yearOfExperience: number;
  photo: string;
  strategies: IStrategy[];
  contact: IContact;
  performanceHistory: IPerformanceHistory[];
}

export interface ICopyTrade {
  amount: number;
  createdAt: string;
  id: string;
  leverage: number;
  period: string;
  status: string;
  tradeGroupId: string;
  trader: ITrader;
  user: IUser;
}

export interface IShiller {
  id?: string;
  name?: string;
  tradeCount?: string;
  pnlLoss?: string;
  pnlWin?: string;
  avgProfit?: string;
  maxProfit?: string;
  gross?: string;
  winCount?: string;
  lossCount?: string;
  winRate?: string;
  winPercentage?: string;
  avgVolume?: string;
  date?: string;
  createdAt?: string;
  updatedAt?: string;
  maxLoss?: string;
  avgLoss?: string;
}

export const COPY_TRADE_GROUP_QUERY = gql`
  query (
    $where: TradeGroupWhereInput
    $orderBy: TradeGroupOrderByInput
    $take: Int
    $skip: Int
  ) {
    tradeGroups(where: $where, orderBy: $orderBy, take: $take, skip: $skip) {
      id
      unrealizedProfit
      realizedProfit
      copyTrades {
        amount
        createdAt
        id
        leverage
        period
        status
        tradeGroupId
        trader {
          bio
          averageReturn
          createdAt
          followers
          id
          name
          platform
          riskLevel
          successRate
          tradesCopied
          tradingStyle
          yearOfExperience
          photo
        }
        user {
          firstName
          email
          lastName
          phone
          photo
          pkAddress
          username
        }
      }
      totalInvestment
      createdAt
      updatedAt
    }
  }
`;

export const COPY_TRADES_QUERY = gql`
  query TradeGroup {
    copyTrades {
      amount
      createdAt
      id
      leverage
      period
      status
      tradeGroupId
      trader {
        bio
        averageReturn
        createdAt
        followers
        id
        name
        platform
        riskLevel
        successRate
        tradesCopied
        tradingStyle
        yearOfExperience
        photo
      }
      user {
        firstName
        email
        lastName
        phone
        photo
        pkAddress
        username
      }
    }
  }
`;

export const TOP_TRADERS_QUERY = gql`
  query TopTraderQuery {
    traders {
      bio
      averageReturn
      createdAt
      followers
      id
      name
      platform
      riskLevel
      successRate
      tradesCopied
      tradingStyle
      yearOfExperience
      photo
      averageReturn
      strategies {
        id
        createdAt
        updatedAt
        strategyId
        traderId
        name
        description
        averageReturn
        riskLevel
      }
      contact {
        id
        traderId
        email
        twitter
        linkedin
        createdAt
        updatedAt
      }
      performanceHistory {
        id
        createdAt
        updatedAt
        year
        traderId
        monthlyPerformance {
          id
          createdAt
          updatedAt
          month
          percentage
          performanceId
          performance {
            monthlyPerformance {
              performance {
                year
              }
            }
          }
        }
      }
    }
  }
`;
