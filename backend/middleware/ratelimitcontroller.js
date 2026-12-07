const ratelimit = require("express-rate-limit")

const limit = ratelimit({
    windowMs: 1*60*1000,
    limit: 5,
    message: {
        success: false,
        message: 'too many request try again after some time -3-'
    },
    standardHeaders: 'draft-8',
    legacyHeaders: false
})

module.exports = limit