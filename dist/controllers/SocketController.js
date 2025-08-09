"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocketController = void 0;
class SocketController {
    constructor(io, chatService) {
        this.io = io;
        this.chatService = chatService;
    }
    handleConnection(socket) {
        console.log('User connected:', socket.id);
        socket.on('join-channel', (data) => {
            this.handleJoinChannel(socket, data);
        });
        socket.on('send-message', (data) => {
            this.handleSendMessage(socket, data);
        });
        socket.on('disconnect', () => {
            this.handleDisconnect(socket);
        });
    }
    handleJoinChannel(socket, { userName, channelName }) {
        try {
            const { user, channel } = this.chatService.joinChannel(userName, channelName, socket.id);
            socket.join(channel.id);
            socket.emit('channel-joined', { channel });
            socket.to(channel.id).emit('user-joined', { user });
            console.log(`${user.name} joined channel: ${channel.name}`);
        }
        catch (error) {
            console.error('Error joining channel:', error);
            socket.emit('error', { message: 'Failed to join channel' });
        }
    }
    handleSendMessage(socket, { channelId, content }) {
        try {
            const message = this.chatService.sendMessage(socket.id, channelId, content);
            this.io.to(channelId).emit('new-message', { message });
            console.log(`Message sent in channel ${channelId}: ${content}`);
        }
        catch (error) {
            console.error('Error sending message:', error);
            socket.emit('error', { message: 'Failed to send message' });
        }
    }
    handleDisconnect(socket) {
        console.log('User disconnected:', socket.id);
        try {
            const disconnectedChannels = this.chatService.handleUserDisconnect(socket.id);
            disconnectedChannels.forEach(({ channel, user }) => {
                socket.to(channel.id).emit('user-left', { user });
                console.log(`${user.name} left channel: ${channel.name}`);
            });
        }
        catch (error) {
            console.error('Error handling disconnect:', error);
        }
    }
}
exports.SocketController = SocketController;
