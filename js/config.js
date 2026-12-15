/*
 * Site configuration. Edit values here; no build step.
 * Loaded before i18n.js and main.js.
 */
window.SITE_CONFIG = {
  // Role title shown in the hero and the page title (leaning "ML Engineer"; confirm before publishing).
  title: 'ML Engineer',

  email: 'jmerchan.ds@gmail.com',

  // CV download buttons. Keep enabled:false until the PDFs exist in assets/cv/.
  cv: {
    enabled: false,
    en: 'assets/cv/Juan-Merchan-CV-en.pdf',
    es: 'assets/cv/Juan-Merchan-CV-es.pdf',
    pt: 'assets/cv/Juan-Merchan-CV-pt.pdf'
  },

  // Route /services/
  services: {
    diagnosticPriceCOP: null, // number, e.g. 150000. null renders "COP - to be confirmed" (.todo-price)
    formUrl: null             // Google Form URL. null falls back to a mailto: link
  }
};
