// Aumente a versão a cada atualização dos arquivos (v1 -> v2 -> v3 ...)
const CACHE = 'robles-v21';
const FILES = [
  './', './index.html', './style.css', './manifest.webmanifest',
  './styles/tokens.css', './styles/base.css', './styles/hud.css',
  './styles/controls.css', './styles/global-bars.css', './styles/home.css', './styles/inspector.css',
  './styles/theme.css', './styles/brush-studio.css',
  './styles/vetor.css',   
  './styles/pixel.css',
  './styles/3d.css',

   './styles/video/video.css', './styles/video/primarias.css', './styles/video/secundarias.css'

  './js/padrao/01-icons.js', './js/padrao/02-core-bridge.js', './js/padrao/03-robli-document.js', './js/padrao/04-compositor-2d.js'
  './js/ui/01-personas.js', './js/ui/02-toolbars.js',
  './js/ui/toolbars/panels/bottom/selection.js',   './js/ui/toolbars/panels/bottom/bezier.js', './js/ui/toolbars/panels/bottom/stroke.js',
  './js/ui/toolbars/panels/bottom/color.js', './js/ui/toolbars/panels/bottom/forms.js',
  './js/ui/toolbars/panels/bottom/typography.js', './js/ui/toolbars/panels/bottom/adjust-transform.js',
  './js/ui/toolbars/panels/top/01-undo.js', './js/ui/toolbars/panels/top/02-copy.js',
  './js/ui/toolbars/panels/top/03-paste.js', './js/ui/toolbars/panels/top/04-group.js',
  './js/ui/toolbars/panels/top/05-snap.js', './js/ui/toolbars/panels/top/06-delete.js', './js/ui/toolbars/panels/top/07-redo.js',
  './js/ui/toolbars/01-global-top.js', './js/ui/toolbars/02-global-bottom.js',
  './js/ui/toolbars/03-tool-popovers.js',
  './js/ui/03-toolbar-shell.js', './js/ui/03-drawers.js',
  './js/ui/04-viewport-engine.js', './js/ui/05-home.js', './js/ui/06-context-panels.js', './js/ui/paint-sliders.js',

  './js/inspector/00-inspector.js', './js/inspector/01-layers.js', './js/inspector/02-history.js',
  './js/inspector/03-settings.js', './js/inspector/04-importar.js',


  './js/modulos/vetor/padrao/pen.js',

  './js/modulos/vetor/tipografia/calibre.js',

  './js/modulos/vetor/layout/paper.js',




  './js/modulos/pixel/manipulacao/liquidify.js',

  './js/modulos/pixel/fotografia/curva-tonal.js',

  './js/modulos/pixel/pintura/brush.js',
  './js/modulos/pixel/pintura/smudge.js',
  './js/modulos/pixel/pintura/eraser.js',
  './js/modulos/pixel/pintura/brush-studio.js',






  './js/modulos/video/estagios/clipe/01-ferramentas-primarias-secundarias.js',
  './js/modulos/video/estagios/clipe/02-sliders.js',
  './js/modulos/video/estagios/animation/01-ferramentas-primarias-secundarias.js',
  './js/modulos/video/estagios/animation/02-sliders.js',
  './js/modulos/video/estagios/audio/01-ferramentas-primarias-secundarias.js',
  './js/modulos/video/estagios/audio/02-sliders.js',


  './js/modulos/3d/estagios/parametricos/01-ferramentas-primarias-secundarias.js',
  './js/modulos/3d/estagios/parametricos/02-sliders.js',

  './js/modulos/3d/estagios/hard-surface/01-ferramentas-primarias-secundarias.js',
  './js/modulos/3d/estagios/hard-surface/02-sliders.js',

  './js/modulos/3d/estagios/escultura/01-ferramentas-primarias-secundarias.js',
  './js/modulos/3d/estagios/escultura/02-sliders.js',

  './js/modulos/3d/estagios/renderizacao/metal.js',

  './js/modulos/video/video.js',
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