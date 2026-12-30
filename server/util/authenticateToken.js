const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization; // Get authorization header value as String.

    // Ensure authHeader exists. If exists, ensure token exists.
    // authHeader.split(' ') -> ['Bearer', tokenValue]; authHeader.split(' ')[1] -> tokenValue.
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) { // authHeader or tokenValue DNE, throw error.
        return res.status(401).json({error: 'No token provided'});
    }

    // (token, process.env.ACCESS_TOKEN_SECRET) extract payload and decode it.
    // (err, user) err exists if token is invalid. User is the decoded payload object.
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({error: 'Invalid or expired token'});
        }
        req.user = user; // Set req.user to the decoded payload object and pass to next middleware or handler.
        next();
    });
}
module.exports = authenticateToken;
