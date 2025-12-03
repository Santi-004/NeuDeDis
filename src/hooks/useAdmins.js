import { useEffect, useState } from 'react';

export function useAdmins() {
  const [admins, setAdmins] = useState([]); // Array de admins
  const [loading, setLoading] = useState(true); // Estado de carga

  // Función para cargar admins
  const cargarAdmins = async () => { 
    try {
      setLoading(true); // Carga de admins
      const res = await fetch('http://localhost:3001/api/admins'); // Consulta a la base de datos
      if (!res.ok) { // Si hay error
        throw new Error('Error al obtener admins'); // Error al obtener admins
      }
      const data = await res.json();
      setAdmins(data); 
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false); // Carga de admins
    }
  };

  // Función para agregar admin
  const agregarAdmin = async (admin) => { 
    try {
      const res = await fetch('http://localhost:3001/api/admins', { // Consulta a la base de datos
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(admin),
      });
      if (!res.ok) { 
        throw new Error('Error al crear admin'); // Error al crear admin
      }
      await cargarAdmins();
    } catch (error) {
      console.error(error);
    }
  };

  // Función para editar admin
  const editarAdmin = async (id, admin) => {
    try {
      const res = await fetch(`http://localhost:3001/api/admins/${id}`, { // Consulta a la base de datos
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(admin),
      });
      if (!res.ok) {
        throw new Error('Error al editar admin'); // Error al editar admin
      }
      await cargarAdmins();
    } catch (error) {
      console.error(error);
    }
  };

  // Función para eliminar admin
  const eliminarAdmin = async (id) => {
    try {
      const res = await fetch(`http://localhost:3001/api/admins/${id}`, { // Consulta a la base de datos
        method: 'DELETE',
      });
      if (!res.ok) {
        throw new Error('Error al eliminar admin'); // Error al eliminar admin
      }
      await cargarAdmins();
    } catch (error) {
      console.error(error);
    }
  };

  // useEffect para cargar admins
  useEffect(() => {
    cargarAdmins();
  }, []);

  return { admins, loading, agregarAdmin, editarAdmin, eliminarAdmin };
}
