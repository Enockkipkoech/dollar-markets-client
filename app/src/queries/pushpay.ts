import { gql } from "@apollo/client";

export const PAY_PUSH_MUTATION = gql`
  mutation payPushMutation($data: PushPayWhereInput!) {
    payPush(data: $data) {
      email
      link
      message
      token
      name
    }
  }
`;

export const PUSH_PAY_PULL_MUTATION = gql`
  mutation pushPayPullMutation($data: PushPayPullWhereInput!) {
    payPull(data: $data) {
      message
      link
      token
      name
      email
    }
  }
`;

export const PUSH_PAY_CLAIM_MUTATION = gql`
  mutation PushPayClaim($data: PushPayClaimWhereInput!) {
    pushPayClaim(data: $data) {
      message
    }
  }
`;
