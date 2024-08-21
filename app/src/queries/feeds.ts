import { gql } from "@apollo/client";

export const FETCH_FEED = gql`
  query Feeds($take: Int, $skip: Int, $orderBy: FeedOrderByInput) {
    feeds(take: $take, skip: $skip, orderBy: $orderBy) {
      id
      title
      photo
      content
      creator
      owner
      categoryId
      photo
      reactions {
        id
        type
        userId
        type
        createdAt
        updatedAt
      }
      comments {
        id
        userId
        content
        createdAt
        updatedAt
        feedId
      }
      reactions {
        feedId
        user {
          id
          phone
          email
          firstName
          lastName
          isActive
        }
        type
      }
      createdAt
      updatedAt
    }
  }
`;

export const FEEDS_REACTION = gql`
  mutation Mutation($data: FeedReactInput!) {
    reactToFeed(data: $data) {
      id
      title
    }
  }
`;

export const MESSAGE_FEEDBACK = gql`
  mutation Mutation($data: FeedCommentInput!) {
    commentFeed(data: $data) {
      id
      title
      comments {
        content
        id
        userId
      }
    }
  }
`;
