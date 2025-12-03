import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../componentes/Header';
import Footer from '../componentes/Footer';
import AltaAdmin from '../componentes/AltaAdmin';
import ListaAdmins from '../componentes/ListaAdmins';
import AltaPublicacion from '../componentes/AltaPublicacion';
import ListaPublicaciones from '../componentes/ListaPublicaciones';
import { usePublicaciones } from '../hooks/usePublicaciones';
import ListaComentariosAdmin from '../componentes/ListaComentariosAdmin';

const ABM = () => {
  const [seccion, setSeccion] = useState('admins'); // 'admins' | 'actividades' | 'noticias'
  const navigate = useNavigate();
  const { publicaciones, agregarPublicacion, eliminarPublicacion } = usePublicaciones();

  const handleLogout = () => {
    localStorage.removeItem('isAuth');
    navigate('/');
  };

  return (
    <div className="bg-AzulClaro">
      <Header />

      <div className="flex">
        <div className="flex w-full min-h-[100vh]">
          
          {/* Menú lateral */}
          <div className="w-[400px] h-auto p-4 bg-Azul flex flex-col items-center justify-center bg-[#9BDAF2]">
            <div className="w-full p-2 flex flex-col gap-4 items-center">
              {/* Botón Admins */}
              <button
                onClick={() => setSeccion('admins')}
                className="bg-white p-2 pl-4 pr-4 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-[#9BDAF2] 
                  hover:border-4 
                  hover:border-white
                  border-white
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-white max-w-[400px] font-bold py-2 px-4 rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
              >
                Admins
              </button>

              {/* Botón Actividades */}
              <button
                onClick={() => setSeccion('actividades')}
                className="bg-white p-2 pl-4 pr-4 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-[#9BDAF2] 
                  hover:border-4 
                  hover:border-white
                  border-white
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-white max-w-[400px] font-bold py-2 px-4 rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
              >
                Actividades
              </button>

              {/* Botón Noticias */}
              <button
                onClick={() => setSeccion('noticias')}
                className="bg-white p-2 pl-4 pr-4 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-[#9BDAF2] 
                  hover:border-4 
                  hover:border-white
                  border-white
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-white max-w-[400px] font-bold py-2 px-4 rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
              >
                Noticias
              </button>

              {/* Botón Comentarios */}
              <button
                onClick={() => setSeccion('comentarios')}
                className="bg-white p-2 pl-4 pr-4 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-[#9BDAF2] 
                  hover:border-4 
                  hover:border-white
                  border-white
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-white max-w-[400px] font-bold py-2 px-4 rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
              >
                Comentarios
              </button>

              {/* Botón Cerrar Sesión */}
              <button
                onClick={handleLogout}
                className="bg-[#F2622E] p-2 pl-4 pr-4 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-[#9BDAF2]
                  border-[#F2622E]
                  border-4 
                  transition-colors duration-300 rounded-3xl max-w-[400px] font-bold py-2 px-4 rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
              >
                Cerrar sesión
              </button>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="flex flex-col items-center mx-auto w-auto m-10 mb-0">
            {seccion === 'admins' && (
              <div>
                <div className="flex justify-center mt-[10vh]">
                  <AltaAdmin />

                </div>
                <div>
                  <ListaAdmins />
                </div>
              </div>
            )}
            {seccion === 'actividades' && (
              <div className="w-full">
                <div className="flex justify-center mt-[10vh]">
                  <AltaPublicacion onGuardar={agregarPublicacion} tipoFijo="actividad" />
                </div>
                <ListaPublicaciones
                  publicaciones={publicaciones.filter((p) => p.tipo === 'actividad')}
                  onEliminar={eliminarPublicacion}
                  titulo="Lista Actividades"
                  mensajeVacio="No hay actividades"
                />
              </div>
            )}
            {seccion === 'noticias' && (
              <div className="w-full">
                <div className="flex justify-center mt-[10vh]">
                  <AltaPublicacion onGuardar={agregarPublicacion} tipoFijo="noticia" />
                </div>
                <ListaPublicaciones
                  publicaciones={publicaciones.filter((p) => p.tipo === 'noticia')}
                  onEliminar={eliminarPublicacion}
                  titulo="Lista Noticias"
                  mensajeVacio="No hay noticias"
                />
              </div>
            )}
            {seccion === 'comentarios' && (
              <div className="w-full">
                <h2 className="text-2xl font-bold mt-[10vh] mb-4 ml-4">Lista de Comentarios</h2>
                <div className="bg-white rounded-lg shadow-md">
                  <ListaComentariosAdmin />
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ABM;