/* Study app offline cache.
   Pages (html, icons, settings) are kept per version. Pictures, sounds and fonts are kept in one shared cache,
   each tagged with a hash of its content, so an update downloads only the files that changed.
   Audio is served in byte ranges, which Safari needs to play cached sound. */
var VERSION = 'study-bc5b8976eac7';
var ASSETS = 'study-assets';
var PAGES = ["./", "dc.js", "fonts/fonts.css", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "ipad.html", "manifest.webmanifest", "phone.html"];      // urls
var STATIC = [["a/0015071a42be6c56a054e8bdcf3c5833.svg", "c6fa293532ebc1fe"], ["a/00ea9adc99fe13b2bacfc115f42e2e93.svg", "74218ad03296cfa1"], ["a/01130527954cdb7659e718f5d31d21eb.svg", "9738dfb8ef8eba5d"], ["a/07015ab2f5201f11febb5211e8ec0d93.svg", "ff7c396abae50ea6"], ["a/0e50b016a3b505fe8391c3533cf8e16b.svg", "facd2e2252f894b5"], ["a/137b57cb436829fba397d7c06c7ba4d1.svg", "e7df51c4af613797"], ["a/1937e4a0d6e2fe11f68859da6c1d0e37.svg", "8674ae2f7082808f"], ["a/1b01a82d885e9b9759a9fb3f2d1dd4c4.svg", "5629e2189e7ec1f0"], ["a/1b806d0d7625306620c430752b88b8ad.m4a", "4827c9e7c17791a7"], ["a/1fc58ed4fb1448a60439a485cfae8491.svg", "425908bd31f091cd"], ["a/202fb46a353c19cebd691477fcb9fc26.m4a", "854d69b2dbc65c4f"], ["a/20d66484fe8f4a75d23484efae4538ba.svg", "572f45ec0bfa869c"], ["a/219d1645a955302755e74141ad7364d2.m4a", "514699f35a2cde8f"], ["a/223a7fb76b193de5a26fcac96c601fd8.svg", "99064933f7aec24c"], ["a/269996df8e963f403878b9c41f08243f.svg", "eadba93730ab88eb"], ["a/2870b7e55f27504c21865b7b44b441ad.svg", "bb800d063f6ecf9f"], ["a/2a5e13893cad62c800468b6c30975928.svg", "fb1dacb34a49673f"], ["a/2aa4a7615d054038caff3731d2e83eaa.svg", "67fc52c209145fac"], ["a/2c2b98521a0bb4ad1bd395933395af70.svg", "161e78555481789b"], ["a/2d16e2d353797a9d1f578362e05a8415.svg", "4a72598b3c28cbbf"], ["a/2fa0065ef9e6457ffaa627b2f36d5b46.svg", "e7aa9c631f156000"], ["a/34eea537365a3cc7ee4272a47f905306.svg", "5bcfb24c44f64297"], ["a/3b0ea50eac9c74b545232897250ec764.svg", "3588fd2f50c6bc62"], ["a/3d971a234956dd1129a300918e370f27.jpg", "6abb3f410a06b09e"], ["a/3f3bfeab5df05f6cd12f0c28e66d41cb.svg", "4cc75791133a4ef5"], ["a/40e9dfffac812c365fecdb38a27c660c.m4a", "573beecc7c0b36bb"], ["a/45c98794f7a70e8ccb1d66e2f716105a.svg", "75636bd21a5807f6"], ["a/4aac2085a047ae34b0220bd72fe41188.m4a", "cebfe5d14196d6f1"], ["a/4bd6d3ffcc4b0af8c60f68dd598614f6.svg", "f12cf78e852d0ab0"], ["a/4c449b69c089686d09a35f991376ba6a.m4a", "41917ba1a50a9642"], ["a/50decbb442991b937065b4a58f719bc9.svg", "bde505dc07d70dad"], ["a/53d6bf46b2692a8dd84b98540e048ac8.m4a", "dd23cbf2f32c3647"], ["a/572e4a706a5988dc0a3783135388fa0d.m4a", "1939dbae8eb9db53"], ["a/5cbf447f270a01e8f37a07343a7c225a.svg", "cdc35da6a560a282"], ["a/616adf4c8a8130754ded794d97682002.svg", "df4e1f4db9a15f07"], ["a/677b7bc382b4836fc712fd79fa76ab70.svg", "10a0a84533e25761"], ["a/68aaa23e8960d50a0fffa0570e2cb482.svg", "fc8d036d8a1ec70f"], ["a/69b48534012b4227398d4d6aca0c46dc.svg", "2d6da6236d2a65b4"], ["a/6b21fd140e0d9e5b5ff3e1fefc04df10.svg", "d54eeb9f75a01309"], ["a/6d231f06b85f8e78674c10afc240b450.svg", "f28c9f1065bed111"], ["a/721ece6a46681ab828f650debc389338.svg", "e9eec3a91c3855db"], ["a/7263bf38ebcc45f23395eeb193d14ab6.svg", "056eb5f63913d193"], ["a/73bfa283a7aff5f7f4631911bd6143a8.svg", "96c6914f61f30c05"], ["a/74be5e369f105c7d33675083db3d5577.svg", "533ad2f75c12cbb8"], ["a/793e28a54e53d49eb09650d97577e8c4.svg", "4970f7e3142b5f32"], ["a/7bcebaa594c204efa430deb1110026cd.svg", "84e2ed72891b0e26"], ["a/7c42b093eb447286498488c25f945d21.svg", "5e940ffc06aa38c9"], ["a/7fae8ee933d4bf5560a4666245ee7e7b.m4a", "676ea4f29b0711be"], ["a/874c6b21be1e36bfcdb4f032af3acc45.svg", "270643d2a53b632d"], ["a/88af784714e618481c1fb8f3297d4a58.svg", "4a79a75d88d367c6"], ["a/89d6fb2747c18acd186154f235e42ee0.m4a", "9548f4d86a7c6ee0"], ["a/8a847d850ef1cdd6070376358a1c37d0.m4a", "2d1b200811c339c4"], ["a/8adb8da61fd86496cefe56a3706db425.m4a", "744b05041a69619a"], ["a/8c7512975bc668d721ba919aede15d2d.svg", "2e332839820573a0"], ["a/91ffb40cf5e9311756f919868c4d5d88.svg", "e2dbe6d78c82e38a"], ["a/936ed1799983a85ae3b94447500663a1.svg", "4b604e9d7a405bbb"], ["a/99eab8dc2cd8205f95c4e38bb71d18b0.svg", "a8b9669d63e51156"], ["a/9b6f336fb4065f3d31072f6565af07ef.svg", "9d2d9606859f659b"], ["a/9c7cb616b9f33f1a45b8c2eb0cd3a29d.m4a", "761578728e36d730"], ["a/9d6e3b682f1bdcf9839e8c4fdee7fde7.m4a", "f0eb120bb6c19517"], ["a/9db824d92750e04be0b32790106b3c35.svg", "fc0a880d92504613"], ["a/abf417059a0e6263be8c46a3e104b383.svg", "21cc3a05004c0fcd"], ["a/ad2b955db0fa6cb2080bb0813713b877.svg", "4867b27695649f62"], ["a/ae446ec9ed47bc067f86cc28791f1a52.svg", "2926450619d23f82"], ["a/b180f88490faf7924c68deda4c6c75d3.svg", "0d4dfe6467ec4d52"], ["a/bc441780ee46285c9d77ce78997f289e.m4a", "b4c1e3452bdfefb1"], ["a/be727e191c8905232d50c8ed33eb311c.svg", "0c3ca928a03154f4"], ["a/be9187f872d6d2c91e503ac310899289.svg", "e49ed32e466d2978"], ["a/c5e86cf43768947cae09f24d10775d44.m4a", "b969915939033506"], ["a/c9a1006dd1bd2a8f5da07896b05e039e.m4a", "4a2ae6d097e988ee"], ["a/cdb94c48edac50465cce182fe7b88419.m4a", "c852e964e1f44493"], ["a/cf26d941facd4306208522326827ac31.m4a", "58a6a5bba4126c1d"], ["a/d07272caa74cad8b37950c814bca2835.svg", "0b35c54121c13e7d"], ["a/d20b9650691d53beaea625babc4ad6fa.svg", "c7c156bc82384378"], ["a/d3b8687a831e88f648e5908a2bab4219.m4a", "f678c9d93a61ed0e"], ["a/d9ba58025c5eb99abcdd25fce187e1b9.svg", "963245ef6f324aab"], ["a/dc123c681ab94192c3abf3c93f33d40e.svg", "27e1479f3b03a128"], ["a/ddf1a33f9be38d47cce7e45d73ef4ff8.svg", "13065596bacab62b"], ["a/e1c6545750a5a9248b995df1a0ce80e4.svg", "efd04ba40a961276"], ["a/e216222eb8d58fbad1d4cce5f22961e7.svg", "fbec8480c79dfe78"], ["a/e39305cd589bafe72dd1985fe20df0eb.m4a", "717e1a2e5e772b02"], ["a/e3c762973d7dca1b3678bbe94176df27.m4a", "e3c045e4aab59db8"], ["a/ec7f2895d4f1085908d771996f15e8a3.svg", "7b8905618537cee6"], ["a/f80390f5c872f274e3bd9e96ecd3db63.m4a", "ea1afc98eaeec947"], ["a/fb6d47db6e2798e42749e0aa7bae8f9d.m4a", "0f3e633e5ed9f14b"], ["a/ffa50bfe91403ef218683fbfb272a2ea.svg", "82df724e1beb299e"], ["fonts/inter-greek-400-normal.woff2", "c15ddd00a9927b56"], ["fonts/inter-greek-600-normal.woff2", "9c5a897f9d9fcfe6"], ["fonts/inter-greek-700-normal.woff2", "737c6c91cd60372d"], ["fonts/inter-latin-400-normal.woff2", "8909904ab6c872eb"], ["fonts/inter-latin-600-normal.woff2", "f9a06e79cd3a2a20"], ["fonts/inter-latin-700-normal.woff2", "6f56409fd3d64bb8"], ["fonts/inter-latin-ext-400-normal.woff2", "6744a7f509ebc6ab"], ["fonts/inter-latin-ext-600-normal.woff2", "e4bdf67b0cd15ca9"], ["fonts/inter-latin-ext-700-normal.woff2", "143f9504f1377012"], ["fonts/space-grotesk-latin-700-normal.woff2", "35f8aec56cfd5cbf"], ["fonts/space-grotesk-latin-ext-700-normal.woff2", "7ce350b706d79c95"]];    // [url, content hash]
var TAG = 'X-Study-Hash';

function fresh(url) { return fetch(new Request(url, { cache: 'reload' })).then(function (r) { if (!r.ok) throw new Error(url + ' ' + r.status); return r; }); }

function tagged(r, hash) {
  return r.blob().then(function (b) {
    var h = new Headers(r.headers); h.set(TAG, hash);
    return new Response(b, { status: 200, statusText: 'OK', headers: h });
  });
}

self.addEventListener('install', function (e) {
  e.waitUntil(Promise.all([
    caches.open(VERSION).then(function (c) {
      return Promise.all(PAGES.map(function (u) { return fresh(u).then(function (r) { return c.put(u, r); }); }));
    }),
    caches.open(ASSETS).then(function (c) {
      return Promise.all(STATIC.map(function (f) {
        return c.match(f[0]).then(function (hit) {
          if (hit && hit.headers.get(TAG) === f[1]) return null;
          return fresh(f[0]).then(function (r) { return tagged(r, f[1]); }).then(function (r) { return c.put(f[0], r); });
        });
      }));
    })
  ]).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  var keep = {};
  STATIC.forEach(function (f) { keep[new URL(f[0], self.registration.scope).href] = 1; });
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('study-') === 0 && k !== VERSION && k !== ASSETS; }).map(function (k) { return caches.delete(k); }));
  }).then(function () {
    return caches.open(ASSETS).then(function (c) {
      return c.keys().then(function (reqs) { return Promise.all(reqs.filter(function (q) { return !keep[q.url]; }).map(function (q) { return c.delete(q); })); });
    });
  }).then(function () { return self.clients.claim(); }));
});

function ranged(req, res) {
  var m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m) return res;
  return res.arrayBuffer().then(function (buf) {
    var size = buf.byteLength, start = m[1] ? parseInt(m[1], 10) : 0, end = m[2] ? parseInt(m[2], 10) : size - 1;
    if (!m[1] && m[2]) { start = Math.max(0, size - parseInt(m[2], 10)); end = size - 1; }
    end = Math.min(end, size - 1);
    if (start > end || start >= size) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
    return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mp4', 'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
      'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (pages) {
    return pages.match(req.url, { ignoreSearch: true }).then(function (hit) {
      return hit || caches.open(ASSETS).then(function (a) { return a.match(req.url, { ignoreSearch: true }); });
    }).then(function (hit) {
      if (hit) return req.headers.get('range') ? ranged(req, hit) : hit;
      return fetch(req).catch(function () { return req.mode === 'navigate' ? pages.match('./') : Response.error(); });
    });
  }));
});
