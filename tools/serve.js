// Локальний перегляд: npm start → http://localhost:4173
// Потрібен, бо браузер не вантажить модулі з файлу, відкритого подвійним кліком (file://).
import { createReadStream, existsSync, realpathSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const PROJECT = resolve(import.meta.dirname, "..");
const TYPES = {".html":"text/html", ".js":"text/javascript", ".css":"text/css", ".json":"application/json",
  ".webmanifest":"application/manifest+json", ".svg":"image/svg+xml", ".png":"image/png", ".pdf":"application/pdf", ".md":"text/plain"};

export function serve(port = 0, root = PROJECT){
  const server = createServer((req, res) => {
    let path;
    try { path = join(root, normalize(decodeURIComponent(new URL(req.url, "http://localhost").pathname))); }
    catch { res.writeHead(400).end(); return; }          // адреса на зразок /% — сервер має пережити її
    if(path !== root && !path.startsWith(root + sep)){ res.writeHead(403).end(); return; }
    if(existsSync(path) && statSync(path).isDirectory()){
      /* як на GitHub Pages: /design-system → /design-system/, інакше відносні шляхи зламаються */
      if(!req.url.split("?")[0].endsWith("/")){ res.writeHead(301, {location: req.url + "/"}).end(); return; }
      path = join(path, "index.html");
    }
    if(!existsSync(path)){ res.writeHead(404, {"content-type":"text/plain; charset=utf-8"}).end("404"); return; }
    const type = TYPES[extname(path)] || "application/octet-stream";
    res.writeHead(200, {"content-type": /text|json|javascript|svg/.test(type) ? type + "; charset=utf-8" : type, "cache-control":"no-store"});
    createReadStream(path).pipe(res);
  });
  return new Promise((ok, fail) => {
    server.once("error", fail);
    server.listen(port, "127.0.0.1", () => ok({port: server.address().port, close: () => server.close()}));
  });
}

if(process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)){
  const port = Number(process.env.PORT) || 4173;
  try {
    await serve(port);
    console.log(`Застосунок: http://localhost:${port}/\nДизайн-система: http://localhost:${port}/design-system/\nЗупинити: Ctrl+C`);
  } catch(e) {
    console.error(e.code === "EADDRINUSE" ? `Порт ${port} зайнятий. Спробуй: PORT=4174 npm start` : e.message);
    process.exit(1);
  }
}
