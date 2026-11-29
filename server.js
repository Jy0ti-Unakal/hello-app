const VERSION = 'v2';
const http = require('http');

http.createServer((req, res) => {
  const masked = (process.env.DATABASE_URL || 'not configured')
    .replace(/:\/\/([^:]+):[^@]+@/, '://$1:****@');
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`<h1>Hello from my GitHub app (${VERSION})</h1><p>Database: ${masked}</p>`);
}).listen(80, () => console.log('listening on 80'));