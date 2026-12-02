const VERSION = 'v2';
const http = require('http');

http.createServer((req, res) => {
  const masked = (process.env.DATABASE_URL || 'not configured')
    .replace(/:\/\/([^:]+):[^@]+@/, '://$1:****@');

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Deployment Demo (${VERSION})</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; line-height: 1.5; }
          .box { border: 1px solid #ccc; padding: 16px; border-radius: 8px; max-width: 600px; }
        </style>
      </head>
      <body>
        <div class="box">
          <h1>Hello from my GitHub app (${VERSION})</h1>
          <p><strong>Database:</strong> ${masked}</p>
          <p>Deployed automatically via the Self-Service Deployment Portal.</p>
          <ul>
            <li>Private Docker network &amp; isolated DB</li>
            <li>Automated HTTP health check</li>
            <li>Version tracking &amp; rollback support</li>
          </ul>
        </div>
      </body>
    </html>
  `;

  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(html);
}).listen(80, () => console.log('listening on 80'));
