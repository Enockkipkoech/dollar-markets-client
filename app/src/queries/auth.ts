import { gql } from "@apollo/client";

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
        userType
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

export const UPDATE_USER_QUERY = gql`
  mutation UpdateUserProfile($input: UserUpdateInput!) {
    updateProfile(data: $input) {
      id
      phone
      phoneVerified
      emailVerified
      emailVerified
      firstName
      lastName
      email
      userType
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
      userType
      createdAt
      photo
      updatedAt
      pkAddress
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
      referralLink
      referral {
        referrerId
      }
    }
  }
`;
