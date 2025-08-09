export interface Message {
  id: string;
  userId: string;
  userName: string;
  channelId: string;
  content: string;
  timestamp: Date;
}

export interface CreateMessageRequest {
  userId: string;
  userName: string;
  channelId: string;
  content: string;
}