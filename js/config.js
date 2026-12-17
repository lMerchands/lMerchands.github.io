/*
 * Site configuration. Edit values here; no build step.
 * Loaded before i18n.js and main.js.
 */
window.SITE_CONFIG = {
  // Role title shown in the hero and the page title (leaning "ML Engineer"; confirm before publishing).
  title: 'ML Engineer',

  email: 'jmerchan.ds@gmail.com',

  // Route / contact section (js/contact.js). See README: "Connect the schedule form to Google Forms".
  contact: {
    email: 'jmerchan.ds@gmail.com',
    linkedin: 'https://www.linkedin.com/in/juan-merchan-ds',
    github: 'https://github.com/lMerchands',
    schedule: {
      durationMin: 20,
      // Bogota time (UTC-5), 24h "HH:MM". One chip per slot, weekdays only.
      slots: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
      timezoneLabel: 'Bogotá (UTC−5)',
      // Leave action null until the Google Form exists: the form then opens the visitor's mail app instead.
      googleForm: {
        action: 'https://docs.google.com/forms/d/e/1FAIpQLSe38waXC14xEN4rEBh6pCuz4XBz3KcaF_VS9N_3JtD0BIa4oQ/formResponse',
        fields: {
          name: 'entry.257394585',
          email: 'entry.1451302018',
          company: 'entry.395676949',
          topic: 'entry.343055772',
          day: 'entry.1622207407',
          time: 'entry.1009259065',
          message: 'entry.1408885926'
        }
      }
    }
  },

  // CV download buttons. Keep enabled:false until the PDFs exist in assets/cv/.
  cv: {
    enabled: false,
    en: 'assets/cv/Juan-Merchan-CV-en.pdf',
    es: 'assets/cv/Juan-Merchan-CV-es.pdf',
    pt: 'assets/cv/Juan-Merchan-CV-pt.pdf'
  },

  // Route /services/
  services: {
    diagnosticPriceCOP: null, // number, e.g. 150000. null renders upfront-agreed pricing wording
    formUrl: null,            // optional external Google Form URL; null uses the embedded 3-question form in #contact
    googleForm: {
      action: null,
      fields: {
        service: null,
        details: null,
        name: null,
        channel: null,
        contact: null,
        timeWindow: null
      }
    }
  }
};
