import React from 'react';
import { Link } from 'react-router-dom';
import Logo_NeuDeDis_Semi from '../assets/Imagenes/Logo_NeuDeDis_Solo.svg';
import { FaFacebook  } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { FaPhone } from "react-icons/fa6";

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full flex justify-between items-center h-[10vh] px-8 border-b-4 border-[#49A646] bg-white z-50">
      <div className='w-35 h-20'>
        <Link to='/' ><img src={Logo_NeuDeDis_Semi} alt="Logo_NeuDeDis" className='w-full h-full animacion-escala-logo'/></Link>
      </div>
      <div className='absolute left-1/2 transform -translate-x-1/2 flex items-center'>
        <div className='m-5'>
          <Link to='/' ><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl'>INICIO</p></Link>
        </div>
        <div className='m-5'>
          <Link to='/noticias' ><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl'>NOTICIAS</p></Link>
        </div>
        
        <div className='m-5'>
          <Link to='/actividades' ><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl'>ACTIVIDADES</p></Link>
        </div>
        <div className='m-5'>
          <Link to='/sobreNosotros' ><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl w-[173px]'>SOBRE NOSOTROS</p></Link>
        </div>
        <div className='m-5'>
          <Link to='/donar' ><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl'>DONAR</p></Link>
        </div>
      </div>
      <div className='w-35 h-20 flex items-center'>
        <div className='m-2'><FaFacebook size={30} className='hover:text-[#1877F2] animacion-escala cursor-pointer'/></div>
        <div className='m-2'><GrInstagram size={30} className='hover:text-[#E1306C] animacion-escala cursor-pointer'/></div>
        <div className='m-2'><FaPhone size={30} className='hover:text-[#49A646] animacion-escala cursor-pointer'/></div>
      </div>
    </header>
  );
}

export default Header;