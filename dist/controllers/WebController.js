"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebController = void 0;
const path_1 = __importDefault(require("path"));
class WebController {
    static serveHomePage(req, res) {
        res.sendFile(path_1.default.join(process.cwd(), 'public/index.html'));
    }
    static serveChatPage(req, res) {
        res.sendFile(path_1.default.join(process.cwd(), 'public/chat.html'));
    }
}
exports.WebController = WebController;
