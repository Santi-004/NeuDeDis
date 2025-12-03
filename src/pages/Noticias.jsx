import React, { useState, useEffect, useMemo } from 'react';
import Header from '../componentes/Header';
import Footer from '../componentes/Footer';
import { Link, useNavigate } from 'react-router-dom';
import Logo_NeuDeDis from '../assets/Imagenes/Logo_NeuDeDis.svg';
import { FaSearch } from 'react-icons/fa';
import { FiFilter, FiChevronDown, FiX } from 'react-icons/fi';

function Noticias() {
  const [noticias, setNoticias] = useState([]);
  const [noticiasOriginales, setNoticiasOriginales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [filtroActivo, setFiltroActivo] = useState('masRecientes');
  const [mostrarFiltros, setMostrarFiltros] = useState(false);

  const noticiasFiltradas = useMemo(() => {
    if (!noticiasOriginales.length) return [];
    
    let resultado = [...noticiasOriginales];

    // Filtrar por búsqueda
    if (busqueda) {
      const busquedaMinuscula = busqueda.toLowerCase();
      resultado = resultado.filter(noticia => 
        noticia.titulo.toLowerCase().includes(busquedaMinuscula) || 
        (noticia.introduccion && noticia.introduccion.toLowerCase().includes(busquedaMinuscula))
      );
    }

    // Ordenar
    return [...resultado].sort((a, b) => {
      switch (filtroActivo) {
        case 'masRecientes':
          return new Date(b.fecha) - new Date(a.fecha);
        case 'masAntiguos':
          return new Date(a.fecha) - new Date(b.fecha);
        case 'tituloAZ':
          return a.titulo.localeCompare(b.titulo);
        case 'tituloZA':
          return b.titulo.localeCompare(a.titulo);
        default:
          return 0;
      }
    });
  }, [noticiasOriginales, busqueda, filtroActivo]);

  useEffect(() => {
    const cargarNoticias = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/publicaciones');
        const data = await response.json();
        // Filtrar solo las noticias
        const noticiasFiltradas = data.filter(item => item.tipo === 'noticia');
        setNoticias(noticiasFiltradas);
        setNoticiasOriginales(noticiasFiltradas);
      } catch (error) {
        console.error('Error al cargar las noticias:', error);
      } finally {
        setLoading(false);
      }
    };

    cargarNoticias();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">
      <p className='text-2xl font-bold'>Cargando noticias...</p>
    </div>;
  }

  // Formatear fecha a un formato legible
  const formatearFecha = (fechaString) => {
    if (!fechaString) return 'Sin fecha';
    
    const opciones = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      timeZone: 'America/Argentina/Buenos_Aires'
    };
    
    try {
      const fecha = new Date(fechaString);
      return fecha.toLocaleDateString('es-AR', opciones);
    } catch (error) {
      console.error('Error al formatear la fecha:', error);
      return fechaString;
    }
  };

  return (
    <div className='flex flex-col min-h-screen bg-gradient-to-b from-white to-[#9BDAF2]/20'>
      <Header />
      <div className='flex flex-col items-center'>
        <h1 className='text-4xl font-bold mt-[15vh] mb-4'>NOTICIAS</h1>
        
        {/* Barra de búsqueda y filtros */}
        <div className='flex items-center justify-between w-full max-w-5xl mb-2 mt-8 px-4'>
          <div className='relative w-full max-w-md mr-4'>
            <div className='relative'>
              <input
                type='text'
                placeholder='Buscar noticias...'
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className='w-full pl-10 pr-4 py-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400'
              />
              <FaSearch className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400' />
              {busqueda && (
                <button
                  onClick={() => setBusqueda('')}
                  className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600'
                >
                  <FiX size={18} />
                </button>
              )}
            </div>
          </div>
          
          <div className='relative'>
            <button
              onClick={() => setMostrarFiltros(!mostrarFiltros)}
              className='flex items-center cursor-pointer px-4 py-2 bg-white border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400'
            >
              <FiFilter className='mr-2' />
              <span>Ordenar</span>
              <FiChevronDown className={`ml-2 transition-transform ${mostrarFiltros ? 'transform rotate-180' : ''}`} />
            </button>
            
            {mostrarFiltros && (
              <div className='absolute right-0 mt-2 w-56 bg-white border-2 border-[#9BDAF2] rounded-lg shadow-lg z-10 p-4'>
                <div className='mb-2'>
                  <label className='block text-sm font-medium text-gray-700 mb-1'>Ordenar por:</label>
                  <select
                    value={filtroActivo}
                    onChange={(e) => setFiltroActivo(e.target.value)}
                    className='w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400'
                  >
                    <option value='masRecientes'>Más recientes primero</option>
                    <option value='masAntiguos'>Más antiguos primero</option>
                    <option value='tituloAZ'>Título (A-Z)</option>
                    <option value='tituloZA'>Título (Z-A)</option>
                  </select>
                </div>
                
                {(filtroActivo !== 'masRecientes' || busqueda) && (
                  <button
                    onClick={() => {
                      setFiltroActivo('masRecientes');
                      setBusqueda('');
                    }}
                    className='bg-[#49A646] p-1 pl-4 pr-4 mt-2 w-full text-center text-l font-bold cursor-pointer 
                    hover:bg-white 
                    hover:border-4 
                    hover:border-[#49A646]
                    border-[#49A646]
                    border-4 
                    transition-colors duration-300 rounded-full hover:scale-105'
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className='flex-1 flex flex-wrap p-2 justify-center m-12 sm:m-14'>
        {noticiasFiltradas.length > 0 ? (
          noticiasFiltradas.map((noticia) => (
            <Link 
                key={noticia.id}
                to={`/noticia/${noticia.id}`} 
                className="max-w-[350px] m-2 aparecer w-full flex flex-col border-3 border-[#9BDAF2] rounded-lg 
                overflow-hidden hover:shadow-lg transition-shadow duration-300
                hover:scale-105 transition-transform duration-300 ease-in-out
                "
              >
                <div className="h-[200px]">
                  {/* Imagen */}
                  <img 
                    src={noticia.portada || Logo_NeuDeDis} 
                    alt={noticia.descripcionPortada || noticia.titulo}
                    title={noticia.descripcionPortada || ''}
                    className="w-full h-full "
                  />
                </div>
                {/* Contenido */}
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-gray-600 text-sm mb-2">
                    {formatearFecha(noticia.fecha)}
                  </p>
                  <h3 className="text-xl font-bold mb-2 break-words line-clamp-2 text-[#49A646]">
                    {noticia.titulo}
                  </h3>
                  
                  <p className=" line-clamp-3 flex-1 break-words">
                    {noticia.introduccion}
                  </p>
                  <span className="text-[#e25321] font-medium mt-2 inline-block">
                    Leer más →
                  </span>
                </div>
              </Link>
          ))
        ) : (
          <div className="text-center w-full py-8">
            <p className="text-gray-500">
              {busqueda 
                ? 'No se encontraron noticias que coincidan con tu búsqueda.'
                : 'No hay noticias disponibles.'}
            </p>
            {busqueda && (
              <button
                onClick={() => {
                  setBusqueda('');
                  setFiltroActivo('masRecientes');
                }}
                className="mt-2 text-blue-600 hover:underline focus:outline-none"
              >
                Limpiar búsqueda
              </button>
            )}
          </div>
        )}
      </div>
      <Footer></Footer>
    </div>
  );
}

export default Noticias;