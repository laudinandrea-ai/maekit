/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, JournalArticle } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'm1',
    name: 'Guardapolvo Profesional MaeKit',
    tagline: 'Tu uniforme, tu orgullo.',
    description: 'Diseño ergonómico y tela de alta resistencia para acompañar tu movimiento en el aula.',
    longDescription: 'Nuestra indumentaria está pensada para la docente real. Confeccionado con tejidos que no necesitan planchado y bolsillos reforzados para llevar todo lo que el día a día exige.',
    price: 55000,
    communityPrice: 48000,
    category: 'Indumentaria',
    imageUrl: '/guardapolvo.png',
    features: ['Tela antimanchas', 'Corte entallado profesional', 'Bolsillos de gran capacidad'],
    storeUrl: 'https://www.maekit.com.ar/'
  },
  {
    id: 'm2',
    name: 'Juego Didáctico "Mitaí Explorador"',
    tagline: 'Despertando la curiosidad.',
    description: 'Juego de madera reciclada diseñado para estimular el pensamiento lógico y la motricidad.',
    longDescription: 'Un recurso versátil que se adapta a diferentes edades. El Set Mitaí permite trabajar secuencias, colores y formas, fomentando la autonomía y el juego libre en el aula.',
    price: 7500,
    communityPrice: 6500,
    category: 'Recursos Didácticos',
    imageUrl: '/juegos.png',
    features: ['Madera de origen sustentable', 'Pinturas no tóxicas', 'Guía de actividades incluida'],
    storeUrl: 'https://www.maekit.com.ar/'
  },
  {
    id: 'm3',
    name: 'Agenda Docente MaeKit 2026',
    tagline: 'El caos, bajo control.',
    description: 'La herramienta definitiva para organizar planificaciones, asistencias y notas importantes.',
    longDescription: 'Diseñada escuchando a cientos de docentes. Incluye secciones para control de licencias, actos escolares, reuniones de padres y un layout semanal extra grande.',
    price: 18000,
    communityPrice: 12000,
    category: 'Planificación',
    imageUrl: '/agenda-2.png',
    features: ['Anillado metálico reforzado', 'Stickers organizadores', 'Calendario de efemérides'],
    storeUrl: 'https://www.maekit.com.ar/'
  },
  {
    id: 'm4',
    name: 'Vaso Térmico "Docente con Energía"',
    tagline: 'Tu café, siempre a punto.',
    description: 'Mantiene la temperatura ideal durante toda la jornada, desde el primer recreo hasta la salida.',
    longDescription: 'Vaso de acero inoxidable con doble capa térmica. Resistente a golpes y con cierre hermético para evitar accidentes sobre tus planificaciones.',
    price: 25000,
    communityPrice: 19000,
    category: 'Accesorios',
    imageUrl: '/vaso-termico.png',
    features: ['Acero inoxidable 304', 'Mantiene 6h calor / 12h frío', 'Libre de BPA'],
    storeUrl: 'https://www.maekit.com.ar/'
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "El Arte del Aula Zen",
        date: "15 de Mayo, 2025",
        excerpt: "Cómo el diseño minimalista puede transformar el comportamiento de tus alumnos.",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1000",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-12 drop-cap" },
                "Un aula no es solo un contenedor de pupitres; es un ecosistema emocional. El exceso de estímulos visuales a menudo conduce a una fatiga cognitiva que tanto alumnos como docentes sufren sin darse cuenta."
            ),
            React.createElement("div", { className: "my-20 p-16 bg-[#8B5CF6] text-white text-center rounded-[32px] mitai-shadow" },
                React.createElement("p", { className: "text-2xl md:text-3xl font-extrabold leading-tight" }, 
                    "\"La claridad en el espacio es el primer paso hacia el aprendizaje.\""
                )
            ),
            React.createElement("p", null, "En MaeKit, abordamos el espacio desde el periodismo de diseño: cada objeto debe justificar su presencia.")
        )
    },
    {
        id: 2,
        title: "Empatía Digital",
        date: "2 de Mayo, 2025",
        excerpt: "La pedagogía del afecto y el tacto en entornos tecnológicos.",
        image: "/inspiracion.png",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-12 drop-cap" },
                "En la era de la IA, lo que nos hace profundamente humanos cobra un valor incalculable. La educación no es solo transferencia de datos, es presencia."
            )
        )
    },
    {
      id: 3,
      title: "Empatía Digital",
      date: "2 de Mayo, 2025",
      excerpt: "La pedagogía del afecto y el tacto en entornos tecnológicos.",
      image: "/inspiracion.png",
      content: React.createElement(React.Fragment, null,
          React.createElement("p", { className: "mb-12 drop-cap" },
              "En la era de la IA, lo que nos hace profundamente humanos cobra un valor incalculable. La educación no es solo transferencia de datos, es presencia."
          )
      )
    }
];

export const BRAND_NAME = 'MaeKit';
export const VIOLET_MAE = '#8B5CF6';
export const PINK_MAE = '#F472B6';
export const YELLOW_MAE = '#FACC15';
export const DARK_MAE = '#1E293B';
export const STORE_URL = 'https://www.maekit.com.ar/';
