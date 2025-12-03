import { useEffect, useState } from 'react';

export function usePublicaciones() {
  const [publicaciones, setPublicaciones] = useState([]); 
  const [loading, setLoading] = useState(true);

  // Funcion para cargar publicaciones
  const cargarPublicaciones = async () => { 
    try {
      setLoading(true);
      const res = await fetch('http://localhost:3001/api/publicaciones'); // Consulta a la base de datos
      if (!res.ok) {
        throw new Error('Error al obtener publicaciones');
      }
      const data = await res.json(); // Obtiene los datos de la base de datos
      setPublicaciones(data); // Guarda los datos en el estado
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Funcion para agregar publicacion
  const agregarPublicacion = async (pub) => {
    try {
      let adminId = null; // Inicializa adminId
      try {
        const adminStr = localStorage.getItem('admin'); // Obtiene el admin de localStorage
        if (adminStr) {
          const admin = JSON.parse(adminStr); // Parsea el admin
          adminId = admin.ID_Admin || admin.id || null;
        }
      } catch (e) {
        console.error('Error leyendo admin de localStorage', e); // Error leyendo admin de localStorage
      }

      const res = await fetch('http://localhost:3001/api/publicaciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }, // Headers
        body: JSON.stringify({ ...pub, adminId }), // Body
      });
      if (!res.ok) {
        throw new Error('Error al crear publicación');
      }
      await cargarPublicaciones();
    } catch (error) {
      console.error(error);
    }
  };

  // Funcion para eliminar publicacion
  const eliminarPublicacion = async (id) => {
    try {
      const res = await fetch(`http://localhost:3001/api/publicaciones/${id}`, { // Consulta a la base de datos
        method: 'DELETE',
      });
      if (!res.ok) {
        throw new Error('Error al eliminar publicación');
      }
      await cargarPublicaciones(); // Carga las publicaciones
    } catch (error) {
      console.error(error);
    }
  };

  // useEffect para cargar publicaciones
  useEffect(() => {
    cargarPublicaciones(); // Carga las publicaciones
  }, []);

  return { publicaciones, loading, agregarPublicacion, eliminarPublicacion };
}