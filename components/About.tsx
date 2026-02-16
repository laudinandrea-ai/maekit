/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-white">
      
      <div className="py-40 px-6 md:px-12 max-w-[1800px] mx-auto flex flex-col md:flex-row items-start gap-20 md:gap-40">
        <div className="md:w-2/5">
          <span className="text-[#64748B] font-bold text-xs uppercase tracking-[0.5em] mb-10 block">Nuestro Propósito</span>
          <h2 className="text-5xl md:text-8xl font-extrabold text-[#1E293B] leading-[0.9] tracking-tighter">
            Inspirar a <br/> <span className="italic">quienes</span> <br/> enseñan.
          </h2>
        </div>
        <div className="md:w-3/5 max-w-3xl">
          <p className="text-xl md:text-2xl text-[#1E293B] font-medium leading-relaxed mb-12 drop-cap">
            En MaeKit, entendemos que ser docente es más que un trabajo. Por eso creamos herramientas para organizar tu día y equipar tu aula, para que vos te enfoques en lo más importante: <span className="italic text-[#8B5CF6]">inspirar a tus alumnos</span>.
          </p>
          <p className="text-xl md:text-2xl text-[#64748B] font-regular leading-relaxed mb-16">
          En MaeKit, transformamos la pasión de enseñar en una experiencia más organizada y creativa. Acompañamos tu labor diaria con todo lo que necesitás: desde indumentaria profesional y artículos de librería, hasta recursos didácticos y planificaciones listas para usar. Cada detalle está diseñado para simplificar tu día a día y potenciar tu impacto en el aula.
          </p>
          
          <div className="relative">
            <img 
                src="/materiales.png" 
                alt="Docente inspirando" 
                className="w-full h-[600px] object-cover grayscale-[0%] brightness-105 shadow-2xl rotate-1"
            />
            <div className="absolute -bottom-8 -right-8 bg-[#FACC15] p-10 max-w-xs shadow-xl rotate-[2deg]">
                <p className="text-sm font-bold italic text-[#1E293B]">"Equipar el aula es preparar el escenario donde ocurre la magia del aprendizaje."</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[90vh]">
        <div className="order-2 lg:order-1 relative h-[500px] lg:h-auto overflow-hidden group">
           <img 
             src="/recursos-digitales2.png" 
             alt="Materiales pedagógicos" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110"
           />
        </div>
        <div className="order-1 lg:order-2 flex flex-col justify-center p-12 lg:p-32 bg-[#8B5CF6]/5">
           <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#64748B] mb-8">Recursos Gratis</span>
           <h3 className="text-5xl md:text-7xl font-extrabold mb-10 text-[#1E293B] leading-none tracking-tighter">
             Recursos digitales <span className="italic text-[#8B5CF6]">Gratis</span> para <br/> <span className="italic">tu labor.</span>
           </h3>
           <p className="text-xl text-[#64748B] font-regular leading-relaxed mb-16 max-w-lg">
           Potenciá tus clases con nuestra selección de recursos digitales gratuitos. Materiales listos para descargar y usar, diseñados para simplificar tu planificación y llevar nuevas ideas al aula sin costo alguno.
           </p>
           <button className="self-start text-[10px] font-bold uppercase tracking-[0.3em] border-b-2 border-[#1E293B] pb-2 hover:text-[#8B5CF6] hover:border-[#8B5CF6] transition-all">Explorar recursos</button>
        </div>
      </div>
    </section>
  );
};

export default About;