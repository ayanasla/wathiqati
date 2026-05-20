const http = require('http');
const jwt = require('jsonwebtoken');
const secret = 'moroccan_admin_secret_key_change_in_production';
const validToken = 'eyJhbGciOiJIUzI1NiIsInR5...';
// Replace with the actual token from registration output.
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImNiYjQ0Njg1LWFhOWEtNDIyMy05ODdkLThmODU1YWEzNjU3NiIsImVtYWlsIjoicmF0ZWxpbWl0LXRlc3RAZXhhbXBsZS5jb20iLCJyb2xlIjoiY2l0aXplbiIsImlhdCI6MTc3OTIzODUwNSwiZXhwIjoxNzc5ODQzMzA1fQ.loMu9sNUtTPiroLJLCmokXNI-ld-WLaDTkeZCShPEoA';
const expiredToken = jwt.sign({ id: 'expired-user', email: 'expired@example.com', role: 'citizen' }, secret, { expiresIn: '-1s' });
const invalidToken = 'Bearer invalid.token.value';

const makeRequest = (tokenValue) => new Promise((resolve, reject) => {
  const options = {
    hostname: 'localhost',
    port: 5002,
    path: '/api/auth/profile',
    method: 'GET',
    headers: {
      Authorization: tokenValue,
    },
  };
  const req = http.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => resolve({ status: res.statusCode, body }));
  });
  req.on('error', reject);
  req.end();
});

(async () => {
  try {
    console.log('Valid token result:', await makeRequest(`Bearer ${token}`));
    console.log('Invalid token result:', await makeRequest(invalidToken));
    console.log('Expired token result:', await makeRequest(`Bearer ${expiredToken}`));
  } catch (err) {
    console.error(err);
  }
})();
