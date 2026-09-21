export class CsurlError extends Error {
    constructor(code, message, status = 500) {
        super(message);

        this.name = "CsurlError";
        this.code = code;
        this.status = status;
    }
}
