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

export interface ITrader {
  bio: string;
  averageReturn: number;
  createdAt: string;
  followers: number;
  id: string;
  name: string;
  platform: string;
  riskLevel: string;
  successRate: number;
  tradesCopied: number;
  tradingStyle: string;
  yearOfExperience: number;
  photo: string;
  type: string;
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
