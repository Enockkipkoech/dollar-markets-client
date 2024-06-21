import { gql } from "@apollo/client";

export const GET_LATEST_NEWS = gql`
  query GetNews {
    news {
      title
      description
      imageUrl
      link
      date
    }
  }
`;
