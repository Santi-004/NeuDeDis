import React, { useState, useEffect, useMemo } from 'react';
import { FaSearch, FaSort, FaSortUp, FaSortDown, FaEdit, FaTrash } from 'react-icons/fa';
import { HiOutlineX } from "react-icons/hi";

const ListaAdmins = () => {
  const [admins, setAdmins] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [adminEditando, setAdminEditando] = useState(null);
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'Nombre',
    direction: 'asc'
  });

  // Cargar administradores
  const cargarAdmins = async () => {
    try {
      setCargando(true);
      const respuesta = await fetch('http://localhost:3001/api/admins');
      if (!respuesta.ok) {
        throw new Error('Error al cargar los administradores');
      }
      const datos = await respuesta.json();
      setAdmins(datos);
    } catch (err) {
      console.error('Error:', err);
      setError('No se pudieron cargar los administradores');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarAdmins();
  }, []);

  // Manejar ordenamiento
  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  // Aplicar búsqueda, filtros y ordenamiento
  const adminsFiltrados = useMemo(() => {
    let resultado = [...admins];

    // Aplicar búsqueda
    if (busqueda) {
      const busquedaLower = busqueda.toLowerCase();
      resultado = resultado.filter(admin => 
        (admin.Nombre?.toLowerCase() || '').includes(busquedaLower) ||
        (admin.Apellido?.toLowerCase() || '').includes(busquedaLower) ||
        (admin.Correo?.toLowerCase() || '').includes(busquedaLower)
      );
    }

    // Aplicar ordenamiento
    if (sortConfig.key) {
      resultado.sort((a, b) => {
        const aValue = a[sortConfig.key]?.toString().toLowerCase() || '';
        const bValue = b[sortConfig.key]?.toString().toLowerCase() || '';
        
        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return resultado;
  }, [admins, busqueda, sortConfig]);

  // Renderizar ícono de ordenamiento
  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="ml-1" />;
    return sortConfig.direction === 'asc' 
      ? <FaSortUp className="ml-1" /> 
      : <FaSortDown className="ml-1" />;
  };

  // Manejar edición
  const handleEditClick = (admin) => {
    setAdminEditando(admin.ID_Admin);
    setNombre(admin.Nombre);
    setApellido(admin.Apellido);
    setCorreo(admin.Correo);
    setContrasena('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre || !apellido || !correo) {
      alert('Por favor complete todos los campos obligatorios');
      return;
    }

    try {
      const respuesta = await fetch(`http://localhost:3001/api/admins/${adminEditando}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          Nombre: nombre,
          Apellido: apellido,
          Correo: correo,
          contrasena: contrasena || undefined
        })
      });

      if (!respuesta.ok) {
        throw new Error('Error al actualizar el administrador');
      }

      await cargarAdmins();
      setAdminEditando(null);
    } catch (error) {
      console.error('Error al actualizar el administrador:', error);
      alert('No se pudo actualizar el administrador');
    }
  };

  // Manejar eliminación
  const handleEliminarAdmin = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este administrador?')) {
      return;
    }

    try {
      const respuesta = await fetch(`http://localhost:3001/api/admins/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (!respuesta.ok) {
        throw new Error('Error al eliminar el administrador');
      }

      setAdmins(admins.filter(admin => admin.ID_Admin !== id));
    } catch (error) {
      console.error('Error al eliminar el administrador:', error);
      alert('No se pudo eliminar el administrador');
    }
  };

  if (cargando) {
    return <p>Cargando administradores...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  return (
    <div className="w-full h-full p-4">
      <h2 className="text-2xl font-bold mb-4">Lista de Admins</h2>

      {/* Barra de búsqueda */}
      <div className="mb-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <FaSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            placeholder="Buscar por nombre, apellido o correo..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </div>

      {adminsFiltrados.length === 0 ? (
        <p>No se encontraron administradores</p>
      ) : (
        <div className="max-h-[65vh] overflow-y-auto relative bg-white rounded-lg shadow-md">
          <table className="min-w-full bg-white rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-gray-200">
                <th 
                  className="px-6 py-3 text-center text-xs font-medium bg-[#9BDAF2] uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('Nombre')}
                >
                  <div className="flex items-center justify-center">
                    Nombre
                    {renderSortIcon('Nombre')}
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-center text-xs font-medium bg-[#9BDAF2] uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('Apellido')}
                >
                  <div className="flex items-center justify-center">
                    Apellido
                    {renderSortIcon('Apellido')}
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-center text-xs font-medium bg-[#9BDAF2] uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('Correo')}
                >
                  <div className="flex items-center justify-center">
                    Correo
                    {renderSortIcon('Correo')}
                  </div>
                </th>
                <th className="px-6 py-3 text-center text-xs font-medium bg-[#9BDAF2] uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {adminsFiltrados.map((admin) => (
                <tr key={admin.ID_Admin} className='divide-y divide-gray-200 hover:bg-gray-50'>
                  <td className="px-6 py-4 whitespace-nowrap text-center">{admin.Nombre}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">{admin.Apellido}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">{admin.Correo}</td>
                  <td className="px-6 py-4 whitespace-nowrap flex gap-2 justify-center">
                    <button
                      onClick={() => handleEditClick(admin)}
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
                      onClick={() => handleEliminarAdmin(admin.ID_Admin)}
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Popup de edición */}
      {adminEditando && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white p-6 rounded-lg border-4 border-[#9BDAF2] shadow-lg max-w-md w-full relative">
            <h3 className="text-xl font-bold mb-4">Editar Admin</h3>
            <button
              onClick={() => setAdminEditando(null)}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-500 font-bold"
            >
              <HiOutlineX size={30} />
            </button>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="font-medium">Nombre:</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="font-medium">Apellido:</label>
                <input
                  type="text"
                  value={apellido}
                  onChange={(e) => setApellido(e.target.value)}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="font-medium">Correo:</label>
                <input
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="font-medium">Contraseña:</label>
                <input
                  type="password"
                  value={contrasena}
                  onChange={(e) => setContrasena(e.target.value)}
                  placeholder="Dejar en blanco para no cambiar"
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>

              <div className="flex gap-2 justify-end">
                <button
                  type="submit"
                  className="bg-[#49A646] p-2 pl-4 pr-4 w-[250px] text-center text-l font-bold cursor-pointer 
                  hover:bg-white 
                  hover:border-4 
                  hover:border-[#49A646]
                  border-[#49A646]
                  border-4 
                  transition-colors duration-300 rounded-3xl font-bold py-2 px-4 rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out" 
                > 
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListaAdmins;