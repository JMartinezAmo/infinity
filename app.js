/* ============================================
   INFINITY — Futbolines Val
   Main Application Script
   ============================================ */

// --- Translations ---
const translations = {
  es: {
    'nav.heritage': 'Legado',
    'nav.features': 'Características',
    'nav.design': 'Diseño',
    'nav.worldcup': 'Mundial',
    'nav.specs': 'Especificaciones',
    'nav.contact': 'Contacto',
    'hero.badge': 'Certificado ITSF · Mesa Oficial del Mundial 2025',
    'hero.subtitle': 'La experiencia definitiva del futbolín. Creado por profesionales, para profesionales.',
    'hero.cta': 'Solicitar información',
    'hero.cta2': 'Descubrir más',
    'hero.stat1': 'Año de fundación',
    'hero.stat2': 'Robustez profesional',
    'hero.stat3': 'En velocidad de rebote',
    'heritage.label': 'Nuestro legado',
    'heritage.title': 'Desde 1947, forjando la tradición del futbolín español',
    'heritage.text1': 'Futbolines Val es la empresa de referencia en España para jugadores y profesionales del mundo del futbolín. Una pasión que se ha transmitido de generación en generación durante más de 75 años.',
    'heritage.text2': 'Desde nuestra fábrica en María de Huerva, Zaragoza, cada futbolín es fabricado 100% artesanalmente, combinando la sabiduría heredada con la innovación más avanzada.',
    'heritage.years': 'Años de historia',
    'heritage.handmade': 'Artesanal',
    'heritage.warranty': '10 años',
    'heritage.warrantyLabel': 'Garantía',
    'features.label': 'Características',
    'features.title': 'Diseñado sin compromiso',
    'features.subtitle': 'Cada detalle del Infinity ha sido meticulosamente pensado para ofrecer una competición inigualable.',
    'features.itsf.title': 'Certificado ITSF',
    'features.itsf.text': 'Homologado por la Federación Internacional de Futbolín de Mesa. Apto para International Series, Master Series y Pro Tour.',
    'features.speed.title': 'Velocidad extrema',
    'features.speed.text': 'Los rebotes más rápidos y la velocidad más emocionante del mercado. Diseñado para los amantes de la adrenalina en la competición más enérgica.',
    'features.led.title': 'Campo iluminado',
    'features.led.text': 'Iluminación LED integrada que garantiza la mejor visibilidad posible para decisiones precisas y tiros estratégicos en cada momento.',
    'features.counter.title': 'Marcador electrónico',
    'features.counter.text': 'Marcador electrónico programable y sistema de bolas para un seguimiento preciso de victorias y desafíos. Experiencia personalizable.',
    'features.durability.title': 'Durabilidad extrema',
    'features.durability.text': '130 kg de robustez y resistencia. Construido para soportar la competición más intensa sin preocuparte por daños o roturas.',
    'features.players.title': 'Jugadores únicos',
    'features.players.text': 'El único futbolín de competición con muñecos de piernas separadas. Diseñados según medidas reglamentarias para un juego auténtico.',
    'design.label': 'Diseño',
    'design.title': 'Donde la estética se encuentra con el rendimiento',
    'design.text1': 'Diseñado en colaboración con Estudio Novo, estudio con sede en Zaragoza y 30 años de experiencia en diseño industrial. Cada curva, cada material, cada acabado ha sido seleccionado para equilibrar belleza y función.',
    'design.text2': 'La resistencia de los materiales ha sido estudiada meticulosamente para cumplir con los requisitos del juego: efecto de rebote, medidas reglamentarias y durabilidad bajo uso intensivo de competición.',
    'design.mfg': 'Fabricado por',
    'design.designed': 'Diseñado con',
    'design.origin': 'Origen',
    'worldcup.label': 'Mundial 2025',
    'worldcup.title': 'Mesa oficial del Campeonato Mundial de Futbolín 2025',
    'worldcup.text': 'Zaragoza acoge el Campeonato Mundial de Futbolín del 23 al 29 de junio de 2025, en el Pabellón Príncipe Felipe. El Infinity Val ha sido seleccionado como la mesa oficial del torneo, consolidando su posición como referente mundial.',
    'worldcup.when': '23 – 29 junio 2025',
    'worldcup.whenLabel': 'Fecha',
    'worldcup.official': 'Mesa oficial ITSF',
    'worldcup.officialLabel': 'Reconocimiento internacional',
    'specs.label': 'Especificaciones',
    'specs.title': 'Detalles técnicos',
    'specs.weight': 'Peso',
    'specs.dimensions': 'Dimensiones aprox.',
    'specs.ball': 'Bola',
    'specs.ballValue': 'Resina plástica · 34 mm · 36 g',
    'specs.certification': 'Certificación',
    'specs.lighting': 'Iluminación',
    'specs.lightingValue': 'LED integrada',
    'specs.scorer': 'Marcador',
    'specs.scorerValue': 'Electrónico programable',
    'specs.players': 'Muñecos',
    'specs.playersValue': '2 piernas · Medidas reglamentarias',
    'specs.style': 'Estilo de juego',
    'specs.styleValue': 'Español · Rápido y enérgico',
    'specs.warranty': 'Garantía',
    'specs.warrantyValue': '10 años',
    'specs.federation': 'Federaciones',
    'specs.federationValue': 'ITSF · RFEF',
    'specs.manufacturing': 'Fabricación',
    'specs.manufacturingValue': '100% artesanal',
    'specs.origin': 'Origen',
    'contact.label': 'Contacto',
    'contact.title': 'Experimenta el Infinity',
    'contact.text': 'Ponte en contacto con nosotros para obtener información sobre precios, disponibilidad y opciones de personalización. Cada futbolín es fabricado bajo pedido con la máxima atención al detalle.',
    'contact.cta': 'Solicitar presupuesto',
    'footer.tagline': 'La experiencia definitiva del futbolín',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.location': 'María de Huerva, Zaragoza, España',
  },
  en: {
    'nav.heritage': 'Heritage',
    'nav.features': 'Features',
    'nav.design': 'Design',
    'nav.worldcup': 'World Cup',
    'nav.specs': 'Specifications',
    'nav.contact': 'Contact',
    'hero.badge': 'ITSF Certified · Official Table of the 2025 World Championship',
    'hero.subtitle': 'The ultimate foosball experience. Created by professionals, for professionals.',
    'hero.cta': 'Request information',
    'hero.cta2': 'Discover more',
    'hero.stat1': 'Year founded',
    'hero.stat2': 'Professional robustness',
    'hero.stat3': 'In rebound speed',
    'heritage.label': 'Our heritage',
    'heritage.title': 'Since 1947, forging the tradition of Spanish foosball',
    'heritage.text1': 'Futbolines Val is Spain\'s reference company for players and professionals in the world of table football. A passion passed down from generation to generation for over 75 years.',
    'heritage.text2': 'From our factory in María de Huerva, Zaragoza, each table is 100% handcrafted, combining inherited wisdom with the most advanced innovation.',
    'heritage.years': 'Years of history',
    'heritage.handmade': 'Handcrafted',
    'heritage.warranty': '10 years',
    'heritage.warrantyLabel': 'Warranty',
    'features.label': 'Features',
    'features.title': 'Designed without compromise',
    'features.subtitle': 'Every detail of the Infinity has been meticulously crafted to deliver unmatched competition.',
    'features.itsf.title': 'ITSF Certified',
    'features.itsf.text': 'Approved by the International Table Soccer Federation. Eligible for International Series, Master Series, and Pro Tour.',
    'features.speed.title': 'Extreme speed',
    'features.speed.text': 'The fastest rebounds and the most thrilling speed on the market. Designed for adrenaline lovers in the most energetic competition.',
    'features.led.title': 'Illuminated field',
    'features.led.text': 'Integrated LED lighting ensuring the best possible visibility for precise decisions and strategic shots at every moment.',
    'features.counter.title': 'Electronic scorer',
    'features.counter.text': 'Programmable electronic scorer and ball system for precise tracking of victories and challenges. Fully customizable experience.',
    'features.durability.title': 'Extreme durability',
    'features.durability.text': '130 kg of robustness and resistance. Built to withstand the most intense competition without worrying about damage.',
    'features.players.title': 'Unique players',
    'features.players.text': 'The only competition foosball table with separated-leg figures. Designed to regulation measurements for an authentic game.',
    'design.label': 'Design',
    'design.title': 'Where aesthetics meets performance',
    'design.text1': 'Designed in collaboration with Estudio Novo, a Zaragoza-based studio with 30 years of experience in industrial design. Every curve, every material, every finish has been selected to balance beauty and function.',
    'design.text2': 'Material resistance has been meticulously studied to meet game requirements: rebound effect, regulation dimensions, and durability under intensive competition use.',
    'design.mfg': 'Manufactured by',
    'design.designed': 'Designed with',
    'design.origin': 'Origin',
    'worldcup.label': 'World Cup 2025',
    'worldcup.title': 'Official table of the 2025 Foosball World Championship',
    'worldcup.text': 'Zaragoza hosts the Foosball World Championship from June 23 to 29, 2025, at the Pabellón Príncipe Felipe. The Infinity Val has been selected as the official tournament table, cementing its position as a global benchmark.',
    'worldcup.when': 'June 23 – 29, 2025',
    'worldcup.whenLabel': 'Date',
    'worldcup.official': 'ITSF Official Table',
    'worldcup.officialLabel': 'International recognition',
    'specs.label': 'Specifications',
    'specs.title': 'Technical details',
    'specs.weight': 'Weight',
    'specs.dimensions': 'Dimensions (approx.)',
    'specs.ball': 'Ball',
    'specs.ballValue': 'Plastic resin · 34 mm · 36 g',
    'specs.certification': 'Certification',
    'specs.lighting': 'Lighting',
    'specs.lightingValue': 'Integrated LED',
    'specs.scorer': 'Scorer',
    'specs.scorerValue': 'Programmable electronic',
    'specs.players': 'Figures',
    'specs.playersValue': '2 legs · Regulation measurements',
    'specs.style': 'Playing style',
    'specs.styleValue': 'Spanish · Fast and energetic',
    'specs.warranty': 'Warranty',
    'specs.warrantyValue': '10 years',
    'specs.federation': 'Federations',
    'specs.federationValue': 'ITSF · RFEF',
    'specs.manufacturing': 'Manufacturing',
    'specs.manufacturingValue': '100% handcrafted',
    'specs.origin': 'Origin',
    'contact.label': 'Contact',
    'contact.title': 'Experience the Infinity',
    'contact.text': 'Get in touch with us for pricing, availability, and customization options. Each foosball table is made to order with the utmost attention to detail.',
    'contact.cta': 'Request a quote',
    'footer.tagline': 'The ultimate foosball experience',
    'footer.rights': 'All rights reserved.',
    'footer.location': 'María de Huerva, Zaragoza, Spain',
  },
  fr: {
    'nav.heritage': 'Héritage',
    'nav.features': 'Caractéristiques',
    'nav.design': 'Design',
    'nav.worldcup': 'Mondial',
    'nav.specs': 'Spécifications',
    'nav.contact': 'Contact',
    'hero.badge': 'Certifié ITSF · Table officielle du Mondial 2025',
    'hero.subtitle': 'L\'expérience ultime du baby-foot. Créé par des professionnels, pour des professionnels.',
    'hero.cta': 'Demander des informations',
    'hero.cta2': 'En savoir plus',
    'hero.stat1': 'Année de fondation',
    'hero.stat2': 'Robustesse professionnelle',
    'hero.stat3': 'En vitesse de rebond',
    'heritage.label': 'Notre héritage',
    'heritage.title': 'Depuis 1947, forgeant la tradition du baby-foot espagnol',
    'heritage.text1': 'Futbolines Val est l\'entreprise de référence en Espagne pour les joueurs et professionnels du monde du baby-foot. Une passion transmise de génération en génération depuis plus de 75 ans.',
    'heritage.text2': 'Depuis notre usine à María de Huerva, Saragosse, chaque baby-foot est fabriqué 100% artisanalement, combinant le savoir-faire hérité avec l\'innovation la plus avancée.',
    'heritage.years': 'Ans d\'histoire',
    'heritage.handmade': 'Artisanal',
    'heritage.warranty': '10 ans',
    'heritage.warrantyLabel': 'Garantie',
    'features.label': 'Caractéristiques',
    'features.title': 'Conçu sans compromis',
    'features.subtitle': 'Chaque détail de l\'Infinity a été méticuleusement pensé pour offrir une compétition inégalée.',
    'features.itsf.title': 'Certifié ITSF',
    'features.itsf.text': 'Homologué par la Fédération Internationale de Football de Table. Éligible pour les International Series, Master Series et Pro Tour.',
    'features.speed.title': 'Vitesse extrême',
    'features.speed.text': 'Les rebonds les plus rapides et la vitesse la plus excitante du marché. Conçu pour les amateurs d\'adrénaline dans la compétition la plus énergique.',
    'features.led.title': 'Terrain éclairé',
    'features.led.text': 'Éclairage LED intégré garantissant la meilleure visibilité possible pour des décisions précises et des tirs stratégiques à chaque instant.',
    'features.counter.title': 'Compteur électronique',
    'features.counter.text': 'Compteur électronique programmable et système de balles pour un suivi précis des victoires et des défis. Expérience entièrement personnalisable.',
    'features.durability.title': 'Durabilité extrême',
    'features.durability.text': '130 kg de robustesse et de résistance. Construit pour résister à la compétition la plus intense sans se soucier des dommages.',
    'features.players.title': 'Joueurs uniques',
    'features.players.text': 'Le seul baby-foot de compétition avec des figurines à jambes séparées. Conçus selon les mesures réglementaires pour un jeu authentique.',
    'design.label': 'Design',
    'design.title': 'Où l\'esthétique rencontre la performance',
    'design.text1': 'Conçu en collaboration avec Estudio Novo, un studio basé à Saragosse avec 30 ans d\'expérience en design industriel. Chaque courbe, chaque matériau, chaque finition a été sélectionné pour équilibrer beauté et fonction.',
    'design.text2': 'La résistance des matériaux a été étudiée méticuleusement pour répondre aux exigences du jeu : effet de rebond, dimensions réglementaires et durabilité en utilisation intensive de compétition.',
    'design.mfg': 'Fabriqué par',
    'design.designed': 'Conçu avec',
    'design.origin': 'Origine',
    'worldcup.label': 'Mondial 2025',
    'worldcup.title': 'Table officielle du Championnat du Monde de Baby-foot 2025',
    'worldcup.text': 'Saragosse accueille le Championnat du Monde de Baby-foot du 23 au 29 juin 2025, au Pabellón Príncipe Felipe. L\'Infinity Val a été sélectionné comme table officielle du tournoi, consolidant sa position de référence mondiale.',
    'worldcup.when': '23 – 29 juin 2025',
    'worldcup.whenLabel': 'Date',
    'worldcup.official': 'Table officielle ITSF',
    'worldcup.officialLabel': 'Reconnaissance internationale',
    'specs.label': 'Spécifications',
    'specs.title': 'Détails techniques',
    'specs.weight': 'Poids',
    'specs.dimensions': 'Dimensions (approx.)',
    'specs.ball': 'Balle',
    'specs.ballValue': 'Résine plastique · 34 mm · 36 g',
    'specs.certification': 'Certification',
    'specs.lighting': 'Éclairage',
    'specs.lightingValue': 'LED intégré',
    'specs.scorer': 'Compteur',
    'specs.scorerValue': 'Électronique programmable',
    'specs.players': 'Figurines',
    'specs.playersValue': '2 jambes · Mesures réglementaires',
    'specs.style': 'Style de jeu',
    'specs.styleValue': 'Espagnol · Rapide et énergique',
    'specs.warranty': 'Garantie',
    'specs.warrantyValue': '10 ans',
    'specs.federation': 'Fédérations',
    'specs.federationValue': 'ITSF · RFEF',
    'specs.manufacturing': 'Fabrication',
    'specs.manufacturingValue': '100% artisanal',
    'specs.origin': 'Origine',
    'contact.label': 'Contact',
    'contact.title': 'Découvrez l\'Infinity',
    'contact.text': 'Contactez-nous pour obtenir des informations sur les prix, la disponibilité et les options de personnalisation. Chaque baby-foot est fabriqué sur commande avec la plus grande attention aux détails.',
    'contact.cta': 'Demander un devis',
    'footer.tagline': 'L\'expérience ultime du baby-foot',
    'footer.rights': 'Tous droits réservés.',
    'footer.location': 'María de Huerva, Saragosse, Espagne',
  }
};

// --- State ---
let currentLang = 'es';

// --- DOM Ready ---
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  initNavigation();
  initScrollReveal();
  initParticles();
  initCounters();
  setFooterYear();
});

// --- i18n ---
function initLanguage() {
  const saved = localStorage.getItem('infinity-lang');
  if (saved && translations[saved]) {
    currentLang = saved;
  }
  applyTranslations(currentLang);
  updateLangUI();

  // Language switcher toggle
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');

  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
  });

  document.addEventListener('click', () => {
    langDropdown.classList.remove('open');
  });

  // Language options
  document.querySelectorAll('.lang-switcher__option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = btn.dataset.lang;
      if (lang && translations[lang]) {
        currentLang = lang;
        localStorage.setItem('infinity-lang', lang);
        applyTranslations(lang);
        updateLangUI();
        langDropdown.classList.remove('open');
      }
    });
  });
}

function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;

  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key]) {
      el.textContent = t[key];
    }
  });
}

function updateLangUI() {
  document.getElementById('currentLang').textContent = currentLang.toUpperCase();
  document.querySelectorAll('.lang-switcher__option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
}

// --- Navigation ---
function initNavigation() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    nav.classList.toggle('scrolled', scrollY > 50);
    lastScroll = scrollY;
  }, { passive: true });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// --- Scroll Reveal ---
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay) || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// --- Particles ---
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = 30;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero__particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.bottom = '-2px';
    particle.style.animationDuration = (4 + Math.random() * 8) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.width = (1 + Math.random() * 2) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}

// --- Animated Counters ---
function initCounters() {
  const counters = document.querySelectorAll('[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const duration = 2000;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current.toLocaleString();
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

// --- Footer Year ---
function setFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
