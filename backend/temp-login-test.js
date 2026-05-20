const http = require('http');
const attempts = 6;
const data = JSON.stringify({ email: 'ratelimit-test@example.com', password: 'WrongPassword!' });
const makeRequest = () => new Promise((resolve, reject) => {
  const options = {
    hostname: 'localhost',
    port: 5002,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(data),
    },
  };
  const req = http.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => resolve({ status: res.statusCode, body }));
  });
  req.on('error', reject);
  req.write(data);
  req.end();
});

(async () => {
  for (let i = 1; i <= attempts; i++) {
    const result = await makeRequest();
    console.log(`Attempt ${i}:`, result.status, result.body);
  }
})();
