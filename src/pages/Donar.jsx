import React from 'react';
import Header from '../componentes/header';
import Logo_NeuDeDis from '../assets/Imagenes/Logo_NeuDeDis.svg';

function Noticias() {
  return (
    <div className='bg-[#9BDAF2]'>
        <Header></Header>
        <div className='flex flex-col items-center justify-content w-full mt-15 p-10 pb-[5vh] pt-[5vh]'>
          <div className='w-full min-h-[80.6vh] bg-white rounded-3xl'>
            <div className='flex justify-center'><h1 className='text-4xl font-bold mt-4'>DONAR</h1></div>
            <div className='flex'>
              <div className='bg-[#9BDAF2] w-[50vw] h-[65vh] m-4 rounded-3xl pl-4 pt-4'>
                <div><p>1°</p></div>
                <div><p>2°</p></div>
                <div><p>3°</p></div>
                <div><p>4°</p></div>
              </div>

              <div className='bg-[#9BDAF2] w-[50vw] h-[65vh] m-4 rounded-3xl'>

              </div>
            </div>
          </div>
        </div>
    </div>
  );
}

export default Noticias;