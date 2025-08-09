import { Channel, CreateChannelRequest, User } from '../models';
import { IdGenerator, ValidationUtils } from '../utils';

export class ChannelService {
  private channels: Map<string, Channel> = new Map();

  createChannel(request: CreateChannelRequest): Channel {
    if (!ValidationUtils.isValidChannelName(request.name)) {
      throw new Error('Invalid channel name');
    }

    const channel: Channel = {
      id: IdGenerator.generate(),
      name: ValidationUtils.sanitizeString(request.name),
      users: [],
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.channels.set(channel.id, channel);
    return channel;
  }

  getChannelByName(name: string): Channel | undefined {
    return Array.from(this.channels.values()).find(
      channel => channel.name.toLowerCase() === name.toLowerCase()
    );
  }

  getChannelById(id: string): Channel | undefined {
    return this.channels.get(id);
  }

  addUserToChannel(channelId: string, user: User): boolean {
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

  removeUserFromChannel(channelId: string, userId: string): User | undefined {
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

  removeUserBySocketId(socketId: string): { channel: Channel; user: User }[] {
    const results: { channel: Channel; user: User }[] = [];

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

  getAllChannels(): Channel[] {
    return Array.from(this.channels.values());
  }
}