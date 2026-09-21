import crypto from "node:crypto";

export function verifyToken(expected, received) {
    if (
        typeof expected !== "string" ||
        typeof received !== "string"
    ) {
        return false;
    }

    const expectedBuffer = Buffer.from(expected, "utf8");
    const receivedBuffer = Buffer.from(received, "utf8");

    if (expectedBuffer.length !== receivedBuffer.length) {
        return false;
    }

    return crypto.timingSafeEqual(
        expectedBuffer,
        receivedBuffer
    );
}
