import { Message, CreateMessageRequest } from '../models';
import { IdGenerator, ValidationUtils } from '../utils';
import { ChannelService } from './ChannelService';

export class MessageService {
  constructor(private channelService: ChannelService) {}

  createMessage(request: CreateMessageRequest): Message | null {
    if (!ValidationUtils.isValidMessage(request.content)) {
      throw new Error('Invalid message content');
    }

    const channel = this.channelService.getChannelById(request.channelId);
    if (!channel) {
      return null;
    }

    const message: Message = {
      id: IdGenerator.generate(),
      userId: request.userId,
      userName: request.userName,
      channelId: request.channelId,
      content: ValidationUtils.sanitizeString(request.content),
      timestamp: new Date()
    };

    channel.messages.push(message);
    return message;
  }

  getMessagesByChannelId(channelId: string): Message[] {
    const channel = this.channelService.getChannelById(channelId);
    return channel ? channel.messages : [];
  }
}