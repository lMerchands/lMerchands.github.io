/*
 * Strings for EN / ES / PT (Brazilian Portuguese) as plain JS objects, so the site
 * works from file:// as well as over http. The HTML already contains the EN text
 * (progressive enhancement); this file swaps it when another language is active.
 *
 * Placeholders: {title} -> SITE_CONFIG.title, {price} -> diagnostic price (or the .todo-price marker).
 * Language rule: a stored choice (localStorage 'lang') wins on both routes;
 * otherwise EN on "/" and ES on "/services/".
 */
(function () {
  var cfg = window.SITE_CONFIG || {};
  var SUPPORTED = ['en', 'es', 'pt'];

  var STR = {
    en: {
      'skip': 'Skip to content',
      'hdr.lang': 'Language',
      'hdr.theme': 'Dark mode',
      'hdr.nav': 'Main navigation',
      'nav.projects': 'Projects',
      'nav.demo': 'Live demo',
      'nav.skills': 'Skills',
      'nav.contact': 'Contact',

      'home.meta.title': 'Juan Merchán — {title}',
      'home.meta.desc': 'Juan Merchán, {title}. Public projects in data engineering, time series, reinforcement learning and regulatory transparency, with a live demo.',
      'hero.title': '{title}',
      'hero.value': 'I build models from data and deploy them.',
      'hero.projects': 'View projects',
      'hero.contact': 'Contact',
      'cv.download': 'Download CV',

      'projects.h': 'Projects',
      'projects.intro': 'Public repositories. Each status line says what is documented today and what is still pending.',
      'label.status': 'Status',
      'link.repo': 'Repository',
      'link.live': 'Live site',
      'p1.desc': 'A reproducible pipeline that extracts PQRS (complaints) from datos.gov.co for supervised insurers and computes a complaint-to-policy disproportion index. The question: which insurers concentrate more complaints than their size implies.',
      'p1.status': 'Covers 38 entities (25 general insurers, 22 life insurers), as stated in the README. Live site available.',
      'p2.desc': 'A local PySpark pipeline that simulates streaming ingestion and builds Bronze, Silver and Gold layers with deduplication and a final HTML report, for credit events.',
      'p2.status': 'No volume figures documented yet.',
      'p3.desc': 'A Python library that downloads Yahoo Finance prices, plots and analyses time series (ACF/PACF, decomposition), forecasts with SARIMA and optimises portfolios (Markowitz, Merton, HRP, Black-Litterman).',
      'p3.status': 'Results section pending.',
      'p4.desc': 'Compares a random policy with a Soft Actor-Critic agent on Pendulum-v1. The README states that SAC reached much higher and more stable rewards than the random policy.',
      'p4.status': 'Qualitative result only; numbers pending.',
      'p5.desc': 'A PySpark notebook that analyses SECOP II public-procurement projects: territorial projects and the SGR and PGN funding sources.',
      'p5.status': 'Write-up pending.',
      'p6.desc': 'An AWS guardrail engine built with dbt and Docker.',
      'p6.status': 'Documentation in progress.',

      'demo.h': 'Live demo',
      'demo.intro': 'AnalisisSeguros, running on GitHub Pages.',
      'demo.title': 'AnalisisSeguros live demo',
      'demo.open': 'Open in a new tab',
      'demo.fallback': 'If the demo does not load here, open it in a new tab.',

      'skills.h': 'Skills',
      'skills.g1': 'Modelling',
      'skills.g1.v': 'Machine learning · Deep learning (PyTorch, TensorFlow/Keras, computer vision, NLP, LLMs, fine-tuning, Hugging Face) · Reinforcement learning',
      'skills.g2': 'Deployment and MLOps',
      'skills.g2.v': 'Dash · Streamlit · AWS',
      'skills.g3': 'Data engineering',
      'skills.g3.v': 'SQL · PySpark · Hadoop · Hive · dbt · Docker',
      'skills.g4': 'Analysis and visualisation',
      'skills.g4.v': 'Python · R · Excel · Power BI',
      'skills.g5': 'Time series, risk and space',
      'skills.g5.v': 'Time series · Risk modelling and DeFi volatility · Spatial statistics (QGIS, ArcGIS)',

      'contact.h': 'Contact',
      'contact.line': 'ML Engineer roles, remote or Bogotá-based. Happy to talk about models, pipelines and deployment.',
      'ct.copy': 'Copy email address',
      'ct.copied': 'Copied!',
      'ct.copyfail': 'Press Ctrl+C to copy',
      'ct.mail': 'or open in your mail app',
      'ct.newtab': '(opens in a new tab)',
      'ct.s.h': 'Schedule a {min}-minute call',
      'ct.s.intro': 'Pick a day and a time. I will reply by email to confirm.',
      'ct.f.name': 'Name',
      'ct.f.email': 'Email',
      'ct.f.company': 'Company or role (optional)',
      'ct.f.topic': 'What would you like to talk about?',
      'ct.t1': 'Hiring for a role',
      'ct.t2': 'A project',
      'ct.t3': 'Just saying hi',
      'ct.f.day': 'Preferred day',
      'ct.f.time': 'Preferred time',
      'ct.tz': 'Times are Bogotá time (UTC−5)',
      'ct.yourtime': 'Your time: {t}',
      'ct.f.msg': 'Short message (optional)',
      'ct.submit': 'Request call',
      'ct.sending': 'Sending…',
      'ct.hint.mail': 'Opens your email app with the details filled in.',
      'ct.privacy': 'Your details go to my Google account and are used only to reply to you.',
      'ct.ok': 'Request sent. I\'ll reply by email to confirm the time.',
      'ct.again': 'Send another',
      'ct.err.name': 'Enter your name.',
      'ct.err.email': 'Enter a valid email address.',
      'ct.err.day': 'Pick a day.',
      'ct.err.weekend': 'Pick a weekday, Monday to Friday.',
      'ct.err.past': 'Pick a day from tomorrow on.',
      'ct.err.time': 'Choose a time.',
      'ct.err.send': 'The request could not be sent.',
      'ct.mailopened': 'Your email app should open. If it does not, use this link:',
      'ct.mailfallback': 'Send it by email instead',
      'contact.email': 'Email',
      'contact.linkedin': 'LinkedIn',

      'footer.github': 'GitHub',
      'footer.linkedin': 'LinkedIn',
      'footer.services': 'Web pages for businesses in Bogotá',
      'footer.home': 'Technical portfolio',
      'footer.rights': '© 2026 Juan Merchán',

      'svc.meta.title': 'Web pages and data systems for businesses in Bogotá — Juan Merchán',
      'svc.meta.desc': 'Landing pages, catalogues, bookings and spreadsheet-to-database migrations for businesses in Bogotá. Start with a diagnostic that is discounted from the project if you hire me.',
      'svc.nav.services': 'Services',
      'svc.nav.how': 'How it works',
      'svc.nav.faq': 'FAQ',
      'svc.nav.contact': 'Contact',
      'svc.hero.h': 'Web pages and data systems for businesses in Bogotá',
      'svc.hero.sub': 'I turn the way your business works into something clear and online: a page that explains what you do, a catalogue that is easy to keep up to date, or a database instead of scattered spreadsheets.',
      'svc.cta': 'Tell me about your business',
      'svc.cta2': 'See how it works',
      'svc.mailSubject': 'Diagnostic request',
      'svc.list.h': 'What I can build for you',
      'svc.s1.h': 'Landing page',
      'svc.s1.d': 'A clear page that says what you do, who you help and how to reach you, ready to share with a single link.',
      'svc.s2.h': 'Catalogue',
      'svc.s2.d': 'Your products or services in one place, with photos and prices, organised so your customers find what they need.',
      'svc.s3.h': 'Bookings',
      'svc.s3.d': 'A way for your customers to book or ask for an appointment online, while you see everything in one place.',
      'svc.s4.h': 'Scale your data system',
      'svc.s4.d': 'If you keep everything in spreadsheets today, I move it into a database so the information is ordered, free of duplicates and easy to look up.',
      'svc.how.h': 'How it works',
      'svc.how1.h': 'Answer 3 questions',
      'svc.how1.d': 'A short form about your business. It takes a few minutes.',
      'svc.how2.h': 'Diagnostic call',
      'svc.how2.d': 'I call you to understand how you work today and what you need.',
      'svc.how3.h': 'Receive a proposal',
      'svc.how3.d': 'You get the scope, the price and the steps in writing, so you can decide calmly.',
      'svc.price': 'Diagnostic: {price}. If you hire me, that amount is discounted from the project, so the diagnostic is free for you.',
      'price.tbd': 'COP — to be confirmed',
      'svc.trust.h': 'Honest about where I am',
      'svc.trust.p': 'My first client project is coming, so I have no testimonials or client logos to show you yet. The diagnostic carries no risk: if we do not continue, you have lost nothing but a short call. What you can check is how I work with data.',
      'svc.trust.link': 'See my technical portfolio',
      'svc.faq.h': 'Questions',
      'svc.faq1.q': 'How long does it take?',
      'svc.faq1.a': 'It depends on the size of the project. After the diagnostic, the proposal includes an estimate in writing.',
      'svc.faq2.q': 'What do I need to have ready?',
      'svc.faq2.a': 'Only what you already use today: photos, product lists, spreadsheets. I will tell you what is missing as we go.',
      'svc.faq3.q': 'Where will my data live?',
      'svc.faq3.a': 'Before we start, we agree in writing where it is stored and who can see it.',
      'svc.faq4.q': 'Do I pay for the diagnostic if I do not hire you?',
      'svc.faq4.a': 'Yes, the diagnostic has a price ({price}). If you hire me, that amount is discounted from the project.',
      'svc.contact.h': 'Ready to start?',
      'svc.contact.p': 'Answer three questions about your business and I will call you.'
    },

    es: {
      'skip': 'Saltar al contenido',
      'hdr.lang': 'Idioma',
      'hdr.theme': 'Modo oscuro',
      'hdr.nav': 'Navegación principal',
      'nav.projects': 'Proyectos',
      'nav.demo': 'Demo en vivo',
      'nav.skills': 'Habilidades',
      'nav.contact': 'Contacto',

      'home.meta.title': 'Juan Merchán — {title}',
      'home.meta.desc': 'Juan Merchán, {title}. Proyectos públicos de ingeniería de datos, series de tiempo, aprendizaje por refuerzo y transparencia regulatoria, con demo en vivo.',
      'hero.title': '{title}',
      'hero.value': 'Construyo modelos a partir de datos y los despliego.',
      'hero.projects': 'Ver proyectos',
      'hero.contact': 'Contacto',
      'cv.download': 'Descargar CV',

      'projects.h': 'Proyectos',
      'projects.intro': 'Repositorios públicos. Cada línea de estado dice qué está documentado hoy y qué falta.',
      'label.status': 'Estado',
      'link.repo': 'Repositorio',
      'link.live': 'Sitio en vivo',
      'p1.desc': 'Un pipeline reproducible que extrae las PQRS (quejas) de datos.gov.co de las aseguradoras vigiladas y calcula un índice de desproporción entre quejas y pólizas. La pregunta: qué aseguradoras concentran más quejas de las que sugiere su tamaño.',
      'p1.status': 'Cubre 38 entidades (25 aseguradoras generales, 22 de vida), según el README. Sitio en vivo disponible.',
      'p2.desc': 'Un pipeline local en PySpark que simula ingesta en streaming y construye las capas Bronze, Silver y Gold con deduplicación y un reporte HTML final, sobre eventos de crédito.',
      'p2.status': 'Aún sin cifras de volumen documentadas.',
      'p3.desc': 'Una librería en Python que descarga precios de Yahoo Finance, grafica y analiza series de tiempo (ACF/PACF, descomposición), pronostica con SARIMA y optimiza portafolios (Markowitz, Merton, HRP, Black-Litterman).',
      'p3.status': 'Sección de resultados pendiente.',
      'p4.desc': 'Compara una política aleatoria con un agente Soft Actor-Critic en Pendulum-v1. El README indica que SAC alcanzó recompensas mucho más altas y estables que la política aleatoria.',
      'p4.status': 'Solo resultado cualitativo; cifras pendientes.',
      'p5.desc': 'Un notebook en PySpark que analiza los proyectos de contratación pública del SECOP II: proyectos territoriales y las fuentes de financiación SGR y PGN.',
      'p5.status': 'Documento de análisis pendiente.',
      'p6.desc': 'Un motor de guardrails sobre AWS construido con dbt y Docker.',
      'p6.status': 'Documentación en curso.',

      'demo.h': 'Demo en vivo',
      'demo.intro': 'AnalisisSeguros, funcionando en GitHub Pages.',
      'demo.title': 'Demo en vivo de AnalisisSeguros',
      'demo.open': 'Abrir en una pestaña nueva',
      'demo.fallback': 'Si la demo no carga aquí, ábrela en una pestaña nueva.',

      'skills.h': 'Habilidades',
      'skills.g1': 'Modelado',
      'skills.g1.v': 'Machine learning · Deep learning (PyTorch, TensorFlow/Keras, visión por computador, NLP, LLMs, fine-tuning, Hugging Face) · Aprendizaje por refuerzo',
      'skills.g2': 'Despliegue y MLOps',
      'skills.g2.v': 'Dash · Streamlit · AWS',
      'skills.g3': 'Ingeniería de datos',
      'skills.g3.v': 'SQL · PySpark · Hadoop · Hive · dbt · Docker',
      'skills.g4': 'Análisis y visualización',
      'skills.g4.v': 'Python · R · Excel · Power BI',
      'skills.g5': 'Series de tiempo, riesgo y espacio',
      'skills.g5.v': 'Series de tiempo · Modelado de riesgo y volatilidad en DeFi · Estadística espacial (QGIS, ArcGIS)',

      'contact.h': 'Contacto',
      'contact.line': 'Roles de ML Engineer, en remoto o desde Bogotá. Con gusto hablo de modelos, pipelines y despliegue.',
      'ct.copy': 'Copiar dirección de correo',
      'ct.copied': '¡Copiado!',
      'ct.copyfail': 'Pulsa Ctrl+C para copiar',
      'ct.mail': 'o abrir en tu app de correo',
      'ct.newtab': '(se abre en una pestaña nueva)',
      'ct.s.h': 'Agenda una llamada de {min} minutos',
      'ct.s.intro': 'Elige un día y una hora. Te respondo por correo para confirmar.',
      'ct.f.name': 'Nombre',
      'ct.f.email': 'Correo',
      'ct.f.company': 'Empresa o cargo (opcional)',
      'ct.f.topic': '¿De qué te gustaría hablar?',
      'ct.t1': 'Contratar para un rol',
      'ct.t2': 'Un proyecto',
      'ct.t3': 'Solo saludar',
      'ct.f.day': 'Día preferido',
      'ct.f.time': 'Hora preferida',
      'ct.tz': 'Las horas son de Bogotá (UTC−5)',
      'ct.yourtime': 'Tu hora: {t}',
      'ct.f.msg': 'Mensaje corto (opcional)',
      'ct.submit': 'Solicitar llamada',
      'ct.sending': 'Enviando…',
      'ct.hint.mail': 'Abre tu app de correo con los datos ya escritos.',
      'ct.privacy': 'Tus datos llegan a mi cuenta de Google y los uso solo para responderte.',
      'ct.ok': 'Solicitud enviada. Te responderé por correo para confirmar la hora.',
      'ct.again': 'Enviar otra',
      'ct.err.name': 'Escribe tu nombre.',
      'ct.err.email': 'Escribe un correo válido.',
      'ct.err.day': 'Elige un día.',
      'ct.err.weekend': 'Elige un día entre lunes y viernes.',
      'ct.err.past': 'Elige un día desde mañana.',
      'ct.err.time': 'Elige una hora.',
      'ct.err.send': 'No se pudo enviar la solicitud.',
      'ct.mailopened': 'Tu app de correo debería abrirse. Si no, usa este enlace:',
      'ct.mailfallback': 'Enviar por correo',
      'contact.email': 'Correo',
      'contact.linkedin': 'LinkedIn',

      'footer.github': 'GitHub',
      'footer.linkedin': 'LinkedIn',
      'footer.services': 'Páginas web para negocios en Bogotá',
      'footer.home': 'Portafolio técnico',
      'footer.rights': '© 2026 Juan Merchán',

      'svc.meta.title': 'Páginas web y sistemas de datos para negocios en Bogotá — Juan Merchán',
      'svc.meta.desc': 'Páginas de aterrizaje, catálogos, reservas y migración de hojas de cálculo a base de datos para negocios en Bogotá. Empieza con un diagnóstico que se descuenta del proyecto si me contratas.',
      'svc.nav.services': 'Servicios',
      'svc.nav.how': 'Cómo funciona',
      'svc.nav.faq': 'Preguntas',
      'svc.nav.contact': 'Contacto',
      'svc.hero.h': 'Páginas web y sistemas de datos para negocios en Bogotá',
      'svc.hero.sub': 'Convierto la forma en que funciona tu negocio en algo claro y en línea: una página que explica lo que haces, un catálogo fácil de mantener al día, o una base de datos en lugar de hojas de cálculo sueltas.',
      'svc.cta': 'Cuéntame de tu negocio',
      'svc.cta2': 'Mira cómo funciona',
      'svc.mailSubject': 'Solicitud de diagnóstico',
      'svc.list.h': 'Lo que puedo construir para ti',
      'svc.s1.h': 'Página de presentación',
      'svc.s1.d': 'Una página clara que dice qué haces, a quién ayudas y cómo contactarte, lista para compartir con un solo enlace.',
      'svc.s2.h': 'Catálogo',
      'svc.s2.d': 'Tus productos o servicios en un solo lugar, con fotos y precios, ordenados para que tus clientes encuentren lo que necesitan.',
      'svc.s3.h': 'Reservas',
      'svc.s3.d': 'Una forma para que tus clientes reserven o pidan una cita en línea, mientras tú ves todo en un solo lugar.',
      'svc.s4.h': 'Haz crecer tu sistema de datos',
      'svc.s4.d': 'Si hoy llevas todo en hojas de cálculo, lo paso a una base de datos para que la información quede ordenada, sin duplicados y fácil de consultar.',
      'svc.how.h': 'Cómo funciona',
      'svc.how1.h': 'Responde 3 preguntas',
      'svc.how1.d': 'Un formulario corto sobre tu negocio. Toma unos minutos.',
      'svc.how2.h': 'Llamada de diagnóstico',
      'svc.how2.d': 'Te llamo para entender cómo trabajas hoy y qué necesitas.',
      'svc.how3.h': 'Recibe una propuesta',
      'svc.how3.d': 'Recibes por escrito el alcance, el precio y los pasos, para que decidas con calma.',
      'svc.price': 'Diagnóstico: {price}. Si me contratas, ese valor se descuenta del proyecto, así que el diagnóstico te sale gratis.',
      'price.tbd': 'COP — por confirmar',
      'svc.trust.h': 'Claro sobre dónde estoy',
      'svc.trust.p': 'Mi primer proyecto con un cliente está en camino, así que todavía no tengo testimonios ni logos de clientes para mostrarte. El diagnóstico no tiene riesgo: si no seguimos, solo perdiste una llamada corta. Lo que sí puedes revisar es cómo trabajo con datos.',
      'svc.trust.link': 'Ver mi portafolio técnico',
      'svc.faq.h': 'Preguntas frecuentes',
      'svc.faq1.q': '¿Cuánto se demora?',
      'svc.faq1.a': 'Depende del tamaño del proyecto. Después del diagnóstico, la propuesta incluye un estimado por escrito.',
      'svc.faq2.q': '¿Qué necesito tener listo?',
      'svc.faq2.a': 'Solo lo que ya usas hoy: fotos, listas de productos, hojas de cálculo. Te voy diciendo qué falta.',
      'svc.faq3.q': '¿Dónde quedan mis datos?',
      'svc.faq3.a': 'Antes de empezar acordamos por escrito dónde se guardan y quién puede verlos.',
      'svc.faq4.q': '¿Pago el diagnóstico si no te contrato?',
      'svc.faq4.a': 'Sí, el diagnóstico tiene un valor ({price}). Si me contratas, ese valor se descuenta del proyecto.',
      'svc.contact.h': '¿Listo para empezar?',
      'svc.contact.p': 'Responde tres preguntas sobre tu negocio y yo te llamo.'
    },

    pt: {
      'skip': 'Ir para o conteúdo',
      'hdr.lang': 'Idioma',
      'hdr.theme': 'Modo escuro',
      'hdr.nav': 'Navegação principal',
      'nav.projects': 'Projetos',
      'nav.demo': 'Demo ao vivo',
      'nav.skills': 'Habilidades',
      'nav.contact': 'Contato',

      'home.meta.title': 'Juan Merchán — {title}',
      'home.meta.desc': 'Juan Merchán, {title}. Projetos públicos de engenharia de dados, séries temporais, aprendizado por reforço e transparência regulatória, com demo ao vivo.',
      'hero.title': '{title}',
      'hero.value': 'Construo modelos a partir de dados e faço o deploy deles.',
      'hero.projects': 'Ver projetos',
      'hero.contact': 'Contato',
      'cv.download': 'Baixar currículo',

      'projects.h': 'Projetos',
      'projects.intro': 'Repositórios públicos. Cada linha de status diz o que está documentado hoje e o que ainda falta.',
      'label.status': 'Status',
      'link.repo': 'Repositório',
      'link.live': 'Site ao vivo',
      'p1.desc': 'Um pipeline reproduzível que extrai as PQRS (reclamações) de datos.gov.co das seguradoras supervisionadas e calcula um índice de desproporção entre reclamações e apólices. A pergunta: quais seguradoras concentram mais reclamações do que o seu tamanho sugere.',
      'p1.status': 'Cobre 38 entidades (25 seguradoras gerais, 22 de vida), conforme o README. Site ao vivo disponível.',
      'p2.desc': 'Um pipeline local em PySpark que simula ingestão em streaming e constrói as camadas Bronze, Silver e Gold com deduplicação e um relatório HTML final, sobre eventos de crédito.',
      'p2.status': 'Ainda sem números de volume documentados.',
      'p3.desc': 'Uma biblioteca em Python que baixa preços do Yahoo Finance, plota e analisa séries temporais (ACF/PACF, decomposição), faz previsões com SARIMA e otimiza carteiras (Markowitz, Merton, HRP, Black-Litterman).',
      'p3.status': 'Seção de resultados pendente.',
      'p4.desc': 'Compara uma política aleatória com um agente Soft Actor-Critic no Pendulum-v1. O README afirma que o SAC alcançou recompensas muito mais altas e estáveis que a política aleatória.',
      'p4.status': 'Apenas resultado qualitativo; números pendentes.',
      'p5.desc': 'Um notebook em PySpark que analisa os projetos de contratação pública do SECOP II: projetos territoriais e as fontes de financiamento SGR e PGN.',
      'p5.status': 'Texto de análise pendente.',
      'p6.desc': 'Um motor de guardrails na AWS construído com dbt e Docker.',
      'p6.status': 'Documentação em andamento.',

      'demo.h': 'Demo ao vivo',
      'demo.intro': 'AnalisisSeguros, rodando no GitHub Pages.',
      'demo.title': 'Demo ao vivo do AnalisisSeguros',
      'demo.open': 'Abrir em uma nova aba',
      'demo.fallback': 'Se a demo não carregar aqui, abra em uma nova aba.',

      'skills.h': 'Habilidades',
      'skills.g1': 'Modelagem',
      'skills.g1.v': 'Machine learning · Deep learning (PyTorch, TensorFlow/Keras, visão computacional, NLP, LLMs, fine-tuning, Hugging Face) · Aprendizado por reforço',
      'skills.g2': 'Deploy e MLOps',
      'skills.g2.v': 'Dash · Streamlit · AWS',
      'skills.g3': 'Engenharia de dados',
      'skills.g3.v': 'SQL · PySpark · Hadoop · Hive · dbt · Docker',
      'skills.g4': 'Análise e visualização',
      'skills.g4.v': 'Python · R · Excel · Power BI',
      'skills.g5': 'Séries temporais, risco e espaço',
      'skills.g5.v': 'Séries temporais · Modelagem de risco e volatilidade em DeFi · Estatística espacial (QGIS, ArcGIS)',

      'contact.h': 'Contato',
      'contact.line': 'Vagas de ML Engineer, remotas ou em Bogotá. Com prazer falo sobre modelos, pipelines e deploy.',
      'ct.copy': 'Copiar endereço de e-mail',
      'ct.copied': 'Copiado!',
      'ct.copyfail': 'Pressione Ctrl+C para copiar',
      'ct.mail': 'ou abrir no seu app de e-mail',
      'ct.newtab': '(abre em uma nova aba)',
      'ct.s.h': 'Agende uma chamada de {min} minutos',
      'ct.s.intro': 'Escolha um dia e um horário. Respondo por e-mail para confirmar.',
      'ct.f.name': 'Nome',
      'ct.f.email': 'E-mail',
      'ct.f.company': 'Empresa ou cargo (opcional)',
      'ct.f.topic': 'Sobre o que você gostaria de conversar?',
      'ct.t1': 'Contratar para uma vaga',
      'ct.t2': 'Um projeto',
      'ct.t3': 'Só dizer oi',
      'ct.f.day': 'Dia preferido',
      'ct.f.time': 'Horário preferido',
      'ct.tz': 'Os horários são de Bogotá (UTC−5)',
      'ct.yourtime': 'Seu horário: {t}',
      'ct.f.msg': 'Mensagem curta (opcional)',
      'ct.submit': 'Solicitar chamada',
      'ct.sending': 'Enviando…',
      'ct.hint.mail': 'Abre seu app de e-mail com os dados já preenchidos.',
      'ct.privacy': 'Seus dados vão para a minha conta do Google e são usados só para responder a você.',
      'ct.ok': 'Solicitação enviada. Responderei por e-mail para confirmar o horário.',
      'ct.again': 'Enviar outra',
      'ct.err.name': 'Digite seu nome.',
      'ct.err.email': 'Digite um e-mail válido.',
      'ct.err.day': 'Escolha um dia.',
      'ct.err.weekend': 'Escolha um dia útil, de segunda a sexta.',
      'ct.err.past': 'Escolha um dia a partir de amanhã.',
      'ct.err.time': 'Escolha um horário.',
      'ct.err.send': 'Não foi possível enviar a solicitação.',
      'ct.mailopened': 'Seu app de e-mail deve abrir. Se não abrir, use este link:',
      'ct.mailfallback': 'Enviar por e-mail',
      'contact.email': 'E-mail',
      'contact.linkedin': 'LinkedIn',

      'footer.github': 'GitHub',
      'footer.linkedin': 'LinkedIn',
      'footer.services': 'Páginas web para negócios em Bogotá',
      'footer.home': 'Portfólio técnico',
      'footer.rights': '© 2026 Juan Merchán',

      'svc.meta.title': 'Páginas web e sistemas de dados para negócios em Bogotá — Juan Merchán',
      'svc.meta.desc': 'Páginas de apresentação, catálogos, reservas e migração de planilhas para banco de dados para negócios em Bogotá. Comece com um diagnóstico que é descontado do projeto se você me contratar.',
      'svc.nav.services': 'Serviços',
      'svc.nav.how': 'Como funciona',
      'svc.nav.faq': 'Perguntas',
      'svc.nav.contact': 'Contato',
      'svc.hero.h': 'Páginas web e sistemas de dados para negócios em Bogotá',
      'svc.hero.sub': 'Transformo a forma como o seu negócio funciona em algo claro e online: uma página que explica o que você faz, um catálogo fácil de manter atualizado, ou um banco de dados no lugar de planilhas soltas.',
      'svc.cta': 'Conte-me sobre o seu negócio',
      'svc.cta2': 'Veja como funciona',
      'svc.mailSubject': 'Pedido de diagnóstico',
      'svc.list.h': 'O que posso construir para você',
      'svc.s1.h': 'Página de apresentação',
      'svc.s1.d': 'Uma página clara que diz o que você faz, quem você ajuda e como falar com você, pronta para compartilhar com um único link.',
      'svc.s2.h': 'Catálogo',
      'svc.s2.d': 'Seus produtos ou serviços em um só lugar, com fotos e preços, organizados para que seus clientes encontrem o que precisam.',
      'svc.s3.h': 'Reservas',
      'svc.s3.d': 'Uma forma de seus clientes reservarem ou pedirem um horário online, enquanto você vê tudo em um só lugar.',
      'svc.s4.h': 'Faça seu sistema de dados crescer',
      'svc.s4.d': 'Se hoje você guarda tudo em planilhas, eu passo para um banco de dados para que a informação fique organizada, sem duplicidades e fácil de consultar.',
      'svc.how.h': 'Como funciona',
      'svc.how1.h': 'Responda 3 perguntas',
      'svc.how1.d': 'Um formulário curto sobre o seu negócio. Leva alguns minutos.',
      'svc.how2.h': 'Ligação de diagnóstico',
      'svc.how2.d': 'Eu ligo para entender como você trabalha hoje e do que precisa.',
      'svc.how3.h': 'Receba uma proposta',
      'svc.how3.d': 'Você recebe por escrito o escopo, o preço e as etapas, para decidir com calma.',
      'svc.price': 'Diagnóstico: {price}. Se você me contratar, esse valor é descontado do projeto, então o diagnóstico sai de graça para você.',
      'price.tbd': 'COP — a confirmar',
      'svc.trust.h': 'Claro sobre onde estou',
      'svc.trust.p': 'Meu primeiro projeto com um cliente está a caminho, então ainda não tenho depoimentos nem logos de clientes para mostrar. O diagnóstico não tem risco: se não seguirmos adiante, você só perdeu uma ligação curta. O que você pode conferir é como eu trabalho com dados.',
      'svc.trust.link': 'Ver meu portfólio técnico',
      'svc.faq.h': 'Perguntas frequentes',
      'svc.faq1.q': 'Quanto tempo leva?',
      'svc.faq1.a': 'Depende do tamanho do projeto. Depois do diagnóstico, a proposta inclui uma estimativa por escrito.',
      'svc.faq2.q': 'O que preciso ter pronto?',
      'svc.faq2.a': 'Apenas o que você já usa hoje: fotos, listas de produtos, planilhas. Vou dizendo o que falta.',
      'svc.faq3.q': 'Onde ficam os meus dados?',
      'svc.faq3.a': 'Antes de começar, combinamos por escrito onde ficam guardados e quem pode vê-los.',
      'svc.faq4.q': 'Pago o diagnóstico se não contratar você?',
      'svc.faq4.a': 'Sim, o diagnóstico tem um valor ({price}). Se você me contratar, esse valor é descontado do projeto.',
      'svc.contact.h': 'Pronto para começar?',
      'svc.contact.p': 'Responda três perguntas sobre o seu negócio e eu ligo para você.'
    }
  };

  var page = document.body.getAttribute('data-page') === 'services' ? 'services' : 'home';
  var current = 'en';

  function readStored() {
    try {
      var v = localStorage.getItem('lang');
      return SUPPORTED.indexOf(v) > -1 ? v : null;
    } catch (e) { return null; }
  }

  function t(key) {
    var d = STR[current];
    if (d && d[key] != null) return d[key];
    return STR.en[key] != null ? STR.en[key] : key;
  }

  function formatPrice() {
    var p = cfg.services && cfg.services.diagnosticPriceCOP;
    if (typeof p === 'number' && isFinite(p)) {
      return 'COP ' + new Intl.NumberFormat('es-CO').format(p);
    }
    return null;
  }

  function resolve(str) {
    var sch = (cfg.contact && cfg.contact.schedule) || {};
    return str.replace(/\{title\}/g, cfg.title || '').replace(/\{min\}/g, sch.durationMin || 20);
  }

  // Writes text into el, replacing {price} with the amount or the .todo-price marker.
  function fill(el, key) {
    var str = resolve(t(key));
    if (str.indexOf('{price}') === -1) {
      el.textContent = str;
      return;
    }
    var parts = str.split('{price}');
    var price = formatPrice();
    el.textContent = '';
    parts.forEach(function (part, i) {
      if (part) el.appendChild(document.createTextNode(part));
      if (i < parts.length - 1) {
        var span = document.createElement('span');
        if (price) {
          span.textContent = price;
        } else {
          span.className = 'todo-price';
          span.textContent = t('price.tbd');
        }
        el.appendChild(span);
      }
    });
  }

  function apply() {
    document.documentElement.setAttribute('lang', current);
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      fill(el, el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var bits = pair.split(':');
        if (bits.length === 2) el.setAttribute(bits[0].trim(), resolve(t(bits[1].trim())));
      });
    });
    document.querySelectorAll('[data-i18n-content]').forEach(function (el) {
      el.setAttribute('content', resolve(t(el.getAttribute('data-i18n-content'))));
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang-btn') === current ? 'true' : 'false');
    });
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: current } }));
  }

  function setLang(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    current = lang;
    if (persist) {
      try { localStorage.setItem('lang', lang); } catch (e) { /* storage blocked: choice lasts for this page only */ }
    }
    apply();
  }

  current = readStored() || (page === 'services' ? 'es' : 'en');

  document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-btn'), true); });
  });

  window.I18N = { t: t, setLang: setLang, get lang() { return current; }, strings: STR };
  apply();
})();
