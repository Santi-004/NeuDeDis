import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook  } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { FaPhone } from "react-icons/fa";

function Footer() {
  return (
    <footer className='border-t-4 border-[#49A646] bg-white'>
      {/* Footer para pantallas grandes */}
      <div className='hidden md:block'>
        <div className='flex items-center justify-between h-[50px]'>
          {/* Copyright - Left */}
          <div className='flex-1 text-center'>
            <p className='text-md font-bold'>© Neu.De.Dis</p>
          </div>
          
          {/* Logo - Center */}
          <div className='flex-1 text-center'>
            <Link to="/">
              <p className='font-bold text-xl'>NEU.DE.DIS</p>
            </Link>
          </div>
          
          {/* Social Icons - Right */}
          <div className='flex-1 flex justify-center space-x-4'>
            <Link to='https://www.facebook.com/Neu.De.Dis/' className='hover:text-[#1877F2] animacion-escala'>
              <FaFacebook size={24} />
            </Link>
            <Link to='https://www.instagram.com/neudedisnqn?igsh=MTk4Zm5peHhwYmRxMg==' className='hover:text-[#E1306C] animacion-escala'>
              <GrInstagram size={24} />
            </Link>
            <Link to='' className='hover:text-[#49A646] animacion-escala'>
              <FaPhone size={24} />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer para dispositivos pequeños */}
      <div className='md:hidden'>
        <div className='flex flex-col items-center text-center py-4'>
          {/* Logo */}
          <div className='pb-4 w-full'>
            <Link to="/">
              <p className='font-bold text-xl'>NEU.DE.DIS</p>
            </Link>
          </div>
          
          {/* Iconos de Redes Sociales */}
          <div className='flex py-4 w-full justify-center space-x-6 border-t-2 border-[#49A646]'>
            <Link to='https://www.facebook.com/Neu.De.Dis/' className='hover:text-[#1877F2] animacion-escala'>
              <FaFacebook size={24} />
            </Link>
            <Link to='https://www.instagram.com/neudedisnqn?igsh=MTk4Zm5peHhwYmRxMg==' className='hover:text-[#E1306C] animacion-escala'>
              <GrInstagram size={24} />
            </Link>
            <Link to='' className='hover:text-[#49A646] animacion-escala'>
              <FaPhone size={24} className='animacion-escala'/>
            </Link>
          </div>
          
          {/* Copyright */}
          <div className='pt-4 w-full border-t-2 border-[#49A646]'>
            <p className='text-sm font-bold'>© Neu.De.Dis</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;