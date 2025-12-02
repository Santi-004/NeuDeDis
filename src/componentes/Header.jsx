import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo_NeuDeDis_Semi from '../assets/Imagenes/Logo_NeuDeDis_Solo.svg';
import { FaFacebook } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { FaPhone } from "react-icons/fa6";
import { TiThMenu } from "react-icons/ti";
import { HiOutlineX } from "react-icons/hi";

function Header() {
  const [mostrar, setMostrar] = useState(false);

  // Cerrar menú al hacer clic en un enlace
  const closeMenu = () => {
    setMostrar(false);
  };

  return (
    <header>
      {/* Menú de escritorio - se oculta por debajo de 1100px */}
      <div className='fixed top-0 left-0 w-full flex max-[1100px]:hidden justify-between items-center h-[10vh] px-8 border-b-4 border-[#49A646] bg-white z-50'>
        <div className='w-35 h-20'>
          <Link to='/' onClick={closeMenu}>
            <img src={Logo_NeuDeDis_Semi} alt="Logo NeuDeDis" className='w-full h-full animacion-escala-logo'/>
          </Link>
        </div>
        <div className='absolute left-1/2 transform -translate-x-1/2 flex items-center'>
          <div className='m-5'>
            <Link to='/' onClick={closeMenu}><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl'>INICIO</p></Link>
          </div>
          <div className='m-5'>
            <Link to='/noticias' onClick={closeMenu}><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl'>NOTICIAS</p></Link>
          </div>
          <div className='m-5'>
            <Link to='/actividades' onClick={closeMenu}><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl'>ACTIVIDADES</p></Link>
          </div>
          <div className='m-5'>
            <Link to='/sobreNosotros' onClick={closeMenu}><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl w-[173px]'>SOBRE NOSOTROS</p></Link>
          </div>
          <div className='m-5'>
            <Link to='/donar' onClick={closeMenu}><p className='p-2 pl-4 pr-4 text-l font-bold cursor-pointer hover:bg-[#49A646] hover:text-white transition-colors duration-300 rounded-3xl'>DONAR</p></Link>
          </div>
        </div>
        <div className='w-35 h-20 flex items-center'>
          <a href='https://www.facebook.com/Neu.De.Dis/' target="_blank" rel="noopener noreferrer" className="m-2">
            <FaFacebook size={30} className='hover:text-[#1877F2] animacion-escala cursor-pointer'/>
          </a>
          <a href='https://www.instagram.com/neudedisnqn?igsh=MTk4Zm5peHhwYmRxMg==' target="_blank" rel="noopener noreferrer" className="m-2">
            <GrInstagram size={30} className='hover:text-[#E1306C] animacion-escala cursor-pointer'/>
          </a>
          <a href='tel:+5492990000000' className="m-2">
            <FaPhone size={30} className='hover:text-[#49A646] animacion-escala cursor-pointer'/>
          </a>
        </div>
      </div>

      {/* Menú móvil - visible por debajo de 1100px */}
      <div className="max-[1100px]:flex hidden fixed top-0 left-0 w-full justify-between items-center h-[10vh] px-4 border-b-4 border-[#49A646] bg-white z-50">
        <div className='w-16 h-16'>
          <Link to='/' onClick={closeMenu}>
            <img src={Logo_NeuDeDis_Semi} alt="Logo NeuDeDis" className='w-full h-full animacion-escala-logo'/>
          </Link>
        </div>
        
        <button 
          onClick={() => setMostrar(!mostrar)} 
          className="flex items-center justify-center p-3 text-gray-700 hover:text-[#49A646] transition-colors"
          aria-label={mostrar ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mostrar ? (
            <HiOutlineX size={28} />
          ) : (
            <>
              <span className="mr-2 font-bold">MENÚ</span>
              <TiThMenu size={24} />
            </>
          )}
        </button>
      </div>

      {/* Menú desplegable */}
      {mostrar && (
        <div className="max-[1100px]:block hidden fixed top-[10vh] left-0 w-full bg-white shadow-lg z-40 dropdownmenuanimacion overflow-y-auto max-h-[90vh] border-b-4 border-[#49A646]">
          <nav className="flex flex-col text-center">
            {[
              { path: '/', name: 'INICIO' },
              { path: '/noticias', name: 'NOTICIAS' },
              { path: '/actividades', name: 'ACTIVIDADES' },
              { path: '/sobreNosotros', name: 'SOBRE NOSOTROS' },
              { path: '/donar', name: 'DONAR' }
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="py-4 px-6 text-lg font-bold text-gray-700 hover:bg-[#49A646] hover:text-white transition-colors duration-300 border-b-2 border-[#49A646]"
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
            
            <div className='flex justify-center items-center py-4 space-x-6 bg-gray-50'>
              <a href='https://www.facebook.com/Neu.De.Dis/' target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[#1877F2] transition-colors">
                <FaFacebook size={28} className='animacion-escala'/>
              </a>
              <a href='https://www.instagram.com/neudedisnqn' target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[#E1306C] transition-colors">
                <GrInstagram size={28} className='animacion-escala'/>
              </a>
              <a href='' className="text-gray-700 hover:text-[#49A646] transition-colors ">
                <FaPhone size={28} className='animacion-escala'/>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;