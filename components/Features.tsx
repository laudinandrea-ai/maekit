/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const linkStyles = "self-start text-[10px] font-bold uppercase tracking-[0.3em] border-b-2 border-[#1E293B] pb-2 hover:text-[#8B5CF6] hover:border-[#8B5CF6] transition-all";
const Features: React.FC = () => {
  return (
    <section className="bg-[#EBE7DE]">
      {/* Feature Block 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        <div className="order-2 lg:order-1 relative h-[500px] lg:h-auto overflow-hidden">
           <img 
             src="/interior-diseño.png" 
             alt="Tienda Maekit" 
             className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s]"
           />
        </div>
        <div className="order-1 lg:order-2 flex flex-col justify-center p-12 lg:p-24 bg-[#E5D1E0]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#64748B] mb-6">La Tienda MaeKit</span>
           <h3 className="text-4xl md:text-5xl font-extrabold mb-10 text-[#2C2A26] leading-tight">
            Un rincón pensado para tu <span className="italic text-[#8B5CF6]">inspiración</span>.
           </h3>
           <p className="text-xl text-[#64748B] font-regular leading-relaxed mb-16 max-w-lg">
           Vení a conocer la Tienda MaeKit, un espacio físico donde la creatividad y la labor docente se encuentran. Tocá las texturas de nuestra indumentaria, probá los juegos didácticos y llevate todo lo que necesitás para que tu aula brille. ¡Te esperamos para compartir un momento entre colegas!
           </p>
           <a href="https://maps.app.goo.gl/W8Jzpx9hNigrsu4dA" className={linkStyles}>Cómo llegar a nuestra tienda</a>
        </div>
      </div>

      {/* Feature Block 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#C8A2C8] text-[#8B5CF6]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2C2A26] mb-6">La Comunidad MaeKit</span>
           <h3 className="text-4xl md:text-5xl font-extrabold mb-10 text-white leading-tight">
           Crecé en <span className="italic text-[#8B5CF6]">comunidad</span>.
           </h3>
           <p className="text-xl text-[#2C2A26] font-regular leading-relaxed mb-16 max-w-lg">
           Sumate a un espacio diseñado por y para docentes. En la Comunidad MaeKit, creemos en el aprendizaje continuo: por eso te ofrecemos charlas con especialistas, cursos y talleres prácticos donde compartimos herramientas reales para los desafíos de hoy. Acá, tu experiencia se encuentra con nuevas ideas.
           </p>
          <p className="text-xl text-[#2C2A26] font-regular leading-relaxed mb-16 max-w-lg">
            <a href="#" className={linkStyles}>Próximas charlas</a>
            <span className="no-underline"> ● </span>
            <a href="#" className={linkStyles}>Próximos cursos</a>
            <span className="no-underline"> ● </span>
            <a href="#" className={linkStyles}>Próximos talleres</a>
          </p>
        </div>
        <div className="relative h-[500px] lg:h-auto overflow-hidden">
           <img 
             src="/talleres.png" 
             alt="Woman sitting on wooden floor reading" 
             className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s] brightness-90"
           />
        </div>
      </div>
    </section>
  );
};

export default Features;
