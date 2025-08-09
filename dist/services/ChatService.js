"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatService = void 0;
const UserService_1 = require("./UserService");
const ChannelService_1 = require("./ChannelService");
const MessageService_1 = require("./MessageService");
class ChatService {
    constructor() {
        this.userService = new UserService_1.UserService();
        this.channelService = new ChannelService_1.ChannelService();
        this.messageService = new MessageService_1.MessageService(this.channelService);
    }
    joinChannel(userName, channelName, socketId) {
        const user = this.userService.createUser({ name: userName, socketId });
        let channel = this.channelService.getChannelByName(channelName);
        if (!channel) {
            channel = this.channelService.createChannel({ name: channelName });
        }
        this.channelService.addUserToChannel(channel.id, user);
        return { user, channel };
    }
    sendMessage(socketId, channelId, content) {
        const user = this.userService.getUserBySocketId(socketId);
        if (!user) {
            throw new Error('User not found');
        }
        const message = this.messageService.createMessage({
            userId: user.id,
            userName: user.name,
            channelId,
            content
        });
        if (!message) {
            throw new Error('Failed to create message');
        }
        return message;
    }
    handleUserDisconnect(socketId) {
        this.userService.removeUserBySocketId(socketId);
        return this.channelService.removeUserBySocketId(socketId);
    }
    getUserService() {
        return this.userService;
    }
    getChannelService() {
        return this.channelService;
    }
    getMessageService() {
        return this.messageService;
    }
}
exports.ChatService = ChatService;
