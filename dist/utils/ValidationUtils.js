"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationUtils = void 0;
class ValidationUtils {
    static isValidChannelName(name) {
        return name.trim().length > 0 && name.trim().length <= 50;
    }
    static isValidUserName(name) {
        return name.trim().length > 0 && name.trim().length <= 30;
    }
    static isValidMessage(content) {
        return content.trim().length > 0 && content.trim().length <= 1000;
    }
    static sanitizeString(input) {
        return input.trim();
    }
}
exports.ValidationUtils = ValidationUtils;
