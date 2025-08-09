"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const utils_1 = require("../utils");
class UserService {
    constructor() {
        this.users = new Map();
    }
    createUser(request) {
        if (!utils_1.ValidationUtils.isValidUserName(request.name)) {
            throw new Error('Invalid user name');
        }
        const user = {
            id: utils_1.IdGenerator.generate(),
            name: utils_1.ValidationUtils.sanitizeString(request.name),
            socketId: request.socketId,
            joinedAt: new Date()
        };
        this.users.set(request.socketId, user);
        return user;
    }
    getUserBySocketId(socketId) {
        return this.users.get(socketId);
    }
    removeUserBySocketId(socketId) {
        const user = this.users.get(socketId);
        if (user) {
            this.users.delete(socketId);
        }
        return user;
    }
    getAllUsers() {
        return Array.from(this.users.values());
    }
}
exports.UserService = UserService;
