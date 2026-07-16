interface addfrndtype {
    name: string;
    email: string;
    password: string;
}
interface paginationtype {
    page: number;
    limit: number;
}
export declare const resolve: {
    Mutation: {
        addfriend: (_p: any, args: addfrndtype, _ctx: any) => Promise<{
            success: boolean;
            message: string;
        }>;
    };
    Query: {
        getfriends: (_p: any, args: paginationtype, _ctx: any) => Promise<{
            friends: ({
                name: string;
                email: string;
                password: string;
            } & {
                _id: import("mongoose").Types.ObjectId;
            } & {
                __v: number;
            } & Required<{
                _id: import("mongoose").Types.ObjectId;
            }>)[];
            totalpage: number;
            currentpage: number;
        }>;
    };
};
export {};
//# sourceMappingURL=resolver.d.ts.map