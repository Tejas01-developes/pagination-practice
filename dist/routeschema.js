"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routeschema = void 0;
exports.routeschema = `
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
`;
//# sourceMappingURL=routeschema.js.map