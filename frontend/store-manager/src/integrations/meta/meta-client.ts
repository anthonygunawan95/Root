import { ApolloClient, InMemoryCache } from '@apollo/client';
import { RestLink } from 'apollo-link-rest';

const GRAPH_VERSION = 'v24.0'
const FB_GRAPH_API= 'https://graph.facebook.com'

const restLink = new RestLink({
    uri: `${FB_GRAPH_API}/${GRAPH_VERSION}`
})

export const metaClient = new ApolloClient({
  link: restLink,
  cache: new InMemoryCache({
    typePolicies: {
      MetaAccount: { keyFields: ['username'] },
      MetaMedia: { keyFields: ['id'] },
    },
  })
})
