"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatApplication = void 0;
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const path_1 = __importDefault(require("path"));
const routes_1 = require("./routes");
const controllers_1 = require("./controllers");
const services_1 = require("./services");
class ChatApplication {
    constructor() {
        this.app = (0, express_1.default)();
        this.server = (0, http_1.createServer)(this.app);
        this.io = new socket_io_1.Server(this.server);
        this.chatService = new services_1.ChatService();
        this.socketController = new controllers_1.SocketController(this.io, this.chatService);
        this.initializeMiddleware();
        this.initializeRoutes();
        this.initializeSocketHandlers();
    }
    initializeMiddleware() {
        this.app.use(express_1.default.static(path_1.default.join(process.cwd(), 'public')));
        this.app.use(express_1.default.json());
    }
    initializeRoutes() {
        this.app.use('/', routes_1.webRoutes);
    }
    initializeSocketHandlers() {
        this.io.on('connection', (socket) => {
            this.socketController.handleConnection(socket);
        });
    }
    start(port = 3000) {
        this.server.listen(port, () => {
            console.log(`🚀 Chat application server running on port ${port}`);
            console.log(`📱 Access the app at: http://localhost:${port}`);
        });
    }
    getApp() {
        return this.app;
    }
    getServer() {
        return this.server;
    }
    getIO() {
        return this.io;
    }
}
exports.ChatApplication = ChatApplication;
