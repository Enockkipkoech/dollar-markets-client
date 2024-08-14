import { gql } from "@apollo/client";

export const PAY_PUSH_MUTATION = gql`
  mutation payPushMutation($data: PushPayWhereInput!) {
    payPush(data: $data) {
      email
      link
      message
      token
    }
  }
`;
