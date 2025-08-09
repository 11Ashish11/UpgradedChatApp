import { Socket, Server as SocketServer } from 'socket.io';
import { ChatService } from '../services';
import {
  JoinChannelRequest,
  SendMessageRequest,
} from '../models';

export class SocketController {
  constructor(
    private io: SocketServer,
    private chatService: ChatService
  ) {}

  handleConnection(socket: Socket): void {
    console.log('User connected:', socket.id);

    socket.on('join-channel', (data: JoinChannelRequest) => {
      this.handleJoinChannel(socket, data);
    });

    socket.on('send-message', (data: SendMessageRequest) => {
      this.handleSendMessage(socket, data);
    });

    socket.on('disconnect', () => {
      this.handleDisconnect(socket);
    });
  }

  private handleJoinChannel(socket: Socket, { userName, channelName }: JoinChannelRequest): void {
    try {
      const { user, channel } = this.chatService.joinChannel(userName, channelName, socket.id);
      
      socket.join(channel.id);

      socket.emit('channel-joined', { channel });
      socket.to(channel.id).emit('user-joined', { user });

      console.log(`${user.name} joined channel: ${channel.name}`);
    } catch (error) {
      console.error('Error joining channel:', error);
      socket.emit('error', { message: 'Failed to join channel' });
    }
  }

  private handleSendMessage(socket: Socket, { channelId, content }: SendMessageRequest): void {
    try {
      const message = this.chatService.sendMessage(socket.id, channelId, content);
      this.io.to(channelId).emit('new-message', { message });

      console.log(`Message sent in channel ${channelId}: ${content}`);
    } catch (error) {
      console.error('Error sending message:', error);
      socket.emit('error', { message: 'Failed to send message' });
    }
  }

  private handleDisconnect(socket: Socket): void {
    console.log('User disconnected:', socket.id);

    try {
      const disconnectedChannels = this.chatService.handleUserDisconnect(socket.id);

      disconnectedChannels.forEach(({ channel, user }) => {
        socket.to(channel.id).emit('user-left', { user });
        console.log(`${user.name} left channel: ${channel.name}`);
      });
    } catch (error) {
      console.error('Error handling disconnect:', error);
    }
  }
}