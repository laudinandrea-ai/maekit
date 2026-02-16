/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import MaeKitLogo3D from './MaeKitLogo3D';

const Hero: React.FC = () => {
  // 1. Estado para rastrear la posición del mouse
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // 2. Efecto para escuchar el movimiento del mouse
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      // Normalizamos la posición de -1 a 1 para cálculos más fáciles
      const x = (event.clientX / window.innerWidth - 0.5) * 2;
      const y = (event.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // 3. Array de objetos flotantes (Configura aquí tus PNGs)
  const floatingObjects = [
    { id: 1, name: 'Agenda', src: '/Agenda.png', top: '15%', left: '8%', speed: 40, size: 'w-24', rotate: 'rotate-12', delay: '0s' },
    { id: 2, name: 'Vaso de Café', src: '/Vaso.png', top: '65%', left: '12%', speed: -30, size: 'w-32', rotate: '-rotate-6', delay: '1s' },
    { id: 3, name: 'Lápiz', src: '/Lápiz.png', top: '20%', right: '10%', speed: 50, size: 'w-36', rotate: '-rotate-12', delay: '0.5s' },
    { id: 4, name: 'Colores', src: '/Colores.png', top: '70%', right: '15%', speed: -20, size: 'w-20', rotate: 'rotate-45', delay: '1.5s' },
    { id: 5, name: 'Mundo', src: '/Mundo.png', top: '40%', left: '45%', speed: 60, size: 'w-16', rotate: 'rotate-0', delay: '2s' },
  ];

  return (
    <section className="relative w-full h-screen min-h-[850px] overflow-hidden bg-white">
      {/* Imagen de fondo con tratamiento editorial */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/interior-diseño.png"
          alt="Docente inspirando"
          className="w-full h-full object-cover brightness-[0.85] saturate-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6]/30 to-transparent mix-blend-multiply"></div>
      </div>

      {/* --- OBJETOS FLOTANTES INTERACTIVOS --- */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {floatingObjects.map((obj) => (
          <div
            key={obj.id}
            className={`absolute ${obj.size} ${obj.rotate} transition-transform duration-200 ease-out`}
            style={{
              top: obj.top,
              left: obj.left,
              right: obj.right,
              // Animación continua de flotación + Efecto Parallax del mouse
              animation: `floating 4s ease-in-out infinite alternate`,
              animationDelay: obj.delay,
              // Multiplicamos la posición del mouse por la "velocidad" para el parallax
              transform: `translate(${mousePos.x * obj.speed}px, ${mousePos.y * obj.speed}px)`,
            }}
          >
            {/* Reemplazar los src por las rutas reales de tus PNGs transparentes */}
            <div className="w-full h-full bg-white/20 backdrop-blur-md rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] border border-white/40 p-3 flex items-center justify-center">
              {/* Si tienes las imágenes, usa la etiqueta img de abajo. Por ahora dejo un texto de placeholder */}
              <div 
              className="transition-all duration-200 ease-out group-hover:rotate-3"
              style={{ transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)` }}
            >
              <img src={obj.src} alt={obj.name} className="w-full h-full object-contain filter drop-shadow-md" />
              {/* <span className="text-white text-xs font-bold">{obj.name}</span>*/}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* -------------------------------------- */}
      {/* Frase Principal y de Apoyo */}
      <div className="relative z-20 h-full flex flex-col md:flex-row justify-between items-center px-8 md:px-24 max-w-[1800px] mx-auto pt-24 pointer-events-none">
        <div className="animate-fade-in-up max-w-4xl text-center md:text-left pointer-events-auto">
          <span className="inline-block bg-[#FACC15] text-[#1E293B] px-8 py-3 rounded-full text-[11px] font-extrabold uppercase tracking-[0.3em] mb-12 shadow-xl animate-breathing">
          Tu pasión merece calidad premium
          </span>
          <h1 className="text-7xl md:text-[11rem] font-extrabold text-white tracking-tighter mb-10 leading-[0.82] ">
          Cuidamos a quien <br /> <span className="text-[#8B5CF6] drop-shadow-sm">enseña.</span>
          </h1>
          <p className="text-xl md:text-3xl text-white font-semibold leading-relaxed mb-16 tracking-tight max-w-3xl drop-shadow-md">
          Un refugio para quien enseña. Desde tu presentación personal hasta tu organización diaria, te acompañamos para que tu pasión nunca deje de ser un placer.
          </p>

        </div>

        {/* Mitaí como guía visual en el Hero */}
        <div className="hidden lg:flex flex-col items-center animate-fade-in-up [animation-delay:0.4s] pointer-events-auto">
          <div className="relative group cursor-pointer perspective-1000">
            {/* Le agregamos un leve parallax a Mitaí también para que todo conecte */}
            <div 
              className="transition-all duration-200 ease-out group-hover:rotate-3"
              style={{ transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)` }}
            >
              <img src="./Mae.png" className="w-[32rem] h-[18rem] group-hover:scale-105 transition-transform duration-700 filter drop-shadow-[0_35px_35px_rgba(0,0,0,0.25)]" />
            </div>

            {/* Burbuja de diálogo ovalada con "pico" */}
            <div 
              className="absolute -top-40 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-3xl px-12 py-10 rounded-[60px] shadow-[0_40px_80px_-15px_rgba(139,92,246,0.2)] opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-8 group-hover:translate-y-0 w-auto min-w-[340px] max-w-[400px] border border-violet-100/50 z-20 text-center"
            >
              <p className="text-[#1E293B] font-extrabold text-2xl leading-tight tracking-tight">
                ¡Hola! <br />
                <span className="text-[#8B5CF6] text-xl font-bold">Soy la mae Mitaí y te invito a conocer mi mundo!</span>
              </p>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-10 h-10 bg-white/95 rotate-45 border-r border-b border-violet-100/50"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#FACC15" className="w-8 h-8 drop-shadow-md">
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;