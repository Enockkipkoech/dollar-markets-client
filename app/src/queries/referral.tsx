import { gql } from "@apollo/client";

export const REFERRAL_LINK = gql`
  mutation CreateReferral($data: ReferralInput!) {
    createReferral(data: $data) {
      userId
      link
    }
  }
`;
