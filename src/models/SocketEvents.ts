import { User } from './User';
import { Channel } from './Channel';
import { Message } from './Message';

export interface JoinChannelRequest {
  userName: string;
  channelName: string;
}

export interface JoinChannelResponse {
  channel: Channel;
}

export interface SendMessageRequest {
  channelId: string;
  content: string;
}

export interface UserJoinedEvent {
  user: User;
}

export interface UserLeftEvent {
  user: User;
}

export interface NewMessageEvent {
  message: Message;
}

export interface SocketEventMap {
  'join-channel': JoinChannelRequest;
  'send-message': SendMessageRequest;
  'disconnect': void;
}

export interface SocketEmitMap {
  'channel-joined': JoinChannelResponse;
  'user-joined': UserJoinedEvent;
  'user-left': UserLeftEvent;
  'new-message': NewMessageEvent;
}