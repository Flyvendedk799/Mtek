// Some audited examples use generated models which are not committed. Reuse
// their offline, checksum-verified preparation paths before auditing them.
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { prepareComposition } from "../../../examples/character-composition/prepare.mjs";
import { prepareInspectionStudio } from "../../../examples/inspection-studio/prepare.mjs";
import { prepareCohorts } from "../../../examples/vertex-deformation/prepare-cohorts.mjs";

const root = resolve(import.meta.dirname, "../../..");
const defaultCli = resolve(root, "target", "debug", process.platform === "win32" ? "mtek.exe" : "mtek");
const releaseCli = resolve(root, "target", "release", process.platform === "win32" ? "mtek.exe" : "mtek");
const cli = process.env.MTEK_BIN ? resolve(process.env.MTEK_BIN) : existsSync(defaultCli) ? defaultCli : releaseCli;
if (!existsSync(cli)) throw new Error("Build Mtek with npm run build or set MTEK_BIN before checking coverage.");
await prepareInspectionStudio(cli);
await prepareCohorts(cli);
await prepareComposition(cli);
