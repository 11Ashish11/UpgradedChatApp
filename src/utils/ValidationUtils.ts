export class ValidationUtils {
  static isValidChannelName(name: string): boolean {
    return name.trim().length > 0 && name.trim().length <= 50;
  }

  static isValidUserName(name: string): boolean {
    return name.trim().length > 0 && name.trim().length <= 30;
  }

  static isValidMessage(content: string): boolean {
    return content.trim().length > 0 && content.trim().length <= 1000;
  }

  static sanitizeString(input: string): string {
    return input.trim();
  }
}