import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook  } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { FaPhone } from "react-icons/fa6";

function Footer () {
  return (
    <footer className='border-t-4 border-[#49A646] h-[50px] bg-white'>

      <div className='flex items-center justify-between'>

      <div className='w-[600px] text-center ml-4 text-md font-bold'>
        <p>Derechos Reservados para pipipipipipi</p>
      </div>

      
      <div className='w-full'><Link to="/"><p className='font-bold text-xl text-center'>NEU.DE.DIS</p></Link></div>

      <div className='w-[600px] flex items-center justify-end mr-4'>
        <div className='m-2'><FaFacebook size={30} className='hover:text-[#1877F2] animacion-escala cursor-pointer'/></div>
        <div className='m-2'><GrInstagram size={30} className='hover:text-[#E1306C] animacion-escala cursor-pointer'/></div>
        <div className='m-2'><FaPhone size={30} className='hover:text-[#49A646] animacion-escala cursor-pointer'/></div>
      </div>

      </div>

      

    </footer>
  );
}

export default Footer;