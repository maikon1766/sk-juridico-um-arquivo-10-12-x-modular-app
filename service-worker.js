// service-worker.js — gerado pelo Mini SK em 11/12/2026, 02:06:59
// Não precisa mexer: ele guarda sozinho o que o app usa.
const PREFIXO = 'sk-sk-juridico-um-arquivo-10-12-x-';
const CACHE = PREFIXO + 'mxiixm0s';
// Lista feita automaticamente (para funcionar sem internet logo após instalar)
const GUARDAR = [
  "./",
  "./css/01-estilo.css",
  "./css/02-estilo.css",
  "./css/03-estilo.css",
  "./css/04-estilo.css",
  "./css/05-estilo.css",
  "./css/06-estilo.css",
  "./css/07-estilo.css",
  "./css/08-estilo.css",
  "./favicon.ico",
  "./hub.html",
  "./hub.webmanifest",
  "./icons/apple-touch-icon.png",
  "./icons/icon-16.png",
  "./icons/icon-32.png",
  "./icons/icon-48.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./icons/maskable.svg",
  "./index.html",
  "./js/01-codigo.js",
  "./js/02-jszip-min.js",
  "./js/03-core.js",
  "./js/04-ia.js",
  "./js/05-segredos.js",
  "./js/06-nuvem-embutida.js",
  "./js/07-nuvem-neon.js",
  "./js/08-conta-neon-embutida.js",
  "./js/09-conta-neon.js",
  "./js/10-reconhecer.js",
  "./js/11-online.js",
  "./js/12-nuvem.js",
  "./js/13-entrada.js",
  "./js/14-banco.js",
  "./js/15-saldo-comum.js",
  "./js/16-saldo.js",
  "./js/17-voz.js",
  "./js/18-internet.js",
  "./js/19-drive.js",
  "./js/20-importar.js",
  "./js/21-texto.js",
  "./js/22-regras.js",
  "./js/23-motor.js",
  "./js/24-processar.js",
  "./js/25-editor.js",
  "./js/26-docx.js",
  "./js/27-conversa.js",
  "./js/28-voz-conversa.js",
  "./js/29-clientes.js",
  "./js/30-bd.js",
  "./js/31-documentos.js",
  "./js/32-github.js",
  "./js/33-biblioteca.js",
  "./js/34-restaurar.js",
  "./js/35-playground-replit.js",
  "./js/36-codigos.js",
  "./js/37-ferramentas.js",
  "./js/38-config.js",
  "./js/39-app.js",
  "./js/40-codigo.js",
  "./js/41-tema.js",
  "./js/42-codigo.js",
  "./js/43-janela-pc.js",
  "./manifest.json",
  "./PLANO.md"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(GUARDAR.map((u) => c.add(u).catch(() => null)))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Primeiro a internet (sempre a versão nova); sem internet, a cópia guardada.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      // Igual ao Workbox da Replit: página que não existe (rota do app) abre o index
      if (res.status === 404 && req.mode === 'navigate') return caches.match('./').then((r) => r || fetch('./'));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
