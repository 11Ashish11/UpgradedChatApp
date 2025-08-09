import { User } from './User';
import { Message } from './Message';

export interface Channel {
  id: string;
  name: string;
  users: User[];
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateChannelRequest {
  name: string;
}