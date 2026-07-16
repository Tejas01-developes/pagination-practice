import { gql } from "@apollo/client";

export const addfriend=gql`
mutation adddost($name:String!,$email:String!,$password:String!){
        addfriend(name:$name,email:$email,password:$password){
            success
            message
        }
    }
`


export const getfriends=gql`
query getlist($page:Int!,$limit:Int!){
    getfriends(page:$page,limit:$limit){
        friends{
        name
        email
        password
        }
        totalpage
        currentpage
    }
}
`