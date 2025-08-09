"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.config = {
    server: {
        port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
        host: process.env.HOST || 'localhost'
    },
    app: {
        name: 'Chat Application',
        version: '2.0.0'
    },
    limits: {
        maxMessageLength: 1000,
        maxUserNameLength: 30,
        maxChannelNameLength: 50,
        maxUsersPerChannel: 100
    }
};
