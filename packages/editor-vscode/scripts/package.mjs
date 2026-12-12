// Keep the VSIX bytes stable across builds of the same Git commit.
// VSCE sorts the archive entries and fixes their mtimes with SOURCE_DATE_EPOCH.
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";

const cwd = resolve(import.meta.dirname, "..");
const require = createRequire(import.meta.url);
const vsce = join(dirname(require.resolve("@vscode/vsce/package.json")), "vsce");
const suppliedEpoch = process.env.SOURCE_DATE_EPOCH;
let epoch = suppliedEpoch;
if (epoch === undefined) {
  try {
    epoch = execFileSync("git", ["show", "-s", "--format=%ct", "HEAD"], {
      cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], windowsHide: true,
    }).trim();
  } catch {
    throw new Error("Cannot determine the VSIX timestamp without Git; set SOURCE_DATE_EPOCH to the source commit's Unix timestamp.");
  }
}
// DOS timestamps start in 1980. ZIP's extra timestamp uses a 32-bit Unix value.
if (!/^\d+$/.test(epoch) || Number(epoch) < 315532800 || Number(epoch) > 0xffffffff) {
  throw new Error("SOURCE_DATE_EPOCH must be an integer Unix timestamp between 1980-01-01 and 2106-02-07.");
}
execFileSync(process.execPath, [vsce, "package", "--no-dependencies", "--skip-license", ...process.argv.slice(2)], {
  cwd, env: { ...process.env, SOURCE_DATE_EPOCH: epoch, TZ: "UTC" }, stdio: "inherit", windowsHide: true,
});
