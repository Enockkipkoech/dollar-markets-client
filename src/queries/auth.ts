import { gql } from "@apollo/client";

export const LOGIN_QUERY = gql`
  mutation Login($phone: String!) {
    login(input: { phone: $phone }) {
      message
    }
  }
`;

export const REGISTER_QUERY = gql`
  mutation Register($phone: String!) {
  register(input: { phone: $phone }) {
    message
  }
}
`;

export const VERIFY_0TP_QUERY = gql`
mutation Mutation( $otp: String!) {
  verifyLoginOtp(input: { otp: $otp }) {
    message
    token
  }
}
`;