// Claude закінчив відповідь → запускаємо npm run check, якщо в проєкті є незбережені зміни.
// Знайдено помилки: Claude отримує їх список і виправляє. Не вийшло з другого разу: бачить людина.
// Вимкнути: видалити блок "Stop" у .claude/settings.json
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../..");
const run = (cmd, args) => spawnSync(cmd, args, {cwd: ROOT, encoding: "utf8", timeout: 25_000});
const say = answer => { console.log(JSON.stringify(answer)); process.exit(0); };

let input = {};
try { input = JSON.parse(readFileSync(0, "utf8")); } catch { /* запуск руками, без вхідних даних */ }

const changed = run("git", ["status", "--porcelain"]);
if(changed.status === 0 && !changed.stdout.trim()) process.exit(0);     // нічого не змінено

const check = run(process.execPath, ["tools/check.js"]);
if(check.status === 0) process.exit(0);

const stopped = check.status === null ? "\nПеревірка не завершилась: " + (check.error?.code === "ETIMEDOUT" ? "минуло 25 секунд" : check.error?.message || check.signal) : "";
const text = (check.stdout + check.stderr).trim() + stopped;
if(input.stop_hook_active)
  say({systemMessage: "npm run check досі червоний, автоматичне виправлення зупинено:\n" + text});
say({decision: "block", reason: "npm run check знайшов помилки. Виправ їх. Якщо червоне навмисне, поясни власнику чому.\n\n" + text});
