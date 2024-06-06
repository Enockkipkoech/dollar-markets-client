import { gql } from "@apollo/client";

export const FEEDS_PLAN = gql`
  query Query {
    categories {
      id
      name
      posts {
        title
        author
        content
      }
    }
  }
`;
