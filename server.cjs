const http = require('node:http');

http.createServer((req, res) => {
  if (req.url === '/health') {
    res.end('ok\n');
    return;
  }
  res.end('release 1\n');
}).listen(3000);
