export interface User {
  id: string;
  name: string;
  socketId: string;
  joinedAt: Date;
}

export interface CreateUserRequest {
  name: string;
  socketId: string;
}