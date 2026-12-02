import { spawnSync } from "node:child_process";

const headlessLinux = process.platform === "linux" && !process.env.DISPLAY;
const command =
  process.platform === "win32" ? "vscode-test.cmd" : "vscode-test";
const args = process.argv.slice(2);
const result = headlessLinux
  ? spawnSync("xvfb-run", ["-a", command, ...args], { stdio: "inherit" })
  : spawnSync(command, args, {
      stdio: "inherit",
      shell: process.platform === "win32",
    });

if (result.error) {
  console.error(result.error.message);
  if (headlessLinux)
    console.error("Headless Linux tests require xvfb and xauth.");
}
process.exitCode = result.status ?? 1;
