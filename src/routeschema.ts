export const routeschema=`
type resptype{
    success:Boolean
    message:String
}
type frndstype{
name:String
email:String
password:String
}

type paginationtype{
    friends:[frndstype!]!
    totalpage:Int!
    currentpage:Int!
}


type Mutation{
    addfriend(name:String!,email:String!,password:String!):resptype
}

type Query{
    getfriends(page:Int!,limit:Int!):paginationtype!
}
`