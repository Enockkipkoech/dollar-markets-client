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

export const VERIFY_CODE_QUERY = gql`
  mutation Login($otp: Int!) {
    login(otp: $otp) {
      token
      msg
    }
  }
`;