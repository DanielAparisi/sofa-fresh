import type { ImageMetadata } from 'astro';

import turquesaAntes from '../assets/img/turquesa-antes.webp';
import turquesaDespues from '../assets/img/turquesa-despues.webp';
import naranjaAntes from '../assets/img/naranja-antes.webp';
import naranjaDespues from '../assets/img/naranja-despues.webp';
import colchonAntes from '../assets/img/colchon-antes.webp';
import colchonDespues from '../assets/img/colchon-despues.webp';
import grisAntes from '../assets/img/gris-antes.webp';
import grisDespues from '../assets/img/gris-despues.webp';

export const site = {
  name: 'Sofá Fresh',
  legalName: 'Sofá Fresh Servicio',
  url: 'https://limpieza-tapiceria-es.netlify.app',
  phone: '+34604805118',
  phoneDisplay: '604 80 51 18',
  tiktok: 'https://www.tiktok.com/@tapizadosfresh',
  tiktokHandle: '@tapizadosfresh',
  hours: 'Lunes a sábado · 7:00 – 19:00',
  area: 'Albacete y provincia',
  street: 'Calle Padre Romano, 32',
  city: 'Albacete',
};

const mapsQuery = encodeURIComponent(`${site.street}, ${site.city}`);

export const maps = {
  embed: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
};

/** Enlace de WhatsApp con mensaje opcional ya escrito. */
export const wa = (text?: string) =>
  `https://wa.me/${site.phone.replace('+', '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const tel = `tel:${site.phone}`;

export const strip = ['Sofás', 'Colchones', 'Alfombras', 'Sillones', 'Sillas', 'Cabeceros', 'Pufs'];

export const services = [
  {
    title: 'Sofás y chaise longue',
    text: 'De 2 y 3 plazas, rinconeras y chaise longue. Manchas de comida y bebida, pelo y olor de mascotas.',
    tags: 'Tela · Microfibra · Chenilla · Polipiel',
  },
  {
    title: 'Colchones',
    text: 'Higienizado a fondo. Manchas de sudor, orina y humedad fuera, y sin malos olores.',
    tags: 'Individual · Matrimonio · Infantil',
  },
  {
    title: 'Alfombras',
    text: 'Alfombras de salón y dormitorio, limpias en tu propia casa. Polvo, manchas y olores.',
    tags: 'Pelo corto · Pelo largo · Sintéticas',
  },
  {
    title: 'Sillones y butacas',
    text: 'Relax, orejeros y butacas. Reposabrazos y cabezales, donde más se nota el uso diario.',
    tags: 'Tejidos delicados incluidos',
  },
  {
    title: 'Sillas, cabeceros y pufs',
    text: 'Sillas de comedor tapizadas, cabeceros de cama, pufs y canapés tapizados.',
    tags: 'Cualquier pieza tapizada',
  },
];

export interface Result {
  title: string;
  note: string;
  before: ImageMetadata;
  after: ImageMetadata;
}

export const results: Result[] = [
  { title: 'Rinconera turquesa', note: 'Color recuperado', before: turquesaAntes, after: turquesaDespues },
  { title: 'Chaise longue de chenilla', note: 'Tejido como nuevo', before: naranjaAntes, after: naranjaDespues },
  { title: 'Colchón', note: 'Manchas de sudor eliminadas', before: colchonAntes, after: colchonDespues },
  { title: 'Sofá gris y puf', note: 'Manchas fuera', before: grisAntes, after: grisDespues },
];

export const steps = [
  { title: 'Mándanos una foto', text: 'Del sofá, colchón o alfombra, por WhatsApp. Si lo prefieres, llámanos.' },
  { title: 'Te damos el precio', text: 'Precio cerrado al momento, sin sorpresas. Quedamos el día y la hora que te venga bien.' },
  { title: 'Vamos a tu casa', text: 'Limpiamos a fondo sin mover tus muebles. En 4 – 6 horas está seco y huele a limpio.' },
];

export const reviews = [
  { name: 'Susi HG', text: 'Fantástico, mi sofá blanco vuelve a ser el de antes. Sin duda os recomiendo.' },
  { name: 'Cristina Laguna', text: 'Excelente servicio, muy profesional, estamos muy contentos con el resultado. Los recomiendo sin lugar a duda.' },
  { name: 'Pilar Carrasco', text: 'Os recomiendo sin duda, el mejor servicio que tuve. La atención, el trato y la limpieza, de maravilla.' },
  { name: 'Pilar G.', text: 'Muy buen servicio, el sofá quedó impecable. Lo recomiendo sin lugar a duda.' },
  { name: 'Leonardo', text: 'La atención y el servicio de limpieza, excelente. Gracias por su servicio, mi amigo.' },
];
