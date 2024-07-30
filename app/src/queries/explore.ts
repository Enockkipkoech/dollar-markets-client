import { gql } from "@apollo/client";

/**
 * Returns the news for the Explore page.
 */
export const EXPLORE_NEWS_QUERY = gql`
  query ExploreNews {
    news {
      title
      description
      details
      imageUrl
      link
    }
  }
`;

export const EXPLORE_TOKENS_QUERY = gql`
  query ExploreTrendingTokens {
    trendingTokens {
      name
      symbol
      circulating_supply
      total_supply
      max_supply
      cmc_rank
      price
      volume_24h
      market_cap
      percent_change_1h
      percent_change_24h
      percent_change_7d
      percent_change_30d
    }
  }
`;

export const CRYPTO_WALLET = gql`
  query CryptoWallet {
    myCryptoWallet {
      address
      symbol
      decimals
      balance
      amountInUsd
      info {
        name
        symbol
        circulating_supply
        total_supply
        max_supply
        cmc_rank
        price
        volume_24h
        market_cap
        percent_change_1h
        percent_change_24h
        percent_change_7d
        percent_change_30d
      }
    }
  }
`;

export const WITHDRAW_CRYPTO = gql`
  mutation Mutation($data: WithdrawCryptoInput!) {
    withdrawCrypto(data: $data) {
      status
      msg
    }
  }
`;
