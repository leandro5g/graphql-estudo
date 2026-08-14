import { ApolloServer, gql } from "apollo-server"

const typeDefs = gql`
  type User {
    id: String!
    name: String!
  }

  type Query {
    users: [User!]!
  }

  type Mutation {
    createUser(name: String!): User!
  }
`



interface User {
  id: string
  name: string
}
const users: User[] = []

const server = new ApolloServer({
  typeDefs,
  resolvers: {
    Query: {
      users: () => {
        return users
      }
    },
    Mutation: {
      createUser: (parent, args, ctx) => {
        console.log("🚀 ~ parent:", parent)
        console.log("🚀 ~ ctx:", ctx)
        console.log("🚀 ~ args:", args)
        const { name } = args
        const newUser = {
          id: String(users.length + 1),
          name
        }
        users.push(newUser)
        return newUser
      }
    }
  }
})

server.listen().then(({ url }) => {
  console.log(`Server ready at ${url}`)
})