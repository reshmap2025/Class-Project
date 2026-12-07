const ratelmit = require('express-rate-limit');

const limiter = ratelmit({
    windowMs: 1 * 60 * 1000,
    limit: 5,

    message: {
        success: false,
        message: "Too many requests. Try again after sometime"
    },

    standardHeaders: "draft-8",
    legacyHeaders: false
});

module.exports = limiter;