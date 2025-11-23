import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../componentes/header';
import Footer from '../componentes/Footer';
import Carousel from '../componentes/Carousel';
import Logo_NeuDeDis from '../assets/Imagenes/Logo_NeuDeDis.svg';

function Inicio() {
  return (
    <div className='bg-[#F8FAFC]'>
      <Header></Header>
      <Carousel></Carousel>

        {/* Titulo */}
      <div className='flex flex-col items-center justify-content w-full min-h-[25vh] mt-[5vh] p-10 bg-[#9BDAF2]'>
        <div><h1 className='text-6xl mb-6 animacion-bajar font-bold'>¡BIENVENIDO A NEU.DE.DIS!</h1></div>
        <div><p className='text-xl max-w-[790px] text-center'> SOMOS UNA ASOCIACIÓN CIVIL SIN FINES DE LUCRO QUE DESDE 2006 TRABAJA POR LA INCLUSIÓN SOCIAL DE PERSONAS CON DISCAPACIDAD EN LA PROVINCIA DE NEUQUÉN. SUS SIGLAS SIGNIFICAN NEUQUÉN DEPORTE Y DISCAPACIDAD.</p></div>
      </div>

      {/* Ultimas Noticias */}
      <div className='flex flex-col items-center justify-content w-full mt-10 mb-10 p-10'>
        <h2 className='text-4xl font-bold mb-10'>Noticias</h2>
        <div className='flex flex-col items-center justify-content'>
          {/* Tarjeta */}
          <div className="max-w-[700px] w-full flex rounded-lg overflow-hidden aparecer p-4 m-2">

            {/* Imagen (40%) */}
            <div className="w-[40%] h-[300px] mr-4">
              <img 
                src={Logo_NeuDeDis} 
                alt="Logo_NeuDeDis" 
                className="w-full h-full rounded-md mr-4"
                />
            </div>
            
            {/* Contenido (60%) */}
            <div className="w-[60%] flex flex-col justify-center">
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
           {/* Tarjeta */}
          <div className="max-w-[700px] w-full flex rounded-lg overflow-hidden aparecer p-4 m-2">

            {/* Imagen (40%) */}
            <div className="w-[40%] h-[300px] mr-4">
              <img 
                src={Logo_NeuDeDis} 
                alt="Logo_NeuDeDis" 
                className="w-full h-full rounded-md mr-4"
                />
            </div>
            
            {/* Contenido (60%) */}
            <div className="w-[60%] flex flex-col justify-center">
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
        </div>
      </div>

      {/* sobre nosotros */}
      <div className='flex flex-col justify-content w-full p-10 bg-[#9BDAF2] mb-6 h-[300px]'>
        <div><h1 className='text-5xl mb-6 font-bold text-start ml-20 aparecer-izq'>¡CONOCENOS!</h1></div>
        <div><p className='text-xl mb-6 max-w-[790px] text-start ml-20 aparecer-izq'> SOMOS UNA ASOCIACIÓN CIVIL SIN FINES DE LUCRO QUE DESDE 2006 TRABAJA POR LA INCLUSIÓN SOCIAL DE PERSONAS CON DISCAPACIDAD EN LA PROVINCIA DE NEUQUÉN. SUS SIGLAS SIGNIFICAN NEUQUÉN DEPORTE Y DISCAPACIDAD.</p></div>
        <div><Link to='/sobreNosotros' >
        <p className='p-2 pl-4 pr-4 ml-20 w-[250px] text-center text-l font-bold cursor-pointer 
        hover:bg-[#9BDAF2] 
        hover:text-white 
        hover:border-4 
        hover:border-white
        border-white
        border-4 
        transition-colors duration-300 rounded-3xl bg-white aparecer'>SOBRE NOSOTROS</p>
        </Link></div>
      </div>
      <br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
      {/* sobre nosotros */}
      <div className='flex flex-col justify-content w-full p-10 bg-[#9BDAF2] mb-6 h-[300px]'>
        <div><h1 className='text-5xl mb-6 font-bold text-start ml-20 aparecer-izq'>¿COMO AYUDO?</h1></div>
        <div><p className='text-xl mb-6 max-w-[790px] text-start ml-20 aparecer-izq'> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi sequi voluptas nobis tempora quidem excepturi porro vitae, expedita veniam quo eos quis veritatis explicabo ducimus corporis quas cupiditate aspernatur earum!.</p></div>
          <div className='flex'>
            <div>
              <Link to='/sobreNosotros' >
                <p className='p-2 pl-4 pr-4 ml-20 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-[#9BDAF2] 
                  hover:text-white 
                  hover:border-4 
                  hover:border-white
                  border-white
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-white aparecer'>
                    QUIERO SER VOLUNTARIO
                </p>
              </Link>
            </div>
            <div>
              <Link to='/donar' >
                <p className='p-2 pl-4 pr-4 ml-20 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-[#9BDAF2] 
                  hover:text-black 
                  hover:border-4 
                  hover:border-white
                  border-white
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-white aparecer'>
                    QUIERO DONAR
                </p>
              </Link>
            </div>
          </div>
      </div>
      <br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
      
      {/* ubicación */}
      <div className='flex flex-col justify-content w-full p-10 bg-[#9BDAF2] mb-6 h-[300px]'>
        <div><h1 className='text-5xl mb-6 font-bold text-start ml-20 aparecer-izq'>¿DONDE QUEDA?</h1></div>
        <div><p className='text-xl mb-6 max-w-[790px] text-start ml-20 aparecer-izq'> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi sequi voluptas nobis tempora quidem excepturi porro vitae, expedita veniam quo eos quis veritatis explicabo ducimus corporis quas cupiditate aspernatur earum!.</p></div>
          <div className='flex'>
            <div>
              <Link to='/' >
                <p className='p-2 pl-4 pr-4 ml-20 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-[#9BDAF2] 
                  hover:text-black 
                  hover:border-4 
                  hover:border-white
                  border-white
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-white aparecer'>
                    UBICACIÓN
                </p>
              </Link>
            </div>
            <div>
              <Link to='/' >
                <p className='p-2 pl-4 pr-4 ml-20 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-[#9BDAF2] 
                  hover:text-black 
                  hover:border-4 
                  hover:border-white
                  border-white
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-white aparecer'>
                    VIDEO GUÍA
                </p>
              </Link>
            </div>
          </div>
      </div>
      <br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
      
      <Footer></Footer>
    </div>
  );
}

export default Inicio;