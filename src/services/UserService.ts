import { User, CreateUserRequest } from '../models';
import { IdGenerator, ValidationUtils } from '../utils';

export class UserService {
  private users: Map<string, User> = new Map();

  createUser(request: CreateUserRequest): User {
    if (!ValidationUtils.isValidUserName(request.name)) {
      throw new Error('Invalid user name');
    }

    const user: User = {
      id: IdGenerator.generate(),
      name: ValidationUtils.sanitizeString(request.name),
      socketId: request.socketId,
      joinedAt: new Date()
    };

    this.users.set(request.socketId, user);
    return user;
  }

  getUserBySocketId(socketId: string): User | undefined {
    return this.users.get(socketId);
  }

  removeUserBySocketId(socketId: string): User | undefined {
    const user = this.users.get(socketId);
    if (user) {
      this.users.delete(socketId);
    }
    return user;
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }
}