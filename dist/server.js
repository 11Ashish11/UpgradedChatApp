"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = require("./app");
const config_1 = require("./config");
const chatApp = new app_1.ChatApplication();
chatApp.start(config_1.config.server.port);
