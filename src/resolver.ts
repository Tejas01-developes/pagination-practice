import { collection } from "./schema"

interface addfrndtype{
name:string;
email:string;
password:string;
}

interface paginationtype{
    page:number
    limit:number
}

export const resolve={
Mutation:{
    addfriend:async(_p:any,args:addfrndtype,_ctx:any)=>{
        const{name,email,password}=args
        await collection.create({name,email,password})
        return{
            success:true,
            message:"friend added"
        }
    }
},

Query:{
getfriends:async(_p:any,args:paginationtype,_ctx:any)=>{
const{page,limit}=args
const skip=(page - 1) * limit
const[friendlist,totalcount]=await Promise.all([
    collection.find().skip(skip).limit(limit).lean(),
    collection.countDocuments()
])

const totalpage=Math.ceil(totalcount/limit)
return {
   friends: friendlist,
    totalpage:totalpage,
    currentpage:page
}
}
}

}