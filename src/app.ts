import fastifyCors from '@fastify/cors';
import fastifyFormbody from '@fastify/formbody';
import fastify from 'fastify';
import dbconnect from './dbconnect';
import mercurius from 'mercurius';
import { routeschema } from './routeschema';
import { resolve } from './resolver';


const app=fastify({logger:true});

app.register(fastifyCors,{
    origin:"http://localhost:3000",
    methods:["GET","POST","PUT","DELETE","OPTIONS"],
    allowedHeaders:["Content-Type","Authorization"],
    credentials:true,
})
app.register(fastifyFormbody)
app.register(mercurius,{
    resolvers:resolve,
    schema:routeschema,
    graphiql:true
})

app.listen({port:4000},async()=>{
    await dbconnect.connect()
    console.log("server startd on the port 4000")
})