//============== Logger Utility Class ==============//

export class Logger {

    //============== Log Info Message ==============//
    static info(message: string): void {
        console.log(
            `[INFO] [${this.getCurrentTime()}] ${message}`
        );
    }

    //============== Log Success Message ==============//
    static success(message: string): void {
        console.log(
            `[SUCCESS] [${this.getCurrentTime()}] ${message}`
        );
    }

    //============== Log Warning Message ==============//
    static warn(message: string): void {
        console.warn(
            `[WARNING] [${this.getCurrentTime()}] ${message}`
        );
    }

    //============== Log Error Message ==============//
    static error(message: string): void {
        console.error(
            `[ERROR] [${this.getCurrentTime()}] ${message}`
        );
    }

    //============== Log Debug Message ==============//
    static debug(message: string): void {
        console.debug(
            `[DEBUG] [${this.getCurrentTime()}] ${message}`
        );
    }

    //============== Get Current Date & Time ==============//
    private static getCurrentTime(): string {
        return new Date().toLocaleString('en-IN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
        });
    }
}