import { Channel, User } from '../models';
import { UserService } from './UserService';
import { ChannelService } from './ChannelService';
import { MessageService } from './MessageService';

export class ChatService {
  private userService: UserService;
  private channelService: ChannelService;
  private messageService: MessageService;

  constructor() {
    this.userService = new UserService();
    this.channelService = new ChannelService();
    this.messageService = new MessageService(this.channelService);
  }

  joinChannel(userName: string, channelName: string, socketId: string): { user: User; channel: Channel } {
    const user = this.userService.createUser({ name: userName, socketId });
    
    let channel = this.channelService.getChannelByName(channelName);
    
    if (!channel) {
      channel = this.channelService.createChannel({ name: channelName });
    }

    this.channelService.addUserToChannel(channel.id, user);

    return { user, channel };
  }

  sendMessage(socketId: string, channelId: string, content: string) {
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

  handleUserDisconnect(socketId: string): { channel: Channel; user: User }[] {
    this.userService.removeUserBySocketId(socketId);
    return this.channelService.removeUserBySocketId(socketId);
  }

  getUserService(): UserService {
    return this.userService;
  }

  getChannelService(): ChannelService {
    return this.channelService;
  }

  getMessageService(): MessageService {
    return this.messageService;
  }
}