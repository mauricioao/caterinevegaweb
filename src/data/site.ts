// Every visible text of the site lives here.

const PHONE = '51997896747';
const whatsapp = (message: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

// 'a' teal and peach, 'b' olive and linen, 'c' mist. Colors in src/styles/palettes.css.
export const palette: 'a' | 'b' | 'c' = 'a';

export const site = {
  name: 'Caterine Vega',
  tagline: 'Psicología clínica y psicoterapia',
  title: 'Caterine Vega | Psicóloga clínica en Lima y online',
  description:
    'Psicóloga clínica en San Borja, Lima, y online. Psicoterapia para adultos: ansiedad, emociones intensas, pareja, depresión y duelo.',
  license: '38986',
  phone: { label: '(+51) 997 896 747', href: `tel:+${PHONE}` },
  instagram: { label: '@psicocaterine.vega', href: 'https://www.instagram.com/psicocaterine.vega/' },
};

export const links = {
  appointment: whatsapp('Hola Caterine, vi tu página web y quisiera información para una cita.'),
  prices: whatsapp('Hola Caterine, vi tu página web y quisiera consultar los precios.'),
};

export const nav = [
  { href: '#motivos', label: 'Qué atiendo' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#modalidades', label: 'Modalidades' },
  { href: '#opiniones', label: 'Opiniones' },
  { href: '#enfoque', label: 'Mi enfoque' },
  { href: '#preguntas', label: 'Preguntas' },
];

export const hero = {
  title: 'Comprenderte también es parte del cambio.',
  text: 'Psicoterapia para personas adultas: ansiedad, emociones intensas, pareja, depresión y duelo. Un espacio para entender lo que te pasa y aprender nuevas formas de afrontarlo.',
  cta: 'Escríbeme por WhatsApp',
  reassurance: 'Yo misma manejo mi agenda. Para empezar, basta con un saludo.',
  note: 'Atención virtual y presencial en San Borja, Lima',
  imageAlt: 'Caterine Vega, psicóloga clínica, sentada en un sillón y sonriendo',
};

export const about = {
  title: 'Hola, soy Caterine',
  lead: 'Soy psicóloga clínica y psicoterapeuta. Me he especializado en ansiedad y en desregulación emocional: cuando las emociones se sienten muy intensas y difíciles de manejar.',
  text: 'También acompaño temas de pareja, depresión y duelo. Trabajo con métodos respaldados por investigación y los adapto a tus necesidades y objetivos.',
};

type Service = { title: string; topics: string[]; help?: { label: string; href: string } };

export const services: { title: string; text: string; items: Service[] } = {
  title: '¿En qué puedo acompañarte?',
  text: 'Atiendo a personas adultas en temas como:',
  items: [
    { title: 'Ansiedad', topics: ['Ansiedad generalizada', 'Ansiedad social', 'Fobias específicas'] },
    {
      title: 'Emociones intensas',
      topics: ['Trastorno límite de la personalidad (TLP)', 'Pensamientos suicidas'],
      help: { label: 'Si estás en peligro ahora, busca ayuda inmediata', href: '#ayuda' },
    },
    { title: 'Pareja y relaciones', topics: ['Infidelidad', 'Duelos', 'Conflictos con otras personas'] },
    { title: 'Depresión y duelo', topics: ['Depresión', 'Duelo', 'Duelo complejo'] },
  ],
};

export const quote = 'Pedir ayuda también es una forma de comenzar a cuidarte.';

export const approach = {
  title: 'Mi enfoque terapéutico',
  text: 'Mi base es la psicoterapia conductual-contextual. Combino estos modelos según lo que necesites.',
  items: [
    { name: 'Terapia de Aceptación y Compromiso (ACT)', text: 'Hacer espacio a lo que sientes y avanzar hacia lo que te importa.' },
    { name: 'Terapia Dialéctica Conductual (DBT)', text: 'Habilidades para manejar emociones intensas y momentos de crisis.' },
    { name: 'Terapia Cognitiva Conductual (TCC)', text: 'Reconocer patrones de pensamiento y conducta, y practicar alternativas.' },
    { name: 'Terapia Integral de Pareja (TIP)', text: 'Comprender los conflictos y trabajar la aceptación y el cambio en la relación.' },
  ],
};

export const training = {
  title: 'Formación',
  imageAlt: 'Caterine Vega con toga y birrete de graduación',
  items: [
    { name: 'Maestría en Psicología Clínica y de la Salud', place: 'UNIFÉ, Perú' },
    { name: 'Especialización en Trastornos de la Conducta Alimentaria', place: 'Somos Mente y Cuerpo, Argentina, 2026' },
    { name: 'Trastorno de estrés postraumático', place: 'Entrenamiento en México' },
    { name: 'Trastornos depresivos', place: 'Entrenamientos en Argentina y México' },
    { name: 'Protocolo Unificado', place: 'Entrenamiento en España' },
  ],
};

export const modalities = {
  title: 'Virtual o presencial',
  cta: 'Consulta los precios',
  items: [
    { name: 'Virtual', text: 'Sesiones por Zoom o Meet.' },
    { name: 'Presencial', text: 'Consultorio privado en San Borja, Lima, Perú.' },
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
      quote: 'Emplea estrategias que están sustentadas por la evidencia verificable de sus resultados, lo que a mí en particular me dio mucha tranquilidad y era lo que venía buscando hace tiempo.',
      author: 'M. A.',
      date: 'septiembre de 2022',
    },
    {
      quote: 'Me sentí muy aliviada después de nuestra primera sesión. Agradezco el tiempo que dedicó para hacerme preguntas y para explicarme distintos puntos a trabajar.',
      author: 'V.',
      date: 'noviembre de 2023',
    },
  ],
};

export const faq: { title: string; items: { q: string; a: string; link?: { label: string; href: string } }[] } = {
  title: 'Preguntas frecuentes',
  items: [
    { q: '¿Cómo solicito una cita?', a: 'Escríbeme por WhatsApp. Yo misma manejo mi agenda y coordinamos el día, la hora y la modalidad. No necesitas contar todo en el primer mensaje.' },
    { q: '¿Tengo que saber qué me pasa para escribirte?', a: 'No. Puedes escribirme aunque todavía no sepas cómo explicarlo.' },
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
  text: 'Escríbeme para pedir una cita o resolver tus dudas. Mi número es',
  urgent: {
    title: 'Si necesitas ayuda inmediata',
    before: 'Ni esta página ni este WhatsApp atienden emergencias. En Perú, llama gratis a la',
    line: { label: 'Línea 113', href: 'tel:113' },
    after: ', opción 5 (salud mental, las 24 horas). Si hay peligro inmediato, acude a la emergencia más cercana.',
  },
};
