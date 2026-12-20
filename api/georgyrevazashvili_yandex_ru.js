import { lcm } from '../src/lcm.js';

export default function handler(req, res) {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET' });
    return res.end('Method Not Allowed');
  }

  const { searchParams } = new URL(req.url, 'http://localhost');
  const x = searchParams.getAll('x');
  const y = searchParams.getAll('y');
  res.end(x.length === 1 && y.length === 1 ? lcm(x[0], y[0]) : 'NaN');
}
