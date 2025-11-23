import React from 'react';
import Header from '../componentes/header';

import Logo_NeuDeDis from '../assets/Imagenes/Logo_NeuDeDis.svg';

function Actividades() {
  return (
    <div className='bg-[#9BDAF2]'>
      <Header></Header> 
      {/* Actividades */}
      {/* Título */}
      <div className='flex justify-center'><h1 className='text-4xl font-bold mb-10 mt-[15vh]'>Actividades</h1></div>
        <div className='flex flex-wrap p-2 justify-center'>
          {/* Tarjeta */}

          <button className='cursor-pointer hover:scale-102 transition-transform duration-300 m-6 animacion-bajar'>
            {/* Tarjeta */}
            <div className="min-w-[600px] max-h-[300px] flex rounded-lg bg-white hover:bg-[#49a646ab]">
              
            {/* Imagen (40%) */}
            <div className="w-[40%] h-[300px] p-4">
              <img 
                src={Logo_NeuDeDis} 
                alt="Logo_NeuDeDis" 
                className="w-full h-full rounded-md"
                />
            </div>

            {/* Contenido (60%) */}
            <div className="w-[60%] flex flex-col justify-center p-4">
              <h1 className="text-xl font-bold mb-2">HEADER</h1>
                <p className="max-h-[280px]">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem corporis sint animi iusto magnam.
                  Nobis repellat quos vitae ipsa laudantium deleniti distinctio quod optio magnam pariatur!
                  Veritatis impedit voluptate voluptatibus.
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem corporis sint animi iusto magnam.
                  Nobis repellat quos vitae ipsa laudantium deleniti distinctio quod optio magnam pariatur!
                  Veritatis impedit voluptate voluptatibus.....
                </p>
              </div>
            </div>
          </button>

          {/* Tarjeta */}
          <button className='cursor-pointer hover:scale-102 transition-transform duration-300 hover:drop-shadow-[0_0_15px_#1F1F1F] m-6 animacion-bajar'>
            {/* Tarjeta */}
            <div className="min-w-[600px] max-h-[300px] w-full flex rounded-lg bg-white">

            {/* Imagen (40%) */}
            <div className="w-[40%] h-[300px] p-4">
              <img 
                src={Logo_NeuDeDis} 
                alt="Logo_NeuDeDis" 
                className="w-full h-full rounded-md"
                />
            </div>

            {/* Contenido (60%) */}
            <div className="w-[60%] flex flex-col justify-center p-4">
              <h1 className="text-xl font-bold mb-2">HEADER</h1>
                <p className="max-h-[280px]">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem corporis sint animi iusto magnam.
                  Nobis repellat quos vitae ipsa laudantium deleniti distinctio quod optio magnam pariatur!
                  Veritatis impedit voluptate voluptatibus.
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quidem corporis sint animi iusto magnam.
                  Nobis repellat quos vitae ipsa laudantium deleniti distinctio quod optio magnam pariatur!
                  Veritatis impedit voluptate voluptatibus.....
                </p>
              </div>
            </div>
          </button>

        </div>
    </div>
  );
}

export default Actividades;