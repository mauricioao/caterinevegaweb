// Every visible text of the site lives here.

const PHONE = '51997896747';
const whatsapp = (message: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

// 'a' teal and peach, 'b' olive and linen, 'c' mist. Colors in src/styles/palettes.css.
export const palette: 'a' | 'b' | 'c' = 'a';

export const site = {
  name: 'Caterine Vega',
  tagline: 'Psicología clínica y psicoterapia',
  title: 'Psicóloga en San Borja, Lima y online | Caterine Vega',
  description:
    'Psicóloga clínica en San Borja, Lima, y online. Terapia DBT y ACT para adultos: ansiedad, desregulación emocional, TEPT, depresión y pareja.',
  license: '38986',
  instagram: { label: '@psicocaterine.vega', href: 'https://www.instagram.com/psicocaterine.vega/' },
};

export const links = {
  appointment: whatsapp('Hola Caterine, vi tu página web y quisiera información para una cita.'),
  prices: whatsapp('Hola Caterine, vi tu página web y quisiera consultar los precios.'),
};

export const nav = [
  { href: '#motivos', label: 'Qué atiendo' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#modalidades', label: 'Servicios' },
  { href: '#opiniones', label: 'Opiniones' },
  { href: '#enfoque', label: 'Mi enfoque' },
  { href: '#preguntas', label: 'Preguntas' },
];

export const hero = {
  eyebrow: 'Psicóloga clínica en San Borja, Lima\u00a0-\u2060\u00a0Perú',
  title: 'Comprender nuestra historia no significa que estemos destinados a vivir siempre en ella.',
  text: 'Psicoterapia para adultos. Un espacio para comprender, aceptar y construir cambios hacia una vida más amable y flexible.',
  cta: 'Escríbeme por WhatsApp',
  note: 'Atención virtual y presencial. Escríbeme y te envío mi agenda.',
  imageAlt: 'Caterine Vega, psicóloga clínica, con saco claro y sonriendo',
};

// The client's own wording, from here to `training`: do not simplify the clinical terms.
export const about = {
  title: 'Hola, soy Caterine',
  lead: 'Soy psicóloga clínica y psicoterapeuta conductual-contextual, especializada en trastornos de ansiedad y desregulación emocional. También acompaño a personas que atraviesan experiencias traumáticas, depresión y dificultades en sus relaciones de pareja.',
  text: [
    'Mi práctica clínica integra terapias basadas en evidencia científica, adaptadas a las necesidades y objetivos de cada persona.',
    'Creo en una psicoterapia que combina rigor clínico y calidez humana, y que promueve el cambio desde la flexibilidad y la compasión.',
  ],
};

type Service = { title: string; topics: string[]; help?: { label: string; href: string } };

export const services: { title: string; text: string; items: Service[] } = {
  title: '¿En qué puedo acompañarte?',
  text: 'Atiendo a personas adultas en temas como:',
  items: [
    { title: 'Ansiedad', topics: ['Ansiedad generalizada', 'Ansiedad social', 'Fobias específicas'] },
    { title: 'Desregulación Emocional', topics: ['Trastorno límite de la personalidad (TLP)', 'Trastorno de estrés post-traumático (TEPT)'] },
    { title: 'Pareja y relaciones', topics: ['Infidelidad', 'Duelo y separación', 'Conflictos interpersonales'] },
    {
      title: 'Depresión',
      topics: ['Depresión y distimia', 'Duelo y duelo complejo', 'Riesgo suicida'],
      help: { label: 'Si estás en peligro ahora, busca ayuda inmediata', href: '#ayuda' },
    },
  ],
};

export const quote = 'El cambio comienza cuando, aun sintiendo el malestar, elegimos dar un paso diferente.';

export const approach = {
  title: 'Mi enfoque terapéutico',
  text: 'Mi base es la psicoterapia conductual-contextual.',
  items: [
    { name: 'Terapia Dialéctica Conductual (DBT)', text: 'Habilidades para manejar emociones intensas y momentos de crisis.' },
    { name: 'Terapia de Aceptación y Compromiso (ACT)', text: 'Hacer espacio a lo que sientes y avanzar hacia lo que te importa.' },
    { name: 'Terapia Integral de Pareja (TIP)', text: 'Comprender los conflictos y trabajar la aceptación y el cambio en la relación.' },
    { name: 'Protocolo Unificado (UP)', text: 'Enfoque transdiagnóstico que ayuda a responder mejor a las emociones y combatir la evitación.' },
  ],
};

export const training = {
  title: 'Formación',
  text: [
    'Soy psicóloga clínica y psicoterapeuta, realicé una Maestría en Psicología Clínica y de la Salud en la UNIFÉ.',
    'A lo largo de mi trayectoria me he especializado en terapias basadas en evidencia en instituciones de Perú, España y México: me formé en Terapia Dialéctica Conductual (DBT) en el Centro Contexto DBT, en Terapia de Aceptación y Compromiso (ACT) en el Instituto Peruano de Psicología Contextual - Dirección Valiosa, en Terapia Racional Emotivo Conductual (TREC) y Terapia Cognitivo Conductual (TCC) en Psicotrec. Asimismo, me formé en Terapia Integral de Pareja en Terapias Contextuales de España y en Intercontex-Perú.',
    'Cursé un Diplomado para la Intervención del Trastorno de Estrés Postraumático (TEPT) en el Centro de Psicología Contextual México. Además, tengo entrenamiento en modelos y protocolos como BATD, FAP y Protocolo Unificado. He realizado y sigo realizando diversos cursos de actualización para mejorar mi práctica clínica.',
  ],
};

export const modalities = {
  title: 'Terapia individual',
  cta: 'Consulta los precios',
  items: [
    { name: 'Modalidad Virtual', text: 'Sesiones por Zoom o Meet.' },
    { name: 'Modalidad Presencial', text: 'Consultorio privado en San Borja, Lima, Perú.' },
  ],
};

// Verbatim excerpts from Doctoralia. Initials only, and nothing that reveals a diagnosis.
export const reviews = {
  title: 'Lo que dicen mis consultantes',
  text: 'Más de 60 opiniones en Doctoralia, con 5 de 5 estrellas',
  items: [
    {
      quote: 'Me sentí escuchada y comprendida desde el inicio. La forma en que guía las sesiones es clara y respetuosa, ayudándome a entender mejor mis emociones y patrones.',
      author: 'C. M.',
      date: 'abril de 2026',
    },
    {
      quote: 'Me sentí muy aliviada después de nuestra primera sesión. Agradezco el tiempo que dedicó para hacerme preguntas y para explicarme distintos puntos a trabajar.',
      author: 'V.',
      date: 'noviembre de 2023',
    },
    {
      quote: 'Emplea estrategias que están sustentadas por la evidencia verificable de sus resultados, lo que a mí en particular me dio mucha tranquilidad y era lo que venía buscando hace tiempo.',
      author: 'M. A.',
      date: 'septiembre de 2022',
    },
  ],
};

export const faq: { title: string; items: { q: string; a: string; link?: { label: string; href: string } }[] } = {
  title: 'Preguntas frecuentes',
  items: [
    { q: '¿Cómo solicito una cita?', a: 'Escríbeme por WhatsApp. Yo misma manejo mi agenda y coordinamos el día, la hora y la modalidad. No necesitas contar todo en el primer mensaje.' },
    { q: '¿Tengo que conocer mi diagnóstico para sacar una cita contigo?', a: 'No. Puedes escribirme aunque no tengas un diagnóstico o todavía no sepas cómo explicar lo que te pasa.' },
    { q: '¿Dónde queda el consultorio?', a: 'En San Borja, Lima. Te comparto la dirección exacta por WhatsApp al coordinar tu cita presencial.' },
    {
      q: '¿Cuánto cuesta la consulta?',
      a: 'Escríbeme y te envío la información actualizada.',
      link: { label: 'Consulta los precios por WhatsApp', href: links.prices },
    },
  ],
};

export const contact = {
  title: 'Conversemos',
  text: 'Escríbeme para pedir una cita o resolver tus dudas.',
  urgent: {
    title: 'Si necesitas ayuda inmediata',
    before: 'Ni esta página ni este WhatsApp atienden emergencias. En Perú, llama gratis a la',
    line: { label: 'Línea 113', href: 'tel:113' },
    after: ', opción 5 (salud mental, las 24 horas). Si hay peligro inmediato, acude a la emergencia más cercana.',
  },
};

export const notFound = {
  title: 'No encontramos esta página',
  text: 'Puede que el enlace haya cambiado o esté incompleto.',
  home: 'Volver al inicio',
};
