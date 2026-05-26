# JFS4XD bridge HTTP API

Consumed by [X-Dispatch](https://github.com/4SLSL/x-dispatch) module `jfs4xd` (map overlay).

Default: `http://127.0.0.1:9570`

## `GET /v1/status`

```json
{
  "ok": true,
  "sessionConnected": true,
  "sessionName": "Formation",
  "hubName": "Public hub",
  "aircraftCount": 4
}
```

## `GET /v1/aircraft`

```json
{
  "updatedAt": "2026-05-26T20:00:00.000Z",
  "aircraft": [
    {
      "id": "sim:1",
      "callsign": "F-GABC",
      "latitude": 48.72,
      "longitude": 2.38,
      "altitude": 3500,
      "heading": 270,
      "groundspeed": 140,
      "aircraftType": "A320",
      "owner": "Pilot",
      "isUser": false
    }
  ]
}
```

Only aircraft in the **current JoinFS session** should be listed.
