// Google Analytics 4, dimuat di semua halaman. Measurement ID cukup diubah di sini.
// Jangan pasang tag GA4 dengan ID yang sama lewat Google Tag Manager: kunjungan akan tercatat dua kali.
(function () {
  var id = 'G-K0NEHMXG8K';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.appendChild(script);
})();
