import { gql } from "@apollo/client";

export interface IUser {
  firstName: string;
  lastName: string;
  photo: string;
}

export interface ITrader {
  name: string;
  followers: number;
  averageReturn: number;
  platform: string;
  successRate: number;
  tradesCopied: number;
  bio: string;
}

export interface ICopyTrade {
  id: string;
  amount: number;
  leverage: number;
  period: string;
  status: string;
  trader: ITrader;
  user: IUser;
}

export const COPY_TRADES_QUERY = gql`
  query CopyTrades($where: CopyTradeWhereInput) {
    copyTrades(where: $where) {
      amount
      id
      leverage
      period
      status
      trader {
        name
        followers
        averageReturn
        platform
        successRate
        tradesCopied
        bio
      }
      user {
        firstName
        lastName
        photo
      }
    }
  }
`;
