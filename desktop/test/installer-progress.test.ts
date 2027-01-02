import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { makeZip } from "../src/main/zip";

// Execute the production functions with Windows PowerShell 5.1, without running installation or changing Windows.
describe.skipIf(process.platform !== "win32")("installer archive progress", () => {
  let dir: string;
  const installer = path.resolve(__dirname, "../installer/install.ps1");
  const quote = (s: string) => `'${s.replace(/'/g, "''")}'`;
  beforeEach(() => { dir = fs.mkdtempSync(path.join(os.tmpdir(), "muse-install-progress-")); });
  afterEach(() => { fs.rmSync(dir, { recursive: true, force: true }); });

  function run(entries: { name: string; data: Buffer }[], progress = true, expectFailure = false) {
    const archive = path.join(dir, "app.zip");
    const destination = path.join(dir, "out");
    fs.writeFileSync(archive, makeZip(entries));
    const script = path.join(dir, "test.ps1");
    fs.writeFileSync(script, "\uFEFF" + `
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 2.0
$ReportProgress = $${progress}
$Lang = 'en'
$tokens = $null; $errors = $null
$tree = [Management.Automation.Language.Parser]::ParseFile(${quote(installer)}, [ref]$tokens, [ref]$errors)
if ($errors.Count) { throw $errors[0] }
foreach ($name in @('T', 'Send-InstallProgress', 'Expand-AppArchive')) {
  $f = $tree.Find({param($n) $n -is [Management.Automation.Language.FunctionDefinitionAst] -and $n.Name -eq $name}, $true)
  Invoke-Expression $f.Extent.Text
}
try { Expand-AppArchive ${quote(archive)} ${quote(destination)} }
catch {
  if (-not $${expectFailure}) { throw }
  [Console]::Out.WriteLine('EXPECTED_FAILURE: ' + $_.Exception.Message)
  # Open with exclusive sharing to prove the ZIP was disposed on failure.
  $exclusive = [IO.File]::Open(${quote(archive)}, 'Open', 'ReadWrite', 'None'); $exclusive.Dispose()
}
`, "utf8");
    const output = execFileSync(path.join(process.env.SystemRoot!, "System32/WindowsPowerShell/v1.0/powershell.exe"), ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", script], { encoding: "utf8", windowsHide: true });
    return { output, destination, percentages: [...output.matchAll(/MUSE4AI_PROGRESS\|extract\|(\d+)/g)].map((m) => Number(m[1])) };
  }

  it("reports increasing byte-based progress within a large file and preserves exact contents", () => {
    const large = Buffer.alloc(8 * 1024 * 1024, 42);
    const { destination, percentages } = run([{ name: "resources/large.dat", data: large }, { name: "empty.txt", data: Buffer.alloc(0) }]);
    expect(percentages.length).toBeGreaterThan(2);
    expect(percentages.some((p) => p > 0 && p < 100)).toBe(true);
    expect(percentages.at(-1)).toBe(100);
    expect(percentages).toEqual([...percentages].sort((a, b) => a - b));
    expect(fs.readFileSync(path.join(destination, "resources/large.dat"))).toEqual(large);
    expect(fs.statSync(path.join(destination, "empty.txt")).size).toBe(0);
  });

  it("keeps console/ZIP extraction quiet when progress was not requested", () => {
    const { destination, output } = run([{ name: "Muse4AI.exe", data: Buffer.from("example") }], false);
    expect(output).not.toContain("MUSE4AI_PROGRESS");
    expect(fs.readFileSync(path.join(destination, "Muse4AI.exe"), "utf8")).toBe("example");
  });

  it("reports completion for an archive containing only empty files", () => {
    const { destination, percentages } = run([{ name: "empty.txt", data: Buffer.alloc(0) }]);
    expect(percentages).toEqual([100]);
    expect(fs.statSync(path.join(destination, "empty.txt")).size).toBe(0);
  });

  it("does not write an entry outside the staging folder", () => {
    const { output } = run([{ name: "../outside.txt", data: Buffer.from("example") }], true, true);
    expect(output).toContain("The package contains an invalid file path.");
    expect(fs.existsSync(path.join(dir, "outside.txt"))).toBe(false);
  });

  it("rejects duplicate entries without reporting successful completion or leaving an open archive", () => {
    const { output, percentages } = run([{ name: "one.txt", data: Buffer.from("one") }, { name: "one.txt", data: Buffer.from("two") }], true, true);
    expect(output).toContain("EXPECTED_FAILURE");
    expect(percentages).not.toContain(100);
  });
});
