# JFS4XD — X-Plane plugin & bridge for X-Dispatch

Affiche le trafic **JoinFS** sur la carte [X-Dispatch](https://github.com/4SLSL/x-dispatch) (module communautaire `jfs4xd`).

## Composants

| Dossier | Rôle |
|---------|------|
| [`vendor/JoinFS`](https://github.com/omx5o/JoinFS) | Sources upstream — plugin X-Plane (`JoinFS-XP/`) et client JoinFS (`JoinFS/`) |
| [`bridge/`](bridge/) | Serveur HTTP local (`:9570`) lu par X-Dispatch |
| [`docs/BUILD.md`](docs/BUILD.md) | Compilation du `.xpl` |
| [`BRIDGE_API.md`](BRIDGE_API.md) | Contrat HTTP |

## Démarrage rapide

1. **Compiler** le plugin depuis `vendor/JoinFS/JoinFS-XP` (voir [docs/BUILD.md](docs/BUILD.md)).
2. **Installer** le `.xpl` :
   ```bash
   chmod +x scripts/install-xpl.sh
   ./scripts/install-xpl.sh "$XPLANE" ./path/to/mac.xpl
   ```
3. **Lancer** le pont (en attendant l’intégration native JoinFS → `POST /v1/ingest`) :
   ```bash
   cd bridge && npm start
   ```
4. Lancer **JoinFS**, rejoindre une session, **X-Plane** en vol.
5. Dans **X-Dispatch** : Réglages → Modules → activer **JFS4XD** → calque « Session JFS4XD ».

## Licence

- Plugin dérivé de JoinFS : **GPL-3.0** (`vendor/JoinFS/Licence.txt`).
- Pont `bridge/` : **MIT**.

## Liens

- JoinFS upstream : https://github.com/omx5o/JoinFS
- Releases JoinFS maintenues : https://github.com/tuduce/JoinFS/releases
- Site : https://joinfs.net
