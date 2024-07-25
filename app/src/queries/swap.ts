import { gql } from "@apollo/client";

export const SWAP_TOKEN_INPUT = gql`
  mutation SwapToken($data: SwapTokenInput!) {
    swapTokens(data: $data) {
      msg
      status
    }
  }
`;
