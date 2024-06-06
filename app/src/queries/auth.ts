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

export const AUTH_USER_QUERY = gql`
  mutation Mutation($data: AuthInput!) {
    authUser(data: $data) {
      status
      msg
      token
      user {
        id
        phone
        phoneVerified
        emailVerified
        emailVerified
        firstName
        lastName
        email
        createdAt
        photo
        updatedAt
        isActive
        Subscription {
          id
          package
          startDate
          endDate
          type
          isActive
        }
        username
      }
    }
  }
`;

export const AUTH_VERIFY_QUERY = gql`
  mutation AuthVerify($where: UserOtpInput!) {
    authVerify(where: $where) {
      token
      msg
      status
      user {
        id
        phone
        phoneVerified
        emailVerified
        emailVerified
        firstName
        lastName
        email
        createdAt
        photo
        updatedAt
        isActive
        Subscription {
          id
          package
          startDate
          endDate
          type
          isActive
        }
        username
      }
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

export const GET_CURRENT_USER_QUERY = gql`
  query GetCurrentUserQuery {
    currentUser {
      id
      phone
      phoneVerified
      emailVerified
      emailVerified
      firstName
      lastName
      email
      createdAt
      photo
      updatedAt
      isActive
      Subscription {
        id
        package
        startDate
        endDate
        type
        isActive
      }
      username
    }
  }
`;
