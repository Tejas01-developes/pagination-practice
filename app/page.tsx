"use client"


import { useLazyQuery, useMutation, useQuery } from '@apollo/client/react'
import { useForm } from 'react-hook-form'
import {addfriend, getfriends} from './resolver'
import { useState } from 'react'
interface addtype{
  name:string
  email:string
  password:string
}
interface returntype{
  addfrnd:{
  success:boolean,
  message:string
}
}
interface gettype{
  name:string;
  email:string;
  password:string;
}

interface listtype{
  getfriends:{
  friends:gettype[];
  totalpage:number;
  currentpage:number;
}
}
const Page = () => {
    const [add]=useMutation<returntype>(addfriend)
    const{register,handleSubmit,formState:{errors}}=useForm<addtype>()
    // const[gett]=useLazyQuery<listtype>(getfriends)
    const[page,setpage]=useState(1)
    const limit=2
    const{data,loading,error}=useQuery<listtype>(getfriends,{
      variables:{
        page,
        limit
      }
      // keepPreviousData:true
    })



    if(loading){
    return <h1>Loading..........</h1>
    }

    if(error){
      return console.log(error.message)
    }

const totalpage=data?.getfriends.totalpage || 0
const pageno=Array.from({length:totalpage},(_,i)=> i+1)

const response=async(data:addtype)=>{
  const adddost=await add({
    variables:{
      name:data.name,
      email:data.email,
    password:data.password
    }
  })
  if(adddost.data?.addfrnd.success){
    return alert(adddost.data?.addfrnd.message)
  }
}

// const listresp=async()=>{
//   await gett()
// }



  return (
    <div>
      <div>

      
      <form onSubmit={handleSubmit(response)} >
      <input type="text" placeholder='Name' {...register("name",{required:"Filll the name"})} />
      <input type="text" placeholder='Email' {...register("email",{required:"Filll the name"})}/>
      <input type="password" placeholder='Password' {...register("password",{required:"Filll the name"})} />
      <button type='submit'>Add friend</button>
      </form>
      </div> <br />


<div>
  {/* <button onClick={listresp}><h1>Get list</h1></button> <br /><br /> */}

{data?.getfriends?.friends.map((i:gettype)=>(
<div key={i.email}>
{i.name} <br />
{i.email} <br />
{i.password} <br /> <br /> <br />
</div>
))}

<div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>

<button disabled={page === 1} onClick={()=>setpage(page - 1)}>Prev</button>

{pageno.map(num=>(
  <button key={num} disabled={page === num} onClick={()=>setpage(num)} style={{ fontWeight: page === num ? 'bold' : 'normal' }}>
{num}
  </button>
))}
<button disabled={page === totalpage || totalpage === 0} onClick={()=>setpage(page + 1)}>Next</button>

</div>

</div>



    </div>






  )
}

export default Page
