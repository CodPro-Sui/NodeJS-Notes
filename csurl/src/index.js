import { generateToken } from "./token.js";
import { verifyToken } from "./verify.js";
import { CsurlError } from "./errors.js";

const SAFE_METHODS = new Set([
    "GET",
    "HEAD",
    "OPTIONS"
]);

const DEFAULT_METHODS = [
    "POST",
    "PUT",
    "PATCH",
    "DELETE"
];

export default function csurl(options = {}) {
    const {
        header = "x-csrf-token",
        sessionKey = "csrfToken",
        methods = DEFAULT_METHODS
    } = options;

    return function csurlMiddleware(req, res, next) {

        if (!req.session) {
            const error = new CsurlError(
                "CSURL_SESSION_REQUIRED",
                "CSurl requires express-session",
                500
            );

            return res.status(error.status).json({
                error: error.code,
                message: error.message
            });
        }

        // Generate token for current session
        if (!req.session[sessionKey]) {
            req.session[sessionKey] = generateToken();
        }

        // Expose CSurl API to the request
        req.csurl = {
            token() {
                return req.session[sessionKey];
            }
        };

        // Safe methods don't need CSRF validation
        if (SAFE_METHODS.has(req.method)) {
            return next();
        }

        // Only configured methods are protected
        if (!methods.includes(req.method)) {
            return next();
        }

        const expectedToken = req.session[sessionKey];
        const receivedToken = req.get(header);

        if (!verifyToken(expectedToken, receivedToken)) {
            const error = new CsurlError(
                "CSURL_INVALID_TOKEN",
                "Invalid or missing CSRF token",
                403
            );

            return res.status(error.status).json({
                error: error.code,
                message: error.message
            });
        }

        return next();
    };
}

export {
    generateToken,
    verifyToken,
    CsurlError
};
