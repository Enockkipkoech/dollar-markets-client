import { GraphQLClient } from 'graphql-request';


const endpoint = '/https://api.dollarapp.me/graphql'; 
const graphQLClient = new GraphQLClient(endpoint);

export const fetcher = (query: string, variables: any = {}) =>
  graphQLClient.request(query, variables);