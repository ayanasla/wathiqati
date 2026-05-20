const helmet = require('helmet');

/**
 * Security middleware for HTTP headers.
 * Uses a compatible Helmet baseline to avoid React frontend breakage.
 */
const securityHeaders = () => {
  return helmet({
    // disable CSP for now until React frontend is tested with strict policies
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  });
};

module.exports = {
  securityHeaders,
};
