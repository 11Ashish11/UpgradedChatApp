import { ChatApplication } from './app';
import { config } from './config';

const chatApp = new ChatApplication();
chatApp.start(config.server.port);