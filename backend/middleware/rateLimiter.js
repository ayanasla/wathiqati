const rateLimit = require('express-rate-limit');

/**
 * Rate limiter specifically for authentication endpoints.
 * Applies only to login/register flows to avoid impacting normal API usage.
 */
const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts, please try again later.',
  },
});

module.exports = {
  authRateLimiter,
};
