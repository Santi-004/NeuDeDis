import { useState, useEffect, useMemo } from 'react';
import { FaSearch, FaSort, FaSortUp, FaSortDown, FaEnvelope } from 'react-icons/fa';

const ListaComentarios = () => {
  const [comentarios, setComentarios] = useState([]); // Estado para los comentarios
  const [cargando, setCargando] = useState(true); // Estado para el cargando
  const [error, setError] = useState(null); // Estado para el error
  const [busqueda, setBusqueda] = useState(''); // Estado para la busqueda
  const [ordenamiento, setOrdenamiento] = useState({
    campo: 'fecha', // Campo por el que se ordena
    direccion: 'desc' // 'asc' o 'desc'
  });

  useEffect(() => {
    const obtenerComentarios = async () => {
      try {
        const respuesta = await fetch('http://localhost:3001/api/comentarios');
        if (!respuesta.ok) {
          throw new Error('Error al cargar los comentarios');
        }
        const datos = await respuesta.json();
        setComentarios(datos);
      } catch (err) {
        console.error('Error:', err);
        setError('No se pudieron cargar los comentarios');
      } finally {
        setCargando(false);
      }
    };

    obtenerComentarios();
  }, []);

  // Filtrar y ordenar comentarios
  const comentariosFiltradosYOrdenados = useMemo(() => { 
    let resultado = [...comentarios]; // Copia del array de comentarios

    // Aplicar búsqueda
    if (busqueda) {
      const busquedaLower = busqueda.toLowerCase(); // Convertir la búsqueda a minúsculas
      resultado = resultado.filter(comentario => 
        (comentario.Nombre?.toLowerCase() || '').includes(busquedaLower) || // Buscar por nombre
        (comentario.Apellido?.toLowerCase() || '').includes(busquedaLower) || // Buscar por apellido
        (comentario.Correo?.toLowerCase() || '').includes(busquedaLower) || // Buscar por correo
        (comentario.Contenido?.toLowerCase() || '').includes(busquedaLower) // Buscar por contenido
      );
    }

    // Aplicar ordenamiento
    resultado.sort((a, b) => {
      let valorA, valorB;
      
      switch (ordenamiento.campo) {
        case 'nombre': // Ordenar por nombre
          valorA = a.Nombre?.toLowerCase() || ''; 
          valorB = b.Nombre?.toLowerCase() || '';
          break;
        case 'apellido': // Ordenar por apellido
          valorA = a.Apellido?.toLowerCase() || '';
          valorB = b.Apellido?.toLowerCase() || '';
          break;
        case 'email': // Ordenar por correo
          valorA = a.Correo?.toLowerCase() || '';
          valorB = b.Correo?.toLowerCase() || '';
          break;
        case 'fecha': // Ordenar por fecha
        default:
          valorA = new Date(a.Fecha); 
          valorB = new Date(b.Fecha);
          return ordenamiento.direccion === 'asc' 
            ? valorA - valorB 
            : valorB - valorA;
      }

      if (valorA < valorB) {
        return ordenamiento.direccion === 'asc' ? -1 : 1; // Ordenar ascendente o descendente
      }
      if (valorA > valorB) {
        return ordenamiento.direccion === 'asc' ? 1 : -1; // Ordenar ascendente o descendente
      }
      return 0;
    });

    return resultado;
  }, [comentarios, busqueda, ordenamiento]); // Memoizar la función para optimizar el rendimiento

  const cambiarOrden = (campo) => {
    setOrdenamiento(prev => ({
      campo, // Campo por el que se ordena
      direccion: // Dirección del ordenamiento
        prev.campo === campo  // Si el campo es el mismo que el anterior
          ? prev.direccion === 'asc' ? 'desc' : 'asc' // Cambiar la dirección
          : 'asc' // Si el campo es diferente, ordenar por ascendente
    }));
  };

  const renderIconoOrden = (campo) => {
    if (ordenamiento.campo !== campo) return <FaSort className="ml-1" />; // Si el campo es diferente, ordenar por ascendente
    return ordenamiento.direccion === 'asc'  // Si la dirección es ascendente
      ? <FaSortUp className="ml-1" /> // Mostrar icono de ordenamiento ascendente
      : <FaSortDown className="ml-1" />; // Mostrar icono de ordenamiento descendente
  };

  // Formatear fecha
  const formatearFecha = (fechaString) => {
    const opciones = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Argentina/Buenos_Aires'
    };
    return new Date(fechaString).toLocaleDateString('es-AR', opciones);
  };

  if (cargando) {
    return (
      <div className="flex justify-center items-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        <span className="ml-2">Cargando comentarios...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center p-4">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4">
      {/* Barra de búsqueda */}
      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <FaSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2 border-4 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
            placeholder="Buscar por nombre, apellido, email o contenido..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      {/* Controles de ordenamiento */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="text-sm font-medium self-center">Ordenar por:</span>
        <button
          onClick={() => cambiarOrden('nombre')}
          className={`px-3 py-1 rounded-full bg-[#9BDAF2] border-2 border-[#9BDAF2] text-sm flex items-center ${
            ordenamiento.campo === 'nombre'
              ? 'bg-white border-2 border-[#e25321]'
              : 'bg-[#9BDAF2] hover:bg-gray-200'
          }`}
        >
          Nombre {renderIconoOrden('nombre')}
        </button>
        <button
          onClick={() => cambiarOrden('apellido')}
          className={`px-3 py-1 rounded-full text-sm flex items-center ${
            ordenamiento.campo === 'apellido'
              ? 'bg-white border-2 border-[#e25321]'
              : 'bg-[#9BDAF2] hover:bg-gray-200'
          }`}
        >
          Apellido {renderIconoOrden('apellido')}
        </button>
        <button
          onClick={() => cambiarOrden('email')}
          className={`px-3 py-1 rounded-full text-sm flex items-center ${
            ordenamiento.campo === 'email'
              ? 'bg-white border-2 border-[#e25321]'
              : 'bg-[#9BDAF2] hover:bg-gray-200'
          }`}
        >
          Email {renderIconoOrden('email')}
        </button>
        <button
          onClick={() => cambiarOrden('fecha')}
          className={`px-3 py-1 rounded-full text-sm flex items-center ${
            ordenamiento.campo === 'fecha'
              ? 'bg-white border-2 border-[#e25321]'
              : 'bg-[#9BDAF2] hover:bg-gray-200'
          }`}
        >
          Fecha {renderIconoOrden('fecha')}
        </button>
      </div>

      {comentariosFiltradosYOrdenados.length === 0 ? (
        <div className="text-gray-500 text-center p-4">
          {comentarios.length === 0 
            ? 'No hay comentarios aún. ¡Sé el primero en comentar!'
            : 'No se encontraron comentarios que coincidan con la búsqueda.'
          }
        </div>
      ) : (
        comentariosFiltradosYOrdenados.map((comentario) => (
          <div 
            key={comentario.ID_Comentario} 
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border-4 border-[#9BDAF2]"
          >
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
              <div>
                <h3 className="text-lg font-bold text-[#49A646]">
                  {comentario.Nombre} {comentario.Apellido}
                </h3>
                <p className="text-sm text-gray-500">
                  {formatearFecha(comentario.Fecha)}
                </p>
              </div>
              <a 
                href={`mailto:${comentario.Correo}`}
                className="text-[#e25321] hover:text-blue-800 text-sm flex items-center"
                title="Responder por correo"
              >
                <FaEnvelope className="mr-1" /> {comentario.Correo}
              </a>
            </div>
            <p className="mt-3 whitespace-pre-line break-words text-gray-800">
              {comentario.Contenido}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default ListaComentarios;
