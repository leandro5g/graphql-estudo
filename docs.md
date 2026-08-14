GraphQl substitui o padrão rest convencional. Pode ser usado com qualquer linguagem.
Temos varias ferramentas para criar um servidor graphql. Porem, o apollo server é a mais comum e utilizada.
Ele traz todas as ferramentas que precisamos usar.

Para inicializar o graphQL, temos algumas informações obrigatórias.

typeDefs -> Definição de tipos, elas são nossas rotas. Dividimos as operações de leitura e escrita (query e mutation)

ex: Query

  type Query {
    hello: String
  }

  httpRest: http://localhost/hellou -> string

  resolvers são iguais aos controllers.

  GraphQl resolve 2 problemas cruciais

  Under fetching
  - Rota HTTP que retorna dados de menos. Nao retorna todos os dados. Uma listagem de posts, 
    preciso fazer outra chamada para os comentários.

  Over fetching
  - Rota HTTP que retorna muitos dados, as vezes nao sendo necessario. Retorna mais dados do que precisamos.


  // Schema Firts approach

  -> antes eu preciso mecher no schema e depois vou no codigo fazer os resolvers.

  // Code Firts
  -> O nosso schema é criado de forma automatica baseado no nosso código.