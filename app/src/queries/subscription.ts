import { gql } from "@apollo/client";

export const FEEDS_PLAN = gql`

query Categories {
  categories{
    id
    name
    updatedAt
    createdAt
    posts {
      content
      link
      status
      title
      topics
      summary
      media {
        name
        type
        url
      }
      tags {
        tagId
       
      }
      author
      updatedAt
      slug
    }
  }
}

`;


// query Query {
//   categories {
//     id
//     name
//     posts {
//       title
//       author
//       content
//     }
//   }
// }