// Aumente a versão a cada atualização dos arquivos (v1 -> v2 -> v3 ...)
const CACHE = 'robles-v16';
const FILES = [
  './', './index.html', './style.css', './manifest.webmanifest',
  './styles/tokens.css', './styles/base.css', './styles/hud.css',
  './styles/controls.css', './styles/home.css', './styles/inspector.css',
  './styles/theme.css',
  './js/padrao/01-icons.js', './js/padrao/02-core-bridge.js', './js/padrao/03-robli-document.js',
  './js/ui/01-personas.js', './js/ui/02-toolbars.js',
  './js/ui/toolbars/panels/bottom/01-selection.js', './js/ui/toolbars/panels/bottom/02-stroke.js',
  './js/ui/toolbars/panels/bottom/03-color.js', './js/ui/toolbars/panels/bottom/04-move.js',
  './js/ui/toolbars/panels/bottom/05-typography.js', './js/ui/toolbars/panels/bottom/06-adjust-transform.js',
  './js/ui/toolbars/panels/top/01-undo.js', './js/ui/toolbars/panels/top/02-copy.js',
  './js/ui/toolbars/panels/top/03-paste.js', './js/ui/toolbars/panels/top/04-group.js',
  './js/ui/toolbars/panels/top/05-snap.js', './js/ui/toolbars/panels/top/06-redo.js',
  './js/ui/toolbars/01-global-top.js', './js/ui/toolbars/02-global-bottom.js',
  './js/ui/toolbars/03-tool-popovers.js',
  './js/ui/03-toolbar-shell.js', './js/ui/03-drawers.js',
  './js/ui/04-viewport-engine.js', './js/ui/05-home.js', './js/ui/06-context-panels.js',
  './js/inspector/00-inspector.js', './js/inspector/01-layers.js', './js/inspector/02-history.js',
  './js/inspector/03-settings.js', './js/inspector/04-importar.js', './js/inspector/05-presets.js',
  './js/inspector/06-style.js', './js/inspector/07-export.js',
  './js/modulos/vetor/estagios/padrao/01-move.js',
  './js/modulos/vetor/estagios/padrao/02-artboard.js',
  './js/modulos/vetor/estagios/padrao/03-corner.js',
  './js/modulos/vetor/estagios/padrao/04-contour.js',
  './js/modulos/vetor/estagios/padrao/05-formas.js',
  './js/modulos/vetor/estagios/padrao/02-sliders.js',
  './js/modulos/vetor/estagios/tipografia/02-sliders.js',
  './js/modulos/vetor/estagios/layout/02-sliders.js',
  './js/modulos/pixel/estagios/manipulacao/01-ferramentas-primarias-secundarias.js',
  './js/modulos/pixel/estagios/manipulacao/02-sliders.js',
  './js/modulos/pixel/estagios/fotografia/01-ferramentas-primarias-secundarias.js',
  './js/modulos/pixel/estagios/fotografia/02-sliders.js',
  './js/modulos/pixel/estagios/pintura/01-ferramentas-primarias-secundarias.js',
  './js/modulos/pixel/estagios/pintura/02-sliders.js',
  './js/modulos/video/estagios/clipe/01-ferramentas-primarias-secundarias.js',
  './js/modulos/video/estagios/clipe/02-sliders.js',
  './js/modulos/video/estagios/motion/01-ferramentas-primarias-secundarias.js',
  './js/modulos/video/estagios/motion/02-sliders.js',
  './js/modulos/video/estagios/3d/01-ferramentas-primarias-secundarias.js',
  './js/modulos/video/estagios/3d/02-sliders.js',
  './js/modulos/3d/estagios/parametricos/01-ferramentas-primarias-secundarias.js',
  './js/modulos/3d/estagios/parametricos/02-sliders.js',
  './js/modulos/3d/estagios/hard-surface/01-ferramentas-primarias-secundarias.js',
  './js/modulos/3d/estagios/hard-surface/02-sliders.js',
  './js/modulos/3d/estagios/escultura/01-ferramentas-primarias-secundarias.js',
  './js/modulos/3d/estagios/escultura/02-sliders.js',
  './js/modulos/3d/estagios/renderizacao/01-ferramentas-primarias-secundarias.js',
  './js/modulos/3d/estagios/renderizacao/02-sliders.js',
  './js/modulos/3d/estagios/renderizacao/03.metal.js',
  './js/modulos/vetor/vetor.js',
  './js/modulos/pixel/pixel.js', './js/modulos/video/video.js', './js/modulos/3d/3d.js',
  './icons/icon-192.png', './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      Promise.all(FILES.map((f) => c.add(f).catch(() => {}))) // um arquivo ausente não derruba a instalação
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Rede primeiro (pega atualizações); se estiver offline, usa o cache
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then((hit) => hit || caches.match('./index.html')))
  );
});