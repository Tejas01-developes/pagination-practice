"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolve = void 0;
const schema_1 = require("./schema");
exports.resolve = {
    Mutation: {
        addfriend: async (_p, args, _ctx) => {
            const { name, email, password } = args;
            await schema_1.collection.create({ name, email, password });
            return {
                success: true,
                message: "friend added"
            };
        }
    },
    Query: {
        getfriends: async (_p, args, _ctx) => {
            const { page, limit } = args;
            const skip = (page - 1) * limit;
            const [friendlist, totalcount] = await Promise.all([
                schema_1.collection.find().skip(skip).limit(limit).lean(),
                schema_1.collection.countDocuments()
            ]);
            const totalpage = Math.ceil(totalcount / limit);
            return {
                friends: friendlist,
                totalpage: totalpage,
                currentpage: page
            };
        }
    }
};
//# sourceMappingURL=resolver.js.map