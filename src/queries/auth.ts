import { gql } from "@apollo/client";

export const LOGIN_QUERY = gql`
  mutation Login($phone: Int!) {
    login(phone: $phone) {
      msg
    }
  }
`;

export const REGISTER_QUERY = gql`
  mutation Register($input: RegisterPayload) {
  register(input: $input) {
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