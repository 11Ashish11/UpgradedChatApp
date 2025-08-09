"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webRoutes = void 0;
const express_1 = require("express");
const controllers_1 = require("../controllers");
const router = (0, express_1.Router)();
exports.webRoutes = router;
router.get('/', controllers_1.WebController.serveHomePage);
router.get('/chat/:channelId', controllers_1.WebController.serveChatPage);
