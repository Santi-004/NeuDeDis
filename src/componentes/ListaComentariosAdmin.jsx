// src/componentes/ListaComentariosAdmin.jsx
import { useState, useEffect } from 'react';
import { FaTrash, FaCheck, FaSearch, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';

const ListaComentariosAdmin = () => {
  const [comentarios, setComentarios] = useState([]); // Estado para los comentarios
  const [cargando, setCargando] = useState(true); // Estado para el cargando
  const [error, setError] = useState(null); // Estado para el error
  const [busqueda, setBusqueda] = useState(''); // Estado para la busqueda
  const [ordenamiento, setOrdenamiento] = useState({ campo: 'fecha', direccion: 'desc' }); // Estado para el ordenamiento

  // Cargar comentarios
  const cargarComentarios = async () => {
    try {
      setCargando(true);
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

  useEffect(() => {
    cargarComentarios();
  }, []);

  // Formatear fecha
  const formatearFecha = (fechaString) => {
    if (!fechaString) return 'Sin fecha';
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

  // Manejar eliminación de comentario
  const handleEliminarComentario = async (id) => { 
    if (!window.confirm('¿Estás seguro de que deseas eliminar este comentario?')) {
      return;
    }

    try {
      const respuesta = await fetch(`http://localhost:3001/api/comentarios/${id}`, {
        method: 'DELETE',
      });

      if (!respuesta.ok) {
        throw new Error('Error al eliminar el comentario');
      }

      setComentarios(comentarios.filter(comentario => comentario.ID_Comentario !== id));
    } catch (error) {
      console.error('Error al eliminar el comentario:', error);
      alert('No se pudo eliminar el comentario');
    }
  };

  // Filtrar y ordenar comentarios
  const comentariosFiltradosYOrdenados = comentarios
    .filter(comentario => {
      const coincideBusqueda = 
        (comentario.Nombre?.toLowerCase() || '').includes(busqueda.toLowerCase()) || // Buscar por nombre
        (comentario.Correo?.toLowerCase() || '').includes(busqueda.toLowerCase()) || // Buscar por correo
        (comentario.Contenido?.toLowerCase() || '').includes(busqueda.toLowerCase()); // Buscar por contenido

      return coincideBusqueda;
    })
    .sort((a, b) => {
      let valorA, valorB; // Variables para almacenar los valores de comparación
      
      if (ordenamiento.campo === 'fecha') { // Si el campo es 'fecha', ordenar por fecha
        valorA = new Date(a.Fecha);
        valorB = new Date(b.Fecha);
      } else { // Si el campo es diferente, ordenar por el campo correspondiente
        valorA = a[ordenamiento.campo]?.toString().toLowerCase() || '';
        valorB = b[ordenamiento.campo]?.toString().toLowerCase() || '';
      }

      if (valorA < valorB) { // Si el valor de A es menor que el de B
        return ordenamiento.direccion === 'asc' ? -1 : 1; // Ordenar ascendente o descendente
      }
      if (valorA > valorB) { // Si el valor de A es mayor que el de B
        return ordenamiento.direccion === 'asc' ? 1 : -1; // Ordenar ascendente o descendente
      }
      return 0;
    });

  // Cambiar ordenamiento
  const cambiarOrden = (campo) => { // Cambiar el ordenamiento
    setOrdenamiento(prev => ({ // Cambiar el ordenamiento
      campo, // Cambiar el campo
      direccion: prev.campo === campo && prev.direccion === 'asc' ? 'desc' : 'asc' // Cambiar la dirección
    }));
  };

  // Renderizar ícono de ordenamiento
  const renderIconoOrden = (campo) => {
    if (ordenamiento.campo !== campo) return <FaSort className="ml-1" />; // Si el campo es diferente, ordenar por ascendente
    return ordenamiento.direccion === 'asc' // Si la dirección es ascendente
      ? <FaSortUp className="ml-1" /> // Mostrar icono de ordenamiento ascendente
      : <FaSortDown className="ml-1" />; // Mostrar icono de ordenamiento descendente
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
    <div className="max-h-[75vh] overflow-y-auto relative p-4">
      {/* Barra de búsqueda y filtros */}
      <div className="mb-4 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar por nombre, correo o contenido..."
            className="pl-10 pr-4 py-2 w-full border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      {comentariosFiltradosYOrdenados.length === 0 ? (
        <div className="text-gray-500 text-center p-4">
          No se encontraron comentarios que coincidan con los filtros.
        </div>
      ) : (
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-[#9BDAF2]">
              <th 
                className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider cursor-pointer"
                onClick={() => cambiarOrden('Nombre')}
              >
                <div className="flex items-center justify-center">
                  Nombre
                  {renderIconoOrden('Nombre')}
                </div>
              </th>
              <th 
                className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider cursor-pointer"
                onClick={() => cambiarOrden('Correo')}
              >
                <div className="flex items-center justify-center">
                  Correo
                  {renderIconoOrden('Correo')}
                </div>
              </th>
              <th 
                className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider cursor-pointer"
                onClick={() => cambiarOrden('fecha')}
              >
                <div className="flex items-center justify-center">
                  Fecha
                  {renderIconoOrden('fecha')}
                </div>
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">
                Comentario
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {comentariosFiltradosYOrdenados.map((comentario) => (
              <tr key={comentario.ID_Comentario} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900 text-center">
                    {comentario.Nombre} {comentario.Apellido}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <a 
                    href={`mailto:${comentario.Correo}`}
                    className="text-[#e25321] hover:text-blue-800 text-sm text-center block"
                  >
                    {comentario.Correo}
                  </a>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                  {formatearFecha(comentario.Fecha)}
                </td>
                  <td className="px-6 py-4 text-sm max-w-xs break-words">
                  {comentario.Contenido}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-center">
                  <div className="flex justify-center space-x-2">
                    <button
                      onClick={() => handleEliminarComentario(comentario.ID_Comentario)}
                      className="text-sm font-bold p-1
                      bg-[#e25321] w-auto text-center cursor-pointer 
                      hover:bg-white
                      hover:border-4 
                      hover:border-red-600
                      border-[#e25321]
                      border-4
                      transition-colors duration-300 rounded-full hover:scale-105"
                      title="Eliminar comentario"
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ListaComentariosAdmin;