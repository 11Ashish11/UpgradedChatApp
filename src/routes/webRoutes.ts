import { Router } from 'express';
import { WebController } from '../controllers';

const router = Router();

router.get('/', WebController.serveHomePage);
router.get('/chat/:channelId', WebController.serveChatPage);

export { router as webRoutes };