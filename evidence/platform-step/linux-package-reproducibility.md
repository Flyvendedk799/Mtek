# Linux package reproducibility: runtime, inspector and VS Code

Baseline source: `8904be44c8567c6b081e0a6f454bef859742698d`. Linux x86_64, Node 24.24.0, npm 11.21.3, @vscode/vsce 4.0.0, compared on 2026-12-12. Build from two independent source checkouts and run `npm ci` in both. The check is for candidate archives, not artifact publishing or editor installation.

| Artifact | Outcome | SHA-256 |
| --- | --- | --- |
| `mtek-runtime-web-0.1.0-dev.tgz` | Identical on baseline, 12 members | `28c8bcca63608e86b5f5c91ddcdf8ffc8e057c7c2c03e63278bf9f71b5fb15c5` |
| `mtek-inspector-0.1.0-dev.tgz` | Identical on baseline, 10 members | `80d4a07b8077fbdcdd25e3d59075543cb6141d1fbdd71fe1c0957f1ae9add317` |
| `mtek-vscode-0.1.0.vsix` | Baseline differed although all 7 member payloads were identical | `745cd05f134d87796be3c47c303cdec5ca2cab0c48b9b2cfcd451242b9532143` / `0662d9a9168b15f9df001b3fe780c898f569512fe3c1f2fd70793dd13a520a94` |
| VSIX after the timestamp fix | Identical, including across tested caller timezones Pacific/Honolulu and Asia/Tokyo | `9d9775ca4844c7b1916d8a2b2ac2fb8c2e5685641af067de00c2b54c1cd82cba` |

The baseline VSIX differed in the archive timestamps. The packaging wrapper passes the source Git commit's timestamp in `SOURCE_DATE_EPOCH` and sets UTC for VSCE. Both patched trials applied the wrapper to the baseline commit (`SOURCE_DATE_EPOCH=1793238900`). A merged/new Git commit normally yields a different expected hash. Use the same epoch for detached source archives; an invalid epoch is rejected explicitly. All seven entries passed ZIP validation; only the expected packaging-script field in the extension's package manifest differed from baseline payloads. Compiled extension and grammar bytes were unchanged.

From each clone, build runtime and inspector with `npm run build -w @mtek/runtime-web` and `npm run build -w @mtek/inspector`, then run `npm pack --workspaces=false --ignore-scripts --pack-destination <out>` in each respective package directory. Build the VSIX with `npm run package -w mtek-vscode -- --out <out>/mtek.vsix`. Compare SHA-256 and list/extract archive members. For the patched baseline hash, supply the recorded epoch if the checked-out commit is different.

CLI archives, executable signing, installation in shipped editors, Windows/macOS packaging and public release remain outside this result.

## Standalone CLI smoke (separate from archive reproducibility)

The locally built Linux CLI from the same commit scaffolded a game, checked it and built an itch.io ZIP outside the Mtek checkout with Node and npm absent from PATH. The same project, including its generated project ID, produced the same 13 output files and byte-identical ZIP in two differently named directories; the observed ZIP SHA-256 was `af948f8a15bb493ea5fbc7019b5cfea06d6199c4e7ea3a9e5f4cb42869d7d884`. Each fresh scaffold has its own ID by design; compare the same source and ID when checking reproducibility. A malformed item produced `MTEK-E1001` with a failing exit, and restoring the source returned zero errors and warnings. This tests a local binary, not a distributed or signed CLI archive.
