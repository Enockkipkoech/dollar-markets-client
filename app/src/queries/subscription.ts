import { gql } from "@apollo/client";

// export const FEEDS_PLAN = gql`
//   query Query {
//     categories {
//       id
//       name
//       posts {
//         title
//         author
//         content
//       }
//     }
//   }
// `;

export const FEEDS_PLAN = gql`
  query Categories {
    categories {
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
        author
        updatedAt
        slug
      }
    }
  }
`