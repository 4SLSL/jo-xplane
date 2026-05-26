# Build X-Plane plugin from JoinFS sources

Sources: [omx5o/JoinFS](https://github.com/omx5o/JoinFS) → `vendor/JoinFS/JoinFS-XP/`

Upstream README (plugin):

- **Windows**: Visual Studio — build `JoinFS-XP` 64-bit → `win.xpl`
- **Linux**: `JoinFS-XP/Build-Linux.sh` → `lin.xpl`
- **macOS**: Xcode project in `JoinFS-XP` → `mac.xpl`

When building a new plugin, increment `DATA_VERSION` in `JoinFS/XPlane.cs` and `JoinFS-XP/Link.cpp` (see upstream README).

## Install into X-Plane as Jo

After build, copy the `.xpl` into:

```
X-Plane/Resources/plugins/Jo/mac.xpl   # macOS
X-Plane/Resources/plugins/Jo/win.xpl   # Windows
X-Plane/Resources/plugins/Jo/lin.xpl   # Linux
```

Or use:

```bash
./scripts/install-xpl.sh /path/to/X-Plane /path/to/built/mac.xpl
```

## Active JoinFS desktop builds

For a full JoinFS client installer (FS2020, X-Plane, etc.), see the maintained fork:
https://github.com/tuduce/JoinFS/releases

This repository focuses on the **X-Plane plugin** + **X-Dispatch bridge**.
