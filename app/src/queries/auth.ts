import { gql } from "@apollo/client";

export const LOGIN_QUERY = gql`
  mutation UsersLogin($phone: String!) {
    login(data: { phone: $phone }) {
      msg
    }
  }
`;

export const REGISTER_QUERY = gql`
  mutation UsersRegister($phone: String!) {
    register(data: { phone: $phone }) {
      msg
    }
  }
`;

export const VERIFY_0TP_QUERY = gql`
  mutation UsersMutation($otp: String!) {
    loginVerify(where: { token: $otp }) {
      msg
      token
    }
  }
`;

export const UPDATE_USER_QUERY = gql`
  mutation UpdateUserProfile($input: UserInput) {
    updateUserProfile(data: $input) {
      message
    }
  }
`;
