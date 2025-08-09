import express, { Application } from 'express';
import { createServer, Server as HttpServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import path from 'path';
import { webRoutes } from './routes';
import { SocketController } from './controllers';
import { ChatService } from './services';

export class ChatApplication {
  private app: Application;
  private server: HttpServer;
  private io: SocketServer;
  private chatService: ChatService;
  private socketController: SocketController;

  constructor() {
    this.app = express();
    this.server = createServer(this.app);
    this.io = new SocketServer(this.server);
    this.chatService = new ChatService();
    this.socketController = new SocketController(this.io, this.chatService);

    this.initializeMiddleware();
    this.initializeRoutes();
    this.initializeSocketHandlers();
  }

  private initializeMiddleware(): void {
    this.app.use(express.static(path.join(process.cwd(), 'public')));
    this.app.use(express.json());
  }

  private initializeRoutes(): void {
    this.app.use('/', webRoutes);
  }

  private initializeSocketHandlers(): void {
    this.io.on('connection', (socket) => {
      this.socketController.handleConnection(socket);
    });
  }

  public start(port: number = 3000): void {
    this.server.listen(port, () => {
      console.log(`🚀 Chat application server running on port ${port}`);
      console.log(`📱 Access the app at: http://localhost:${port}`);
    });
  }

  public getApp(): Application {
    return this.app;
  }

  public getServer(): HttpServer {
    return this.server;
  }

  public getIO(): SocketServer {
    return this.io;
  }
}