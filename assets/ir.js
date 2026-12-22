// Links cortos para las bios: finigame.cl/ig, /tiktok, /fb… Cada cuenta tiene el
// suyo, y la tienda recibe de qué cuenta viene la persona. No guarda nada.
// Para sumar una cuenta: una línea aquí y una copia de la carpeta ig/ con ese nombre.
(function () {
  // Provider token de App Store Connect (Analytics → Acquisition → Campaigns → +).
  // Es el número que va en pt=. Sin él, iPhone abre la tienda igual, pero Apple no
  // cuenta de qué cuenta viene la persona.
  var APPLE_PT = '';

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
  if (ios) location.replace(apple.href);
  else if (/Android/.test(ua)) location.replace(play.href);
})();
