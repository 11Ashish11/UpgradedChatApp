"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageService = void 0;
const utils_1 = require("../utils");
class MessageService {
    constructor(channelService) {
        this.channelService = channelService;
    }
    createMessage(request) {
        if (!utils_1.ValidationUtils.isValidMessage(request.content)) {
            throw new Error('Invalid message content');
        }
        const channel = this.channelService.getChannelById(request.channelId);
        if (!channel) {
            return null;
        }
        const message = {
            id: utils_1.IdGenerator.generate(),
            userId: request.userId,
            userName: request.userName,
            channelId: request.channelId,
            content: utils_1.ValidationUtils.sanitizeString(request.content),
            timestamp: new Date()
        };
        channel.messages.push(message);
        return message;
    }
    getMessagesByChannelId(channelId) {
        const channel = this.channelService.getChannelById(channelId);
        return channel ? channel.messages : [];
    }
}
exports.MessageService = MessageService;
