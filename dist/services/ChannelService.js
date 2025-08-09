"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChannelService = void 0;
const utils_1 = require("../utils");
class ChannelService {
    constructor() {
        this.channels = new Map();
    }
    createChannel(request) {
        if (!utils_1.ValidationUtils.isValidChannelName(request.name)) {
            throw new Error('Invalid channel name');
        }
        const channel = {
            id: utils_1.IdGenerator.generate(),
            name: utils_1.ValidationUtils.sanitizeString(request.name),
            users: [],
            messages: [],
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.channels.set(channel.id, channel);
        return channel;
    }
    getChannelByName(name) {
        return Array.from(this.channels.values()).find(channel => channel.name.toLowerCase() === name.toLowerCase());
    }
    getChannelById(id) {
        return this.channels.get(id);
    }
    addUserToChannel(channelId, user) {
        const channel = this.channels.get(channelId);
        if (!channel) {
            return false;
        }
        const existingUserIndex = channel.users.findIndex(u => u.id === user.id);
        if (existingUserIndex === -1) {
            channel.users.push(user);
            channel.updatedAt = new Date();
        }
        return true;
    }
    removeUserFromChannel(channelId, userId) {
        const channel = this.channels.get(channelId);
        if (!channel) {
            return undefined;
        }
        const userIndex = channel.users.findIndex(u => u.id === userId);
        if (userIndex === -1) {
            return undefined;
        }
        const [removedUser] = channel.users.splice(userIndex, 1);
        channel.updatedAt = new Date();
        if (channel.users.length === 0) {
            this.channels.delete(channelId);
        }
        return removedUser;
    }
    removeUserBySocketId(socketId) {
        const results = [];
        for (const [channelId, channel] of this.channels) {
            const userIndex = channel.users.findIndex(u => u.socketId === socketId);
            if (userIndex !== -1) {
                const [removedUser] = channel.users.splice(userIndex, 1);
                channel.updatedAt = new Date();
                results.push({ channel, user: removedUser });
                if (channel.users.length === 0) {
                    this.channels.delete(channelId);
                }
            }
        }
        return results;
    }
    getAllChannels() {
        return Array.from(this.channels.values());
    }
}
exports.ChannelService = ChannelService;
