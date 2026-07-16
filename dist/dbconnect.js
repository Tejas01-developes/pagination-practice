"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
class db {
    dburl;
    constructor() {
        this.dburl = process.env.DB_URL;
    }
    async connect() {
        try {
            await mongoose_1.default.connect(this.dburl);
            console.log("db connected");
        }
        catch (err) {
            console.log("db connection failed");
        }
    }
}
exports.default = new db();
//# sourceMappingURL=dbconnect.js.map