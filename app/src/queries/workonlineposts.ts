import { gql } from "@apollo/client";

export const GET_POSTS = gql`
  query Posts(
    $where: PostWhereInput
    $take: Int
    $skip: Int
    $orderBy: PostOrderByInput
  ) {
    posts(where: $where, take: $take, skip: $skip, orderBy: $orderBy) {
      id
      author
      title
      summary
      link
      image
      status
      postSourceId
      createdAt
      updatedAt
    }
  }
`;
