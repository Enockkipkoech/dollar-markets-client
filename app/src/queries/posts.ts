import { gql } from "@apollo/client";

export const GET_POSTS = gql`
query Posts {
  news {
    description
    details
    imageUrl
    link
    title
  }
}
`