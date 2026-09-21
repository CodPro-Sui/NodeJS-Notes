import crypto from "node:crypto";

const TOKEN_BYTES = 32;

export function generateToken() {
    return crypto.randomBytes(TOKEN_BYTES).toString("hex");
}
