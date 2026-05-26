# JFS4XD bridge

Small HTTP server for the X-Dispatch **JFS4XD** module.

```bash
npm start
# or: JO_BRIDGE_PORT=9570 node src/server.mjs
```

## JoinFS integration (TODO)

JoinFS should push session aircraft to `POST /v1/ingest` on each update:

```json
{
  "sessionConnected": true,
  "sessionName": "My flight",
  "aircraft": [ { "id": "…", "callsign": "…", "latitude": 0, "longitude": 0, "altitude": 0, "heading": 0, "groundspeed": 0 } ]
}
```

Until wired in JoinFS, you can test with curl or run with mock data from X-Dispatch settings (bridge offline = no map icons).

See [BRIDGE_API.md](../BRIDGE_API.md).
