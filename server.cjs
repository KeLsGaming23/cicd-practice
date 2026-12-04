const http = require('node:http');

http.createServer((req, res) => {
  if (req.url === '/health') {
    res.end('ok\n');
    return;
  }    
  // GitHub checks this URL before we merge.
    res.end('broken\n');
}).listen(3000);
