# UNIVERSALIS development preview

UNIVERSALIS Open Source development preview 0.1.0-dev for Windows x64. It runs on 127.0.0.1 with synthetic fixtures. The system adapter is a test client. The preview provides no operating system, production authentication, real research content, or remote networking.

## Install and launch

Extract the ZIP to a writable folder on Windows x64. The package includes Node.js and its license.
No system install, administrator access, package download or network is needed.

1. In PowerShell at the extracted folder, run `.\preview.cmd --init` to generate a fresh synthetic database and credentials.
2. Keep the generated credentials private. Start the service with `.\preview.cmd`.
3. Open http://127.0.0.1:8789/ and sign in as **human**. Use different site profiles if testing simultaneous roles.
4. Pass `--port NUMBER` to change the listening port. Pass `--db PATH` to both initialization and launch for a different fixture database. Fixtures stay edition-bound.

The application shows eight advancement levels and 1 UNIVERSALIN plus 1 Sentinel synthetic identities. They are separately credentialed fixtures. Use Human Control to grant access to a designated record. For artifact registration, select an authorized subject and choose the included synthetic registration exercise.

## Connection interface

Open **Human Control → Preview connections**. Enter the peer edition, role and identifier. Authorize preview status and pass the displayed grant JSON privately to the named local peer. The peer runs the following from its own package, passing grant JSON on stdin. The peer edition is read from that package.

```powershell
Get-Content -Raw path-to-private-grant.json | .\runtime\node.exe .\app\connect-peer.mjs http://127.0.0.1:8789 application peer-id
```

Use the **system-adapter** role for the same-edition system fixture. The connection negotiates interface version 1.0 and returns preview availability. Grants expire after five minutes when issued from the UI and end on logout or restart. Pause suspends use, and revocation removes the grant. The system adapter exercises the application interface as a local client. Operating-system services remain outside this preview.

## Uninstall

Stop the server with Ctrl+C. Remove the extracted package directory when its fixture data is no longer needed. Remove any fixture database or temporary grant file you deliberately placed elsewhere. The preview installs no system service.

## Attribution and license

C2O-UNIVERSALIS project · Original project author Kyle Alexander Steen. Development preview documentation adapted from the local ICROP preview instructions. Licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
