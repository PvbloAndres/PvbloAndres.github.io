/* ============================================================
   CONFIGURACIÓN · Tayko Labs · Landing de diagnóstico
   Cambia solo estos valores y vuelve a subir la carpeta.
   ============================================================ */
window.TAYKO = {
  // Número de WhatsApp con código de país, sin + ni espacios. Ej: "56912345678"
  // Si lo dejas vacío, los botones de WhatsApp no se muestran.
  whatsapp: "56935964731",

  // Correo de contacto que aparece en la página
  correo: "taykolabs02@gmail.com",

  // Dónde llegan los formularios. Con FormSubmit llegan a tu correo.
  // Si publicas en Netlify, déjalo vacío ("") y se usa Netlify Forms.
  formulario: "https://formsubmit.co/ajax/d5760960e30a4ffb383bf22ec9d9247d",

  // Instagram (sin @)
  instagram: "taykolabs",

  // Google Ads / Analytics: ID de la etiqueta (ej. "AW-123456789" o "G-XXXXXXX"). Vacío = desactivado.
  googleTag: "",
  // Conversión de Google Ads (ej. "AW-123456789/AbCdEfGh"). Se registra en gracias.html.
  googleConversion: "",

  // Píxel de Meta (solo números). Vacío = desactivado.
  metaPixel: ""
};

/* ---- No necesitas tocar nada de aquí hacia abajo ---- */
(function () {
  var c = window.TAYKO;
  if (c.googleTag) {
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(c.googleTag);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', c.googleTag);
  }
  if (c.metaPixel) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', c.metaPixel); fbq('track', 'PageView');
  }
  window.taykoWa = function (texto) {
    return c.whatsapp ? 'https://wa.me/' + c.whatsapp + '?text=' + encodeURIComponent(texto || 'Hola Tayko Labs, quiero mi diagnóstico gratis.') : '';
  };
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-wa]').forEach(function (a) {
      var url = window.taykoWa(a.getAttribute('data-wa'));
      if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; } else { a.hidden = true; }
    });
    document.querySelectorAll('[data-correo]').forEach(function (a) { a.href = 'mailto:' + c.correo; a.textContent = c.correo; });
    document.querySelectorAll('[data-ig]').forEach(function (a) { a.href = 'https://www.instagram.com/' + c.instagram + '/'; a.textContent = '@' + c.instagram; });
  });
})();
