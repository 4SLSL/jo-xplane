/**
 * JFS4XD bridge — HTTP API for X-Dispatch.
 *
 * v1: in-memory store updated via POST /v1/ingest (for JoinFS integration).
 * Run alongside JoinFS until the client pushes aircraft positions here.
 */
import http from 'node:http';

const PORT = Number.parseInt(process.env.JO_BRIDGE_PORT ?? '9570', 10);
const HOST = process.env.JO_BRIDGE_HOST ?? '127.0.0.1';

/** @type {{ sessionConnected: boolean, sessionName?: string, hubName?: string, aircraft: object[] }} */
let state = {
  sessionConnected: false,
  sessionName: undefined,
  hubName: undefined,
  aircraft: [],
};

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  });
  res.end(payload);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://${req.headers.host}`);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  if (req.method === 'GET' && url.pathname === '/v1/status') {
    sendJson(res, 200, {
      ok: true,
      sessionConnected: state.sessionConnected,
      sessionName: state.sessionName,
      hubName: state.hubName,
      aircraftCount: state.aircraft.length,
    });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/v1/aircraft') {
    sendJson(res, 200, {
      updatedAt: new Date().toISOString(),
      aircraft: state.aircraft,
    });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/v1/ingest') {
    try {
      const raw = await readBody(req);
      const body = JSON.parse(raw || '{}');
      if (typeof body.sessionConnected === 'boolean') {
        state.sessionConnected = body.sessionConnected;
      }
      if (body.sessionName !== undefined) state.sessionName = body.sessionName;
      if (body.hubName !== undefined) state.hubName = body.hubName;
      if (Array.isArray(body.aircraft)) state.aircraft = body.aircraft;
      sendJson(res, 200, { ok: true, aircraftCount: state.aircraft.length });
    } catch (err) {
      sendJson(res, 400, { ok: false, error: String(err) });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: 'not_found' });
});

server.listen(PORT, HOST, () => {
  console.log(`JFS4XD bridge listening on http://${HOST}:${PORT}`);
  console.log('  GET  /v1/status');
  console.log('  GET  /v1/aircraft');
  console.log('  POST /v1/ingest  (JoinFS integration hook)');
});
