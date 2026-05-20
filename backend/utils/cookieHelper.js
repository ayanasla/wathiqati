const { getRefreshTokenExpiryDate } = require('./tokenUtils');

const refreshTokenCookieName = 'refreshToken';

const isProduction = process.env.NODE_ENV === 'production';

const getCookieOptions = () => ({
  httpOnly: true,
  secure: isProduction,
  sameSite: 'None',
  path: '/api/auth',
  expires: getRefreshTokenExpiryDate(),
});

const setRefreshTokenCookie = (res, token) => {
  res.cookie(refreshTokenCookieName, token, getCookieOptions());
};

const clearRefreshTokenCookie = (res) => {
  const { expires, ...cookieOptions } = getCookieOptions();
  res.clearCookie(refreshTokenCookieName, {
    ...cookieOptions,
    maxAge: 0,
  });
};

module.exports = {
  setRefreshTokenCookie,
  clearRefreshTokenCookie,
};
