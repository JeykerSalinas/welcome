(() => {
  const supported = new Set(['en', 'es', 'de']);
  const preferred = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language])
    .map(language => (language || '').toLowerCase().split('-')[0]);
  let savedLanguage;
  try { savedLanguage = localStorage.getItem('site-language'); } catch (_) {}
  const locale = supported.has(savedLanguage) ? savedLanguage : (preferred.find(language => supported.has(language)) || 'en');
  const translations = {
    en: [
      ['.logo@aria-label', 'Home'], ['nav@aria-label', 'Navigation'],
      ['nav a', ['Profile', 'Experience', 'Contact']],
      ['.kicker', 'Software development · Madrid, Spain'],
      ['.lead', 'Full-stack developer with 4 years of experience building production web applications and a Master’s in Artificial Intelligence. I work with Vue.js, TypeScript and Python.'],
      ['.cta', 'View professional experience <span aria-hidden="true">↗</span>'],
      ['#sobre-mi .section-label', '01 / Professional profile'],
      ['#perfil-title', 'Web development and<br><em>applied artificial intelligence.</em>'],
      ['#sobre-mi .story-intro', 'My experience spans interface development, API integration and modernizing production platforms. I combine a specialization in Vue.js with backend development in Python, Django and FastAPI.'],
      ['#sobre-mi .panel h3', ['Production web applications', 'AI integration']],
      ['#sobre-mi .panel p', ['I develop interfaces, dashboards and features connected to backend services and real-time workflows. I work on code structure, performance and troubleshooting to maintain and improve products.', 'I develop agents, RAG systems and multimodal solutions by integrating models and APIs. I use AI in software analysis, development, debugging and review, while retaining technical judgment and responsibility for the quality of the result.']],
      ['#trabajo .section-label', '02 / Professional experience'], ['#experiencia-title', 'A career in<br><em>product development.</em>'],
      ['.experience-meta p', ['Apr 2025 – May 2026', 'Nuremberg, Germany', 'Jun 2025 – Jul 2025', 'Madrid, Spain', 'Nov 2022 – Aug 2024', 'Santiago, Chile', 'May 2022 – Nov 2022', 'Santiago, Chile']],
      ['.experience-copy h3', ['Frontend Developer', 'AI Engineering Intern', 'Software Engineer', 'Frontend Developer']],
      ['.experience:nth-child(2) .organization', 'UDIT · Department of History'],
      ['.experience-copy li', ['Developed interfaces and new features with Vue.js and TypeScript, focusing on user experience and maintainability.', 'Integrated REST APIs, real-time workflows and AI-powered features.', 'Optimized performance, debugged and enhanced complex production web applications.', 'Developed the frontend and backend of a RAG-based educational platform, with a query interface connected to Python services.', 'Integrated APIs for information retrieval and answer generation.', 'Implemented and validated functional workflows, managed versions with Git and deployed with Docker.', 'Designed and evolved the frontend architecture of a data visualization and real-time operational monitoring platform using Vue.js.', 'Implemented dashboards, billing and reports, integrating backend APIs and data services.', 'Modernized and maintained a production SaaS application, improving code and user experience.', 'Developed and maintained interfaces for a medical scientific literature classification platform.', 'Improved performance, fixed bugs and evolved the product using Git and collaborative workflows.']],
      ['#tecnologias .section-label', '03 / Technical skills'], ['#tecnologias-title', 'Technologies and<br><em>areas of work.</em>'],
      ['.tech-toolbar p', 'The ecosystem I use to develop, integrate and deploy.'], ['.tech-toggle', 'Pause animation'],
      ['.tech-lane-heading h3', ['<span>01</span>Frontend', '<span>02</span>Backend and data', '<span>03</span>Development and deployment']],
      ['.tech-lane-heading p', ['Web interfaces and applications', 'Services, integrations and persistence', 'Quality, version control and cloud']],
      ['.tech-window@aria-label', ['Frontend technologies', 'Backend and data technologies', 'Development and deployment technologies']],
      ['.ai-label', 'Applied AI'], ['.ai-toolkit h3', 'Models, agents<br>and knowledge.'], ['.ai-toolkit p', 'Integrating AI into applications and the development process.'], ['.ai-tags@aria-label', 'Artificial intelligence technologies and techniques'],
      ['.tech-details summary', 'View all technical skills <span aria-hidden="true">+</span>'],
      ['.skill-row dt', ['Frontend', 'Backend and integrations', 'Databases', 'Quality and deployment', 'Applied AI', 'AI-assisted development', 'Languages']],
      ['.skill-row dd', ['Vue.js, React.js, TypeScript, JavaScript, Vue Router, Vuex / Pinia, Vuetify, Quasar, HTML5, CSS3, Sass / SCSS, Vite and Webpack. Responsive design and web accessibility.', 'Python, Django, Django REST Framework, FastAPI, Laravel, REST API design and integration, Axios and WebSockets. Authentication with Keycloak and JWT.', 'SQL, PostgreSQL, MongoDB and Redis. Vector databases: Qdrant, Chroma and Milvus.', 'Cypress, Jest, automated testing, code review and debugging. Git, GitHub, GitFlow, Docker / Compose, Azure DevOps CI/CD, Azure Container Apps, Azure Container Registry and Firebase. Familiarity with GCP.', 'LangChain, LangGraph, LlamaIndex, RAG, embeddings, agent orchestration, tool calling and MCP. Model integration through OpenAI and Gemini APIs; Claude and Ollama.', 'Codex and Claude Code in the terminal and editor, MCP integrations, task decomposition, context preparation, critical code review and validation of results.', 'Native Spanish · C1 English used professionally every day.']],
      ['#formacion .section-label', '04 / Education'], ['#formacion-title', 'Education and<br><em>specialization.</em>'],
      ['#formacion .num', ['2024–2025 · Madrid, Spain', '2012–2017 · Mérida, Venezuela']], ['#formacion .panel h3', ['Master’s in Artificial Intelligence', 'Forestry Engineering']], ['#formacion .institution', ['UDIT', 'University of Los Andes · Forest Management']],
      ['#formacion .panel p:not(.institution)', ['Official master’s degree covering machine learning, natural language processing, generative AI and data architecture. Practical focus on intelligent systems, algorithmic ethics and automation.', 'Training in complex systems analysis, resource management and project planning, with a quantitative foundation in statistics and data analysis.']],
      ['.certifications h3', 'Certifications'], ['.certifications p', ['<strong>Frontend software development, Vue.js</strong><br>Academia Desafío Latam · 2022 · Santiago, Chile', '<strong>Web design, frontend libraries, algorithms and data structures</strong><br>FreeCodeCamp · 2020 · Online']],
      ['#preguntame .section-label', '05 / Professional profile assistant'], ['#preguntame h2', 'Explore my experience<br><em>and areas of work.</em>'],
      ['#preguntame .story-intro', 'Ask the assistant about my experience, education and projects. Its answers are generated with AI from my profile information. To discuss a professional opportunity, contact me directly.'],
      ['label[for="chat-input"]', 'Ask me something'], ['#chat-input@placeholder', 'Ask about my experience…'], ['#chat-send@aria-label', 'Send question'], ['#chat-status', 'For example: What experience does Jeyker have with Vue.js and Python?'],
      ['#contacto .section-label', '06 / Contact'], ['#contacto h2', 'Professional<br><em>contact.</em>'], ['footer span:last-child', 'Software development · Madrid']
    ],
    de: [
      ['.logo@aria-label', 'Startseite'], ['nav@aria-label', 'Navigation'], ['nav a', ['Profil', 'Erfahrung', 'Kontakt']],
      ['.kicker', 'Softwareentwicklung · Madrid, Spanien'], ['.lead', 'Full-Stack-Entwickler mit 4 Jahren Erfahrung in produktiven Webanwendungen und einem Master in Künstlicher Intelligenz. Ich arbeite mit Vue.js, TypeScript und Python.'], ['.cta', 'Berufserfahrung ansehen <span aria-hidden="true">↗</span>'],
      ['#sobre-mi .section-label', '01 / Berufsprofil'], ['#perfil-title', 'Webentwicklung und<br><em>angewandte künstliche Intelligenz.</em>'], ['#sobre-mi .story-intro', 'Meine Erfahrung umfasst die Entwicklung von Benutzeroberflächen, die Integration von APIs und die Modernisierung produktiver Plattformen. Ich verbinde meine Spezialisierung auf Vue.js mit Backend-Entwicklung in Python, Django und FastAPI.'],
      ['#sobre-mi .panel h3', ['Produktive Webanwendungen', 'KI-Integration']], ['#sobre-mi .panel p', ['Ich entwickle Oberflächen, Dashboards und Funktionen, die mit Backend-Diensten und Echtzeitabläufen verbunden sind. Ich arbeite an Codestruktur, Leistung und Fehlerbehebung, um Produkte zu warten und weiterzuentwickeln.', 'Ich entwickle Agenten, RAG-Systeme und multimodale Lösungen durch die Integration von Modellen und APIs. Ich nutze KI bei Analyse, Entwicklung, Fehlerbehebung und Codeprüfung und behalte dabei die technische Verantwortung für die Qualität des Ergebnisses.']],
      ['#trabajo .section-label', '02 / Berufserfahrung'], ['#experiencia-title', 'Erfahrung in der<br><em>Produktentwicklung.</em>'], ['.experience-meta p', ['Apr 2025 – Mai 2026', 'Nürnberg, Deutschland', 'Jun 2025 – Jul 2025', 'Madrid, Spanien', 'Nov 2022 – Aug 2024', 'Santiago, Chile', 'Mai 2022 – Nov 2022', 'Santiago, Chile']], ['.experience-copy h3', ['Frontend-Entwickler', 'Praktikant im KI-Engineering', 'Softwareentwickler', 'Frontend-Entwickler']], ['.experience:nth-child(2) .organization', 'UDIT · Fachbereich Geschichte'],
      ['.experience-copy li', ['Entwicklung von Oberflächen und neuen Funktionen mit Vue.js und TypeScript mit Schwerpunkt auf Benutzerfreundlichkeit und Wartbarkeit.', 'Integration von REST-APIs, Echtzeitabläufen und KI-gestützten Funktionen.', 'Leistungsoptimierung, Fehlerbehebung und Weiterentwicklung komplexer produktiver Webanwendungen.', 'Frontend- und Backend-Entwicklung einer RAG-basierten Lernplattform mit einer an Python-Dienste angebundenen Abfrageoberfläche.', 'Integration von APIs zur Informationssuche und Antwortgenerierung.', 'Implementierung und Validierung von Abläufen, Versionsverwaltung mit Git und Bereitstellung mit Docker.', 'Entwurf und Weiterentwicklung der Frontend-Architektur einer Plattform zur Datenvisualisierung und operativen Echtzeitüberwachung mit Vue.js.', 'Implementierung von Dashboards, Abrechnung und Berichten sowie Integration von Backend-APIs und Datendiensten.', 'Modernisierung und Wartung einer produktiven SaaS-Anwendung zur Verbesserung von Code und Benutzererfahrung.', 'Entwicklung und Wartung von Oberflächen für eine Plattform zur Klassifizierung medizinischer Fachliteratur.', 'Leistungsoptimierung, Fehlerbehebung und Produktweiterentwicklung mit Git und kollaborativer Arbeit.']],
      ['#tecnologias .section-label', '03 / Technische Fähigkeiten'], ['#tecnologias-title', 'Technologien und<br><em>Arbeitsgebiete.</em>'], ['.tech-toolbar p', 'Das Ökosystem, mit dem ich entwickle, integriere und bereitstelle.'], ['.tech-toggle', 'Animation pausieren'], ['.tech-lane-heading h3', ['<span>01</span>Frontend', '<span>02</span>Backend und Daten', '<span>03</span>Entwicklung und Bereitstellung']], ['.tech-lane-heading p', ['Weboberflächen und Anwendungen', 'Dienste, Integrationen und Datenspeicherung', 'Qualität, Versionsverwaltung und Cloud']], ['.tech-window@aria-label', ['Frontend-Technologien', 'Backend- und Datentechnologien', 'Technologien für Entwicklung und Bereitstellung']],
      ['.ai-label', 'Angewandte KI'], ['.ai-toolkit h3', 'Modelle, Agenten<br>und Wissen.'], ['.ai-toolkit p', 'Integration von KI in Anwendungen und den Entwicklungsprozess.'], ['.ai-tags@aria-label', 'Technologien und Methoden der künstlichen Intelligenz'], ['.tech-details summary', 'Alle technischen Fähigkeiten ansehen <span aria-hidden="true">+</span>'],
      ['.skill-row dt', ['Frontend', 'Backend und Integrationen', 'Datenbanken', 'Qualität und Bereitstellung', 'Angewandte KI', 'KI-gestützte Entwicklung', 'Sprachen']], ['.skill-row dd', ['Vue.js, React.js, TypeScript, JavaScript, Vue Router, Vuex / Pinia, Vuetify, Quasar, HTML5, CSS3, Sass / SCSS, Vite und Webpack. Responsives Design und Barrierefreiheit im Web.', 'Python, Django, Django REST Framework, FastAPI, Laravel, Entwurf und Integration von REST-APIs, Axios und WebSockets. Authentifizierung mit Keycloak und JWT.', 'SQL, PostgreSQL, MongoDB und Redis. Vektordatenbanken: Qdrant, Chroma und Milvus.', 'Cypress, Jest, automatisierte Tests, Codeprüfung und Fehlerbehebung. Git, GitHub, GitFlow, Docker / Compose, Azure DevOps CI/CD, Azure Container Apps, Azure Container Registry und Firebase. Kenntnisse in GCP.', 'LangChain, LangGraph, LlamaIndex, RAG, Embeddings, Agenten-Orchestrierung, Tool Calling und MCP. Integration von Modellen über OpenAI- und Gemini-APIs sowie Claude und Ollama.', 'Codex und Claude Code im Terminal und Editor, MCP-Integrationen, Aufgabenzerlegung, Kontextvorbereitung, kritische Codeprüfung und Validierung der Ergebnisse.', 'Spanisch als Muttersprache · Englisch C1, täglich im Beruf genutzt.']],
      ['#formacion .section-label', '04 / Ausbildung'], ['#formacion-title', 'Ausbildung und<br><em>Spezialisierung.</em>'], ['#formacion .num', ['2024–2025 · Madrid, Spanien', '2012–2017 · Mérida, Venezuela']], ['#formacion .panel h3', ['Master in Künstlicher Intelligenz', 'Forstingenieurwesen']], ['#formacion .institution', ['UDIT', 'Universität Los Andes · Forstmanagement']], ['#formacion .panel p:not(.institution)', ['Offizieller Masterstudiengang mit Ausbildung in maschinellem Lernen, Verarbeitung natürlicher Sprache, generativer KI und Datenarchitektur. Praxisorientierter Schwerpunkt auf intelligenten Systemen, algorithmischer Ethik und Automatisierung.', 'Ausbildung in der Analyse komplexer Systeme, Ressourcenmanagement und Projektplanung mit quantitativer Grundlage in Statistik und Datenanalyse.']], ['.certifications h3', 'Zertifizierungen'], ['.certifications p', ['<strong>Frontend-Softwareentwicklung, Vue.js</strong><br>Academia Desafío Latam · 2022 · Santiago, Chile', '<strong>Webdesign, Frontend-Bibliotheken, Algorithmen und Datenstrukturen</strong><br>FreeCodeCamp · 2020 · Online']],
      ['#preguntame .section-label', '05 / Berufsprofil-Assistent'], ['#preguntame h2', 'Erfahren Sie mehr über meine Erfahrung<br><em>und meine Arbeitsgebiete.</em>'], ['#preguntame .story-intro', 'Fragen Sie den Assistenten nach meiner Erfahrung, Ausbildung und meinen Projekten. Seine Antworten werden anhand meiner Profilinformationen mit KI generiert. Für berufliche Möglichkeiten kontaktieren Sie mich bitte direkt.'], ['label[for="chat-input"]', 'Stellen Sie mir eine Frage'], ['#chat-input@placeholder', 'Fragen Sie nach meiner Erfahrung…'], ['#chat-send@aria-label', 'Frage senden'], ['#chat-status', 'Zum Beispiel: Welche Erfahrung hat Jeyker mit Vue.js und Python?'], ['#contacto .section-label', '06 / Kontakt'], ['#contacto h2', 'Beruflicher<br><em>Kontakt.</em>'], ['footer span:last-child', 'Softwareentwicklung · Madrid']
    ]
  };
  const messages = {
    en: { title: 'Jeyker Salinas — Software development and AI', description: 'Jeyker Salinas, software developer in Madrid. 4 years of experience in web applications, Vue.js, TypeScript, Python and applied artificial intelligence.', writing: 'Writing…', ready: 'You can ask another question.', errorAnswer: 'I could not respond right now. You can contact me directly on LinkedIn or WhatsApp.', unavailable: 'The assistant is currently unavailable.', end: 'End of this conversation', thanks: 'Thank you for chatting. You can contact me directly below.', pause: 'Pause animation', resume: 'Resume animation' },
    es: { title: 'Jeyker Salinas — Desarrollo de software e IA', description: 'Jeyker Salinas, desarrollador de software en Madrid. 4 años de experiencia en aplicaciones web, Vue.js, TypeScript, Python e inteligencia artificial aplicada.', writing: 'Escribiendo…', ready: 'Puedes hacer otra pregunta.', errorAnswer: 'No he podido responder ahora mismo. Puedes contactarme directamente por LinkedIn o WhatsApp.', unavailable: 'El asistente no está disponible en este momento.', end: 'Fin de esta conversación', thanks: 'Gracias por conversar. Puedes contactarme directamente más abajo.', pause: 'Pausar animación', resume: 'Reanudar animación' },
    de: { title: 'Jeyker Salinas — Softwareentwicklung und KI', description: 'Jeyker Salinas, Softwareentwickler in Madrid. 4 Jahre Erfahrung mit Webanwendungen, Vue.js, TypeScript, Python und angewandter künstlicher Intelligenz.', writing: 'Schreibt…', ready: 'Sie können eine weitere Frage stellen.', errorAnswer: 'Ich konnte gerade nicht antworten. Sie können mich direkt über LinkedIn oder WhatsApp kontaktieren.', unavailable: 'Der Assistent ist derzeit nicht verfügbar.', end: 'Ende dieser Unterhaltung', thanks: 'Vielen Dank für das Gespräch. Sie können mich unten direkt kontaktieren.', pause: 'Animation pausieren', resume: 'Animation fortsetzen' }
  };
  // The original Spanish markup supplies the Spanish resource. Both translated
  // resources use the same selectors, keeping the static page usable without JS.
  const resources = { en: { translation: {} }, es: { translation: {} }, de: { translation: {} } };
  const targets = translations.en.map(([target]) => target);
  for (const [index, target] of targets.entries()) {
    const [selector, attribute] = target.split('@');
    const elements = [...document.querySelectorAll(selector)];
    resources.es.translation['section' + index] = elements.map(element => attribute ? element.getAttribute(attribute) : element.innerHTML);
    for (const language of ['en', 'de']) {
      const value = translations[language][index][1];
      resources[language].translation['section' + index] = Array.isArray(value) ? value : [value];
    }
  }
  for (const language of supported) resources[language].translation.messages = messages[language];
  i18next.init({ lng: locale, fallbackLng: 'en', resources, initImmediate: false, interpolation: { escapeValue: false } });

  function renderLanguage() {
    const language = i18next.resolvedLanguage;
    const previousMessages = window.siteMessages;
    const status = document.getElementById('chat-status');
    const conversationEnded = previousMessages && document.getElementById('chat-input').placeholder === previousMessages.end;
    const statusKey = previousMessages && ['writing', 'ready', 'unavailable', 'thanks'].find(key => status.textContent.trim() === previousMessages[key]);
    document.documentElement.lang = language;
    document.title = i18next.t('messages.title');
    document.querySelector('meta[name="description"]').content = i18next.t('messages.description');
    for (const [index, target] of targets.entries()) {
      const [selector, attribute] = target.split('@');
      document.querySelectorAll(selector).forEach((element, elementIndex) => {
        const translated = i18next.t('section' + index + '.' + elementIndex);
        if (attribute) element.setAttribute(attribute, translated);
        else element.innerHTML = translated;
      });
    }
    window.siteLocale = language;
    window.siteMessages = Object.fromEntries(Object.keys(messages[language]).map(key => [key, i18next.t('messages.' + key)]));
    if (statusKey) status.textContent = window.siteMessages[statusKey];
    const input = document.getElementById('chat-input');
    if (conversationEnded) input.placeholder = window.siteMessages.end;
    const toggle = document.querySelector('.tech-toggle');
    if (toggle.getAttribute('aria-pressed') === 'true') toggle.textContent = window.siteMessages.resume;
    document.getElementById('language-select').value = language;
  }
  i18next.on('languageChanged', renderLanguage);
  renderLanguage();
  document.getElementById('language-select').addEventListener('change', event => {
    const language = event.target.value;
    try { localStorage.setItem('site-language', language); } catch (_) {}
    i18next.changeLanguage(language);
  });
})();
