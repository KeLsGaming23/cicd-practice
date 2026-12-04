const http = require('node:http');

http.createServer((req, res) => {
  if (req.url === '/health') {
    res.end('ok\n');
    return;
  }
  res.end('ok\n');
}).listen(3000);
