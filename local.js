import { createServer } from 'node:http';
import handler from './api/georgyrevazashvili_yandex_ru.js';

const path = '/api/georgyrevazashvili_yandex_ru';
const port = Number(process.env.PORT ?? 3000);

createServer((req, res) => {
  if (req.url.split('?')[0] !== path) {
    res.writeHead(404);
    return res.end('Not Found');
  }
  handler(req, res);
}).listen(port, '127.0.0.1', () => {
  console.log(`http://127.0.0.1:${port}${path}?x=6&y=8`);
});
