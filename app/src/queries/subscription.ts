import { gql } from '@apollo/client'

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

export const SINGLE_FEED= gql`
query Category($where: CategoryWhereUniqueInput) {
  category(where: $where) {
    id
    name
    posts {
      id
      title
      content
      summary
      slug
      media {
        name
        type
        url
      }
      link
      author
      status
      createdAt
      updatedAt     
      topics
    }
    isActive
    createdAt
    updatedAt
  }
}
`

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
