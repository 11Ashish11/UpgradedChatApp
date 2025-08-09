import { Request, Response } from 'express';
import path from 'path';

export class WebController {
  static serveHomePage(req: Request, res: Response): void {
    res.sendFile(path.join(process.cwd(), 'public/index.html'));
  }

  static serveChatPage(req: Request, res: Response): void {
    res.sendFile(path.join(process.cwd(), 'public/chat.html'));
  }
}