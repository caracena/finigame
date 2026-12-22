// Links cortos para las bios: finigame.cl/ig, /tiktok, /fb… Cada cuenta tiene el
// suyo, y la tienda recibe de qué cuenta viene la persona. Cada visita suma uno en el
// panel (Métricas → Links de descarga), sin guardar quién entró.
// Para sumar una cuenta: una línea aquí, una copia de la carpeta ig/ con ese nombre
// y una fila en la tabla download_links de la base.
(function () {
  // Provider token de App Store Connect (Analytics → Acquisition → Campaigns → +).
  // Es el número que va en pt=. Sin él, iPhone abre la tienda igual, pero Apple no
  // cuenta de qué cuenta viene la persona.
  var APPLE_PT = '';

  // La misma llave pública que ya va dentro de la app.
  var API = 'https://api.finigame.cl/rest/v1/rpc/count_link_visit';
  var API_KEY = 'sb_publishable_Td5ZgmUuBGXd0cbmqGwFcl_Bup7Pkhu';

  // carpeta: [red, cuenta]
  var CUENTAS = {
    'ig': ['instagram', 'finigame'],
    'tiktok': ['tiktok', 'finigame'],
    'fb': ['facebook', 'finigame'],
    'linkedin': ['linkedin', 'finigame'],
    'fc-ig': ['instagram', 'finanzaschile'],
    'fc-tiktok': ['tiktok', 'finanzaschile'],
    'youtube': ['youtube', 'finanzaschile']
  };

  var carpeta = location.pathname.split('/').filter(Boolean)[0] || '';
  var cuenta = CUENTAS[carpeta.toLowerCase()];
  var play = document.getElementById('play');
  var apple = document.getElementById('apple');

  if (cuenta) {
    // Play Console muestra «UTM source» (la red) y «UTM campaign» (la cuenta).
    play.href += '&referrer=' + encodeURIComponent(
      'utm_source=' + cuenta[0] + '&utm_medium=social&utm_campaign=' + cuenta[1]);
    if (APPLE_PT) {
      apple.href += '?pt=' + APPLE_PT + '&ct=' + encodeURIComponent(cuenta.join(' ')) + '&mt=8';
    }
  }

  // En el teléfono va directo a su tienda; los botones quedan por si la app de la
  // red social no deja abrirla. En el computador se elige.
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = !ios && /Android/.test(ua);
  var tienda = ios ? apple.href : android ? play.href : null;

  function abrir() {
    if (!tienda) return;
    var url = tienda;
    tienda = null; // una sola vez
    location.replace(url);
  }

  // Cuenta la visita y abre la tienda. Si el servidor tarda o falla, la abre igual.
  setTimeout(abrir, 800);
  if (!cuenta || !window.fetch) return abrir();
  fetch(API, {
    method: 'POST',
    keepalive: true,
    headers: { apikey: API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_slug: carpeta.toLowerCase(), p_device: ios ? 'iphone' : android ? 'android' : 'computer' })
  }).then(abrir, abrir);
})();
