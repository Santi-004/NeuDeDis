import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../componentes/Header';
import Footer from '../componentes/Footer';

function Actividades() {
  const [actividades, setActividades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarActividades = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/publicaciones');
        const data = await response.json();
        // Filtrar solo las actividades
        const actividadesFiltradas = data.filter(item => item.tipo === 'actividad');
        setActividades(actividadesFiltradas);
      } catch (error) {
        console.error('Error al cargar las actividades:', error);
      } finally {
        setLoading(false);
      }
    };

    cargarActividades();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">
      <p className='text-2xl font-bold'>Cargando actividades...</p>
    </div>;
  }

  return (
    <div className='flex flex-col min-h-screen bg-gradient-to-b from-white to-[#9BDAF2]/20'>
      <Header />
      <div className='flex justify-center'>
        <h1 className='text-4xl font-bold mt-[15vh] mb-4'>ACTIVIDADES</h1>
      </div>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex-1'>
        {actividades.length > 0 ? (
          <div className='grid grid-cols-1 gap-6 max-w-5xl mx-auto'>
            {actividades.map((actividad) => (
              <Link 
                key={actividad.id}
                to={`/actividad/${actividad.id}`} 
                className='block'
              >
                <div className="w-full flex flex-col sm:flex-row bg-white hover:scale-[1.02] transition-transform duration-300 hover:shadow-lg border-3 border-[#9BDAF2] rounded-lg overflow-hidden">
                  {/* Imagen - Full width on mobile, 40% on larger screens */}
                  <div className="w-full sm:w-2/5 h-48 sm:h-auto">
                    <img 
                      src={actividad.portada || 'ruta-a-imagen-por-defecto.jpg'} 
                      alt={actividad.descripcionPortada || actividad.titulo} 
                      title={actividad.descripcionPortada || ''}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* Contenido - Full width on mobile, 60% on larger screens */}
                  <div className="w-full sm:w-3/5 p-4 flex flex-col">
                    <h1 className="text-xl font-bold mb-2 text-[#49A646] line-clamp-2">
                      {actividad.titulo}
                    </h1>
                    <p className="text-gray-700 flex-1 line-clamp-3 sm:line-clamp-4">
                      {actividad.introduccion}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No hay actividades disponibles.</p>
        )}
      </div>
      <Footer></Footer>
    </div>
  );
}

export default Actividades;