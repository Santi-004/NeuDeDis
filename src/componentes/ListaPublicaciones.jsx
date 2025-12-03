import React, { useState, useEffect, useMemo } from 'react';
import Logo_NeuDeDis from '../assets/Imagenes/Logo_NeuDeDis.svg';
import EditarPublicacion from './EditarPublicacion';
import { FaSearch } from 'react-icons/fa';
import { FiFilter, FiChevronDown, FiX } from 'react-icons/fi';


function ListaPublicaciones({ publicaciones: publicacionesIniciales, onEliminar, titulo = 'Publicaciones cargadas', mensajeVacio = 'No hay publicaciones cargadas todavía.' }) {
  const [publicaciones, setPublicaciones] = useState(publicacionesIniciales); // Estado para las publicaciones
  const [publicacionEditando, setPublicacionEditando] = useState(null); // Estado para la publicación editando
  const [busqueda, setBusqueda] = useState(''); // Estado para la busqueda
  const [filtroActivo, setFiltroActivo] = useState('masRecientes'); // Estado para el filtro activo
  const [filtroCreador, setFiltroCreador] = useState('todos'); // Estado para el filtro de creador
  const [mostrarFiltros, setMostrarFiltros] = useState(false); // Estado para mostrar filtros

  // Sincronizar el estado cuando cambia el prop
  useEffect(() => {
    setPublicaciones(publicacionesIniciales);
  }, [publicacionesIniciales]);

  // Obtener lista única de creadores
  const creadores = useMemo(() => {
    const creadoresUnicos = new Set(); // Set para almacenar los creadores únicos
    publicacionesIniciales.forEach(pub => {
      if (pub.adminNombreCompleto) {
        creadoresUnicos.add(pub.adminNombreCompleto);
      }
    });
    return Array.from(creadoresUnicos).sort(); // Devuelve un array con los creadores únicos ordenados
  }, [publicacionesIniciales]);

  // Verificar si hay actividades en las publicaciones
  const tieneActividades = useMemo(() => {  
    return publicacionesIniciales.some(pub => pub.tipo === 'actividad');
  }, [publicacionesIniciales]);

  // Filtrar y ordenar publicaciones
  const publicacionesFiltradas = useMemo(() => {
    let resultado = [...publicacionesIniciales];

    // Filtrar por búsqueda
    if (busqueda) {
      const busquedaMinuscula = busqueda.toLowerCase();
      resultado = resultado.filter(pub => // Filtra por búsqueda
        pub.titulo.toLowerCase().includes(busquedaMinuscula) ||   // Filtra por título
        (pub.introduccion && pub.introduccion.toLowerCase().includes(busquedaMinuscula)) // Filtra por introducción
      );
    }

    // Filtrar por creador
    if (filtroCreador !== 'todos') { 
      resultado = resultado.filter(pub => pub.adminNombreCompleto === filtroCreador);
    }

    // Ordenar
    resultado.sort((a, b) => {
      // Si es una actividad, solo ordenar por título
      if (a.tipo === 'actividad' || b.tipo === 'actividad') { 
        if (filtroActivo === 'tituloZA') {
          return b.titulo.localeCompare(a.titulo);
        }
        return a.titulo.localeCompare(b.titulo);
      }
      
      // Para publicaciones que no son actividades
      switch (filtroActivo) {
        case 'masRecientes':
          return new Date(b.fecha) - new Date(a.fecha); // Ordena por fecha más reciente
        case 'masAntiguos':
          return new Date(a.fecha) - new Date(b.fecha); // Ordena por fecha más antigua
        case 'tituloAZ':
          return a.titulo.localeCompare(b.titulo); // Ordena por título A-Z
        case 'tituloZA':
          return b.titulo.localeCompare(a.titulo); // Ordena por título Z-A
        default:
          return 0;
      }
    });

    return resultado;
  }, [publicacionesIniciales, busqueda, filtroActivo, filtroCreador]);

  // Función para formatear la fecha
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

  const handleEditarClick = (publicacion) => {
    console.log('Editando publicación:', publicacion);
    // Asegurarse de que usamos el ID correcto (id o _id)
    const publicacionConId = {
      ...publicacion,
      _id: publicacion._id || publicacion.id // Usa _id si existe, si no usa id
    };
    setPublicacionEditando(publicacionConId);
  };

  const handleGuardarEdicion = async (id, datosActualizados) => {
    try {
      const idToUse = id || publicacion?.id; // Usa el ID que venga del formulario o el de la publicación
      console.log('Guardando cambios para ID:', idToUse);
      
      const response = await fetch(`http://localhost:3001/api/publicaciones/${idToUse}`, { 
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datosActualizados),
      });

      if (!response.ok) {
        throw new Error('Error al actualizar la publicación');
      }

      const publicacionActualizada = await response.json();
      console.log('Publicación actualizada:', publicacionActualizada);
    } catch (error) {
      console.error('Error al guardar los cambios:', error);
    }
  };

  const mostrarMensajeVacio = !publicacionesFiltradas || publicacionesFiltradas.length === 0; // Muestra el mensaje si no hay publicaciones
  const mostrarMensajeBusquedaVacia = mostrarMensajeVacio && (busqueda || filtroCreador !== 'todos'); // Muestra el mensaje si no hay publicaciones y hay una búsqueda o filtro

  if (!publicacionesIniciales || publicacionesIniciales.length === 0) {
    return <p className="mt-4 text-center">{mensajeVacio}</p>;
  }

  return (
    <div className="mt-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{titulo}</h2>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar publicaciones..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              {busqueda && (
                <button
                  onClick={() => setBusqueda('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <FiX size={18} />
                </button>
              )}
            </div>
          </div>
          
          <div className="relative">
            <button
              onClick={() => setMostrarFiltros(!mostrarFiltros)}
              className="flex items-center cursor-pointer px-4 py-2 bg-white border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              <FiFilter className="mr-2" />
              <span>Filtros</span>
              <FiChevronDown className={`ml-2 transition-transform ${mostrarFiltros ? 'transform rotate-180' : ''}`} />
            </button>
            
            {mostrarFiltros && (
              <div className="absolute right-0 mt-2 w-64 bg-white border-2 border-[#9BDAF2] rounded-lg shadow-lg z-10 p-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ordenar por:</label>
                  <select
                    value={filtroActivo}
                    onChange={(e) => setFiltroActivo(e.target.value)}
                    className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                  >
                    {!tieneActividades && (
                      <>
                        <option value="masRecientes">Más recientes primero</option>
                        <option value="masAntiguos">Más antiguos primero</option>
                      </>
                    )}
                    <option value="tituloAZ">Título (A-Z)</option>
                    <option value="tituloZA">Título (Z-A)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Filtrar por creador:</label>
                  <select
                    value={filtroCreador}
                    onChange={(e) => setFiltroCreador(e.target.value)}
                    className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
                  >
                    <option value="todos">Todos los creadores</option>
                    {creadores.map((creador, index) => (
                      <option key={index} value={creador}>
                        {creador}
                      </option>
                    ))}
                  </select>
                </div>
                
                {(filtroActivo !== (tieneActividades ? 'tituloAZ' : 'masRecientes') || filtroCreador !== 'todos') && (
                  <button
                    onClick={() => {
                      setFiltroActivo(tieneActividades ? 'tituloAZ' : 'masRecientes');
                      setFiltroCreador('todos');
                      setBusqueda('');
                    }}
                    className="bg-[#49A646] p-1 pl-4 pr-4 mt-2 w-[250px] text-center text-l font-bold cursor-pointer 
                    hover:bg-white 
                    hover:border-4 
                    hover:border-[#49A646]
                    border-[#49A646]
                    border-4 
                    transition-colors duration-300 rounded-3xl font-bold rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      {mostrarMensajeBusquedaVacia ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No se encontraron publicaciones que coincidan con tu búsqueda.</p>
          <button
            onClick={() => {
              setBusqueda('');
              setFiltroCreador('todos');
              setFiltroActivo('masRecientes');
            }}
            className="mt-2 text-blue-600 hover:underline focus:outline-none"
          >
            Limpiar filtros
          </button>
        </div>
      ) : (
        <ul className="space-y-3 max-h-[65vh] overflow-y-auto relative">
          {publicacionesFiltradas.map((pub, index) => (
            <li key={`publicacion-${pub._id || index}`} className="border-4 border-[#9BDAF2] p-3 bg-white items-start rounded-lg shadow-md">
              <div className="flex justify-between">
                <div className='flex'>
                  <h3 className="font-bold mr-10 w-full max-w-[600px] line-clamp-2 break-normal">{pub.titulo}</h3>
                </div>
                <div className='flex items-start'>
                  <button
                    type="button"
                    onClick={() => handleEditarClick(pub)}
                    className="text-sm font-bold p-1 mr-2
                    bg-yellow-400 w-auto text-center cursor-pointer 
                    hover:bg-white
                    hover:border-4 
                    hover:border-yellow-400
                    border-yellow-400
                    border-4
                    transition-colors duration-300 rounded-full hover:scale-105"
                  >
                    Modificar
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm(`¿Estás seguro de que deseas eliminar la publicación "${pub.titulo}"?`)) {
                        onEliminar(pub._id || pub.id);
                      }
                    }}
                    className="text-sm font-bold p-1
                    bg-[#e25321] w-auto text-center cursor-pointer 
                    hover:bg-white
                    hover:border-4 
                    hover:border-red-600
                    border-[#e25321]
                    border-4
                    transition-colors duration-300 rounded-full hover:scale-105"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
              <div className='flex'>
                {pub.portada && (
                  <div className="mt-2 mr-2">
                    <img
                      src={pub.portada || Logo_NeuDeDis}
                      alt="Portada"
                      className="min-w-[250px] max-w-[250px] h-[150px] object-cover rounded-lg"
                    />
                  </div>
                )}
                <div className='mt-2'>
                  {pub.tipo !== 'actividad' && pub.fecha && (
                    <p className="text-sm text-gray-600">{formatearFecha(pub.fecha)}</p>
                  )}
                  <p className="mt-1 text-md break-all line-clamp-5">{pub.introduccion}</p>
                  <div className="mt-1 text-xs text-gray-500">
                    {pub.adminNombreCompleto && (
                      <div className="text-md font-bold mt-0.5 flex">
                        Creado por: <span className="ml-1 font-semibold">{pub.adminNombreCompleto}</span>
                      </div>
                    )}
                    Imágenes: {pub.imagenes?.length || 0} | Subtítulos: {pub.subtitulos?.length || 0}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {publicacionEditando && (
        <EditarPublicacion
          publicacion={publicacionEditando}
          onClose={() => setPublicacionEditando(null)}
          onGuardar={handleGuardarEdicion}
        />
      )}
    </div>
  );
}

export default ListaPublicaciones;