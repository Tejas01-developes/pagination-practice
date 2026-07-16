"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("@fastify/cors"));
const formbody_1 = __importDefault(require("@fastify/formbody"));
const fastify_1 = __importDefault(require("fastify"));
const dbconnect_1 = __importDefault(require("./dbconnect"));
const mercurius_1 = __importDefault(require("mercurius"));
const routeschema_1 = require("./routeschema");
const resolver_1 = require("./resolver");
const app = (0, fastify_1.default)({ logger: true });
app.register(cors_1.default, {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
});
app.register(formbody_1.default);
app.register(mercurius_1.default, {
    resolvers: resolver_1.resolve,
    schema: routeschema_1.routeschema,
    graphiql: true
});
app.listen({ port: 4000 }, async () => {
    await dbconnect_1.default.connect();
    console.log("server startd on the port 4000");
});
//# sourceMappingURL=app.js.map