import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../componentes/Header';
import Footer from '../componentes/Footer';
import { FaArrowLeft, FaCalendarAlt, FaUser, FaTimes } from 'react-icons/fa';

const ImageModal = ({ imageUrl, alt, onClose }) => {
  if (!imageUrl) return null;
  
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center bg-black/40 z-50"
      onClick={onClose}
    >
      <div className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute -top-10 right-0 text-white text-2xl hover:text-[#49A646] focus:outline-none"
          aria-label="Cerrar"
        >
          <FaTimes />
        </button>
        <img 
          src={imageUrl} 
          alt={alt} 
          className="max-w-full max-h-[80vh] object-contain border-2 border-[#9BDAF2] rounded-2xl"
        />
        {alt && (
          <div className="text-white text-center mt-2 text-sm">
            {alt}
          </div>
        )}
      </div>
    </div>
  );
};

function Noticia() {
  const { id } = useParams();
  const [noticia, setNoticia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const cargarNoticia = async () => {
      if (!id) {
        setError('ID de noticia no proporcionado');
        setLoading(false);
        return;
      }
    
      try {
        const response = await fetch(`http://localhost:3001/api/publicaciones/${id}`);
        if (!response.ok) {
          throw new Error('No se pudo cargar la noticia');
        }
        const data = await response.json();
        setNoticia(data);
      } catch (err) {
        console.error('Error al cargar la noticia:', err);
        setError('No se pudo cargar la noticia solicitada');
      } finally {
        setLoading(false);
      }
    };

    cargarNoticia();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-[#9BDAF2]/20">
        <div className="text-xl text-[#49A646] font-bold">Cargando noticia...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-[#9BDAF2]/20 p-4">
        <div className="text-xl text-red-600 font-bold mb-4">{error}</div>
        <Link 
          to="/noticias" 
          className="px-6 py-2 bg-[#49A646] text-white rounded-full hover:bg-[#3a8a37] transition-colors flex items-center"
        >
          <FaArrowLeft className="mr-2" /> Volver a Noticias
        </Link>
      </div>
    );
  }

  if (!noticia) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-[#9BDAF2]/20 p-4">
        <div className="text-xl text-[#49A646] font-bold mb-4">No se encontró la noticia solicitada</div>
        <Link 
          to="/noticias" 
          className="px-6 py-2 bg-[#49A646] text-white rounded-full hover:bg-[#3a8a37] transition-colors flex items-center"
        >
          <FaArrowLeft className="mr-2" /> Volver a Noticias
        </Link>
      </div>
    );
  }

  const fechaFormateada = new Date(noticia.fecha).toLocaleDateString('es-AR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-[#9BDAF2]/20">
      <Header />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-[90vw]">
        {/* Botón de volver */}
        <div className="mb-6">
          <Link 
            to="/noticias" 
            className="inline-flex items-center text-[#49A646] hover:text-[#3a8a37] font-medium transition-colors"
          >
            <FaArrowLeft className="mr-2" /> Volver a Noticias
          </Link>
        </div>

        {/* Portada */}
        {noticia.portada && (
          <div className="mb-8 overflow-hidden rounded-2xl shadow-xl border-4 border-[#9BDAF2]">
            <img 
              src={noticia.portada} 
              alt={noticia.descripcionPortada || 'Imagen de portada'} 
              className="w-full h-[50vh] object-cover cursor-zoom-in hover:opacity-90 transition-opacity"
              title={noticia.descripcionPortada || 'Imagen de portada'}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage({
                  url: noticia.portada,
                  alt: noticia.descripcionPortada || 'Imagen de portada'
                });
              }}
            />
          </div>
        )}

        {/* Título y metadatos */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#49A646] mb-4">{noticia.titulo}</h1>
          
          <div className="flex flex-wrap items-center gap-6 text-gray-600">
            <div className="flex items-center">
              <FaCalendarAlt className="mr-2 text-[#9BDAF2]" />
              <span>{fechaFormateada}</span>
            </div>
            {noticia.adminNombreCompleto && (
              <div className="flex items-center">
                <FaUser className="mr-2 text-[#9BDAF2]" />
                <span>{noticia.adminNombreCompleto}</span>
              </div>
            )}
          </div>
        </div>

        {/* Contenido principal */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-lg border-2 border-[#9BDAF2]">
          {/* Introducción */}
          {noticia.introduccion && (
            <div 
              className="prose max-w-none mb-10 text-gray-700 break-words"
              dangerouslySetInnerHTML={{ __html: noticia.introduccion }}
            />
          )}

          {/* Imágenes generales */}
          {noticia.imagenes && noticia.imagenes.length > 0 && (
            <div className="space-y-8 mb-10 flex flex-wrap gap-4 items-start justify-center">
              {noticia.imagenes.map((imagen, index) => (
                <div key={index} className="space-y-3 w-full max-w-[500px]">
                  <img 
                    src={imagen.Url || imagen.url} 
                    alt={imagen.Descripcion || imagen.descripcion || `Imagen ${index + 1}`}
                    className="w-full max-h-[300px] object-cover rounded-xl shadow-lg border-2 border-[#9BDAF2] cursor-zoom-in hover:opacity-90 transition-opacity"
                    title={imagen.Descripcion || imagen.descripcion || `Imagen ${index + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImage({
                        url: imagen.Url || imagen.url,
                        alt: imagen.Descripcion || imagen.descripcion || `Imagen ${index + 1}`
                      });
                    }}
                  />
                  {(imagen.Descripcion || imagen.descripcion) && (
                    <div className="w-full">
                      <p className="text-gray-500 text-sm italic text-center uppercase break-words w-full">
                        {imagen.Descripcion || imagen.descripcion}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Subtítulos */}
          {noticia.subtitulos && noticia.subtitulos.map((subtitulo, index) => (
            <div key={subtitulo.id || index} className="pt-10 border-t-2 border-[#9BDAF2] break-words">
              {subtitulo.titulo && (
                <h2 className="text-2xl font-bold text-[#49A646] pb-2">
                  {subtitulo.titulo}
                </h2>
              )}
              
              {subtitulo.texto && (
                <div 
                  className="prose max-w-none mb-6 text-gray-700"
                  dangerouslySetInnerHTML={{ __html: subtitulo.texto }}
                />
              )}
              
              {/* Imágenes del subtítulo */}
              {subtitulo.imagenes && subtitulo.imagenes.length > 0 && (
                <div className="space-y-6 ml-0 sm:ml-6 my-6 flex flex-wrap gap-4 items-start justify-center">
                  {subtitulo.imagenes.map((imagen, imgIndex) => (
                    <div key={imgIndex} className="space-y-3 w-full max-w-[500px]">
                      <img 
                        src={imagen.Url || imagen.url} 
                        alt={imagen.Descripcion || imagen.descripcion || `Imagen ${imgIndex + 1}`}
                        className="w-full max-h-[300px] object-cover rounded-xl shadow-lg border-2 border-[#9BDAF2] cursor-zoom-in hover:opacity-90 transition-opacity"
                        title={imagen.Descripcion || imagen.descripcion || `Imagen ${imgIndex + 1}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedImage({
                            url: imagen.Url || imagen.url,
                            alt: imagen.Descripcion || imagen.descripcion || `Imagen ${imgIndex + 1}`
                          });
                        }}
                      />
                      {(imagen.Descripcion || imagen.descripcion) && (
                        <div className="w-full">
                          <p className="text-gray-500 text-sm italic text-center uppercase break-words w-full">
                            {imagen.Descripcion || imagen.descripcion}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Botón de volver al final */}
        <div className="mt-8 text-center">
          <Link 
            to="/noticias" 
            className="inline-flex items-center px-6 py-2 bg-[#49A646] text-white rounded-full hover:bg-[#3a8a37] transition-colors"
          >
            <FaArrowLeft className="mr-2" /> Volver a Noticias
          </Link>
        </div>
      </main>
      <Footer />
      {selectedImage && (
        <ImageModal 
          imageUrl={selectedImage.url}
          alt={selectedImage.alt}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
}

export default Noticia;