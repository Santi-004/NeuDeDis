import React, { useState, useEffect } from 'react';
import { HiOutlineX } from "react-icons/hi";

const EditarPublicacion = ({ publicacion, onClose, onGuardar }) => {
  const [titulo, setTitulo] = useState(''); // Estado para el título
  const [fecha, setFecha] = useState(''); // Estado para la fecha
  const [introduccion, setIntroduccion] = useState(''); // Estado para la introducción
  const [tipo, setTipo] = useState('actividad'); // Estado para el tipo
  const [portada, setPortada] = useState({ url: '', descripcion: '' }); // Estado para la portada
  const [imagenes, setImagenes] = useState([{ url: '', descripcion: '' }]); // Estado para las imágenes
  const [subtitulos, setSubtitulos] = useState([{ titulo: '', texto: '', imagenes: [{ url: '', descripcion: '' }] }]); // Estado para los subtítulos
  const [cargando, setCargando] = useState(true); // Estado para el cargando
  const [error, setError] = useState(null); // Estado para el error


  const formatearFechaParaInput = (fechaString) => {
    if (!fechaString) return '';
    try {
      const fecha = new Date(fechaString);
      // Asegurarse de que el mes y el día tengan 2 dígitos
      const dia = String(fecha.getDate()).padStart(2, '0');
      const mes = String(fecha.getMonth() + 1).padStart(2, '0');
      const año = fecha.getFullYear();
      return `${año}-${mes}-${dia}`;
    } catch (e) {
      console.error('Error al formatear fecha:', e);
      return '';
    }
  };

  // Cargar datos de la publicación cuando el componente se monta
    useEffect(() => {
        const cargarPublicacionCompleta = async () => { // Cargar datos de la publicación
            const id = publicacion?._id || publicacion?.id;
            if (!id) {
            setCargando(false);
            return;
            }
            
            setCargando(true);
            setError(null);
            
            try {
            console.log('Cargando publicación con ID:', id);
            const response = await fetch(`http://localhost:3001/api/publicaciones/${id}`);
            
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            
            const datosCompletos = await response.json(); // Obtiene los datos completos de la publicación
            console.log('Datos recibidos del servidor:', JSON.stringify(datosCompletos, null, 2)); // Muestra los datos recibidos del servidor
            
            // Asegurarse de que portada tenga la estructura correcta
            let portadaData = { url: '', descripcion: '' };
            if (typeof datosCompletos.portada === 'string') { // Si la portada es una cadena de texto
                portadaData.url = datosCompletos.portada;
            } else if (typeof datosCompletos.portada === 'object' && datosCompletos.portada !== null) { // Si la portada es un objeto
                portadaData.url = datosCompletos.portada.url || '';
                portadaData.descripcion = datosCompletos.portada.descripcion || '';
            }
            // Usar descripcionPortada si existe
            if (datosCompletos.descripcionPortada) { // Si existe la descripción de la portada
                portadaData.descripcion = datosCompletos.descripcionPortada; // Asigna la descripción de la portada
            }
            
            // Asegurarse de que las imágenes generales tengan la estructura correcta
            let imagenesData = [];
            if (Array.isArray(datosCompletos.imagenes)) { // Si las imágenes son un array
                imagenesData = datosCompletos.imagenes.map(img => { 
                    if (typeof img === 'string') { // Si la imagen es una cadena de texto
                        return { url: img, descripcion: '' };
                    } else if (typeof img === 'object' && img !== null) { // Si la imagen es un objeto
                        return {
                            url: img.url || img.Url || '', // Obtiene la URL de la imagen
                            descripcion: img.descripcion || img.Descripcion || '' // Obtiene la descripción de la imagen
                        };
                    }
                    return { url: '', descripcion: '' }; // Si la imagen no es una cadena de texto ni un objeto
                });
            }
                
            // Asegurarse de que los subtítulos tengan la estructura correcta
            let subtitulosData = [];
            if (Array.isArray(datosCompletos.subtitulos)) { // Si los subtítulos son un array
                subtitulosData = datosCompletos.subtitulos.map(sub => { // Mapea los subtítulos
                    let imagenesSubtitulo = [];
                    
                    if (Array.isArray(sub.imagenes)) { // Si las imágenes del subtítulo son un array
                        imagenesSubtitulo = sub.imagenes.map(img => { // Mapea las imágenes del subtítulo
                            if (typeof img === 'string') { // Si la imagen es una cadena de texto
                                return { url: img, descripcion: '' };
                            } else if (typeof img === 'object' && img !== null) { // Si la imagen es un objeto
                                return { 
                                    url: img.url || img.Url || '', // Obtiene la URL de la imagen
                                    descripcion: img.descripcion || img.Descripcion || '' // Obtiene la descripción de la imagen
                                };
                            }
                            return { url: '', descripcion: '' }; // Si la imagen no es una cadena de texto ni un objeto
                        });
                    }
                    
                    return {
                        titulo: sub.titulo || '', // Obtiene el título del subtítulo
                        texto: sub.texto || '', // Obtiene el texto del subtítulo
                        imagenes: imagenesSubtitulo // Obtiene las imágenes del subtítulo
                    };
                });
            }
            
            // Actualizar los estados con los datos formateados
            setTitulo(datosCompletos.titulo || ''); // Obtiene el título de la publicación
            setFecha(formatearFechaParaInput(datosCompletos.fecha) || ''); // Obtiene la fecha de la publicación
            setIntroduccion(datosCompletos.introduccion || ''); // Obtiene la introducción de la publicación
            setTipo(datosCompletos.tipo || 'actividad'); // Obtiene el tipo de la publicación
            setPortada(portadaData); // Obtiene la portada de la publicación
            setImagenes(imagenesData.length > 0 ? imagenesData : [{ url: '', descripcion: '' }]); // Obtiene las imágenes de la publicación
            setSubtitulos(subtitulosData.length > 0 ? subtitulosData : [{ titulo: '', texto: '', imagenes: [{ url: '', descripcion: '' }] }]); // Obtiene los subtítulos de la publicación
            
            } catch (err) {
            console.error('Error al cargar la publicación:', err);
            setError(`Error al cargar la publicación: ${err.message}`);
            } finally {
            setCargando(false);
            }

        };

        cargarPublicacionCompleta();
        }, [publicacion?._id, publicacion?.id]); // Observa ambos posibles nombres de ID

  // Funciones para manejar imágenes
  const handleImagenChange = (index, field, value) => {
    const copia = [...imagenes]; // Crea una copia de las imágenes
    copia[index] = { ...copia[index], [field]: value }; // Actualiza la imagen
    setImagenes(copia); // Actualiza el estado de las imágenes
  };

  const agregarImagen = () => {
    setImagenes(prev => [...prev, { url: '', descripcion: '' }]); // Agrega una nueva imagen
  };

  const eliminarImagen = (index) => {
    setImagenes(prev => prev.filter((_, i) => i !== index)); // Elimina una imagen
  };

  // Funciones para manejar subtítulos
  const handleSubtituloChange = (index, field, value) => { // Maneja el cambio de un subtítulo
    const copia = [...subtitulos];
    copia[index] = { ...copia[index], [field]: value }; // Actualiza el subtítulo
    setSubtitulos(copia); // Actualiza el estado de los subtítulos
  };

  const agregarSubtitulo = () => {
    setSubtitulos(prev => [
      ...prev, 
      { titulo: '', texto: '', imagenes: [{ url: '', descripcion: '' }] } // Agrega un nuevo subtítulo
    ]);
  };

  const eliminarSubtitulo = (index) => {
    setSubtitulos(prev => prev.filter((_, i) => i !== index)); // Elimina un subtítulo
  };

  // Funciones para manejar imágenes de subtítulos
  const handleSubtituloImagenChange = (subtituloIndex, imagenIndex, field, value) => {
    const copia = [...subtitulos];
    copia[subtituloIndex].imagenes[imagenIndex] = { // Actualiza la imagen del subtítulo
      ...copia[subtituloIndex].imagenes[imagenIndex], // Obtiene la imagen del subtítulo
      [field]: value // Actualiza el campo de la imagen
    };
    setSubtitulos(copia); // Actualiza el estado de los subtítulos
  };

  const agregarImagenASubtitulo = (subtituloIndex) => {
    const copia = [...subtitulos];
    copia[subtituloIndex].imagenes.push({ url: '', descripcion: '' }); // Agrega una nueva imagen al subtítulo
    setSubtitulos(copia); // Actualiza el estado de los subtítulos
  };

  const eliminarImagenDeSubtitulo = (subtituloIndex, imagenIndex) => {
    const copia = [...subtitulos];
    copia[subtituloIndex].imagenes = copia[subtituloIndex].imagenes.filter(
      (_, i) => i !== imagenIndex // Elimina una imagen del subtítulo
    );
    setSubtitulos(copia); // Actualiza el estado de los subtítulos
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setCargando(true);
      setError(null);
      
      // Preparar los datos para enviar al servidor
      const datosActualizados = {
        titulo,
        fecha: tipo === 'actividad' ? null : fecha, // Si es actividad, fecha es null
        introduccion,
        tipo,
        portada: portada.url,
        descripcionPortada: portada.descripcion,
        imagenes: imagenes
          .filter(img => img.url.trim() !== '')  // Filtrar imágenes vacías
          .map(img => ({
            url: img.url,
            descripcion: img.descripcion || '' 
          })),
        subtitulos: subtitulos
          .filter(sub => sub.titulo.trim() !== '' || sub.texto.trim() !== '')  // Filtrar subtítulos vacíos
          .map(sub => ({
            titulo: sub.titulo,
            texto: sub.texto,
            imagenes: (sub.imagenes || [])
              .filter(img => img.url.trim() !== '')  // Filtrar imágenes de subtítulo vacías
              .map(img => ({
                url: img.url,
                descripcion: img.descripcion || ''
              }))
          }))
      };

      console.log('Enviando datos actualizados:', JSON.stringify(datosActualizados, null, 2));
      
      // Llamar a la función onGuardar pasada como prop
      await onGuardar(publicacion._id || publicacion.id, datosActualizados);
      
      // Cerrar el modal después de guardar exitosamente
      onClose();
      
    } catch (error) {
      console.error('Error al guardar los cambios:', error);
      setError(`Error al guardar los cambios: ${error.message}`);
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return (
      <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40 z-50">
        <div className="bg-white p-8 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex flex-col items-center justify-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#9BDAF2] mb-4"></div>
            <p className="text-lg font-bold">Procesando...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Error</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <HiOutlineX size={24} />
            </button>
          </div>
          <p className="text-red-500 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white p-6 rounded-lg border-4 border-[#9BDAF2] shadow-lg max-w-[90vw] w-full max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-600 hover:text-red-500 font-bold"
        >
          <HiOutlineX size={30} />
        </button>
        
        <h2 className="text-2xl font-bold mb-4">Modificar {publicacion?.tipo}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block font-semibold mb-1">Imagen de Portada (URL)</label>
              <div className="space-y-2">
                <input
                  type="text"
                  value={portada.url}
                  onChange={(e) => setPortada({...portada, url: e.target.value})}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                  placeholder="URL de la imagen de portada"
                />
                <input
                  type="text"
                  value={portada.descripcion}
                  onChange={(e) => setPortada({...portada, descripcion: e.target.value})}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                  placeholder="Descripción de la portada"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Título</label>
              <input
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                required
              />
            </div>

            {tipo === 'noticia' && (
              <div>
                <label className="block font-semibold mb-1">Fecha</label>
                <input
                  type="date"
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                  required
                />
              </div>
            )}
            <div>
              <label className="block font-semibold mb-1">Introducción</label>
              <textarea
                value={introduccion}
                onChange={(e) => setIntroduccion(e.target.value)}
                className="w-full p-2 min-h-[100px] border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                required
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Imágenes Generales</label>
              {/* Imágenes generales */}
                <div className="space-y-4">
                    {imagenes.map((img, index) => (
                    <div 
                    key={`imagen-${index}-${img.url || 'nueva'}`} 
                    className="border-2 border-[#9BDAF2] p-2 rounded-lg"
                    >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Imagen {index + 1}</span>
                      <button
                        type="button"
                        onClick={() => eliminarImagen(index)}
                        className="text-[#e25321] font-bold cursor-pointer hover:bg-red-600 hover:text-white hover:rounded-full hover:scale-120 transition-transform duration-300 ease-in-out"
                      >
                        <HiOutlineX size={30} />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={img.url}
                      onChange={(e) => handleImagenChange(index, 'url', e.target.value)}
                      className="w-full p-2 mb-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                      placeholder="URL de la imagen"
                    />
                    <input
                      type="text"
                      value={img.descripcion}
                      onChange={(e) => handleImagenChange(index, 'descripcion', e.target.value)}
                      className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                      placeholder="Descripción de la imagen"
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={agregarImagen}
                  className="bg-[#9BDAF2] mt-2 p-2 pl-4 pr-4 w-auto text-center text-l font-bold cursor-pointer 
                  hover:bg-white 
                  hover:border-4 
                  hover:border-[#9BDAF2]
                  border-[#9BDAF2]
                  border-4 
                  transition-colors duration-300 rounded-3xl font-bold py-2 px-4 rounded-full hover:scale-105 transition-transform duration-300 ease-in-out"
                >
                  Agregar Imagen
                </button>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Subtítulos</label>
              {/* Subtítulos */}
              <div className="space-y-4">
                {subtitulos.map((subtitulo, subIndex) => (
                    <div 
                    key={`subtitulo-${subIndex}`}
                    className="border-2 border-[#9BDAF2] p-4 rounded-lg"
                    >
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold">Subtítulo {subIndex + 1}</span>
                      <button
                        type="button"
                        onClick={() => eliminarSubtitulo(subIndex)}
                        className="bg-[#e25321] mt-2 p-2 pl-4 pr-4 w-auto text-center text-l font-bold cursor-pointer 
                          hover:bg-white
                          hover:border-4 
                          hover:border-red-600
                          border-[#e25321]
                          border-4 
                          transition-colors duration-300 rounded-3xl font-bold py-2 px-4 rounded-full hover:scale-105 transition-transform duration-300 ease-in-out"
                      >
                        Eliminar Subtítulo
                      </button>
                    </div>
                    
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={subtitulo.titulo}
                        onChange={(e) => handleSubtituloChange(subIndex, 'titulo', e.target.value)}
                        className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                        placeholder="Título del subtítulo"
                      />
                      <textarea
                        value={subtitulo.texto}
                        onChange={(e) => handleSubtituloChange(subIndex, 'texto', e.target.value)}
                        className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                        placeholder="Contenido del subtítulo"
                      />
                      
                      <div className="mt-2">
                        <span className="block font-semibold mb-1">Imágenes del Subtítulo</span>
                        {subtitulo.imagenes && subtitulo.imagenes.map((img, imgIndex) => (
                          <div 
                          key={`subtitulo-${subIndex}-img-${imgIndex}`} 
                          className="border-2 border-[#9BDAF2] p-2 rounded mb-2"
                          >
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm">Imagen {imgIndex + 1}</span>
                                <button
                                type="button"
                                onClick={() => eliminarImagenDeSubtitulo(subIndex, imgIndex)}
                                className="text-[#e25321] font-bold cursor-pointer hover:bg-red-600 hover:text-white hover:rounded-full hover:scale-120 transition-transform duration-300 ease-in-out"
                                >
                                <HiOutlineX size={30} />
                                </button>
                            </div>
                            <input
                                type="text"
                                value={img.url || ''}
                                onChange={(e) => handleSubtituloImagenChange(subIndex, imgIndex, 'url', e.target.value)}
                                className="w-full p-2 mb-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                                placeholder="URL de la imagen"
                            />
                            <input
                                type="text"
                                value={img.descripcion || ''}
                                onChange={(e) => handleSubtituloImagenChange(subIndex, imgIndex, 'descripcion', e.target.value)}
                                className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                                placeholder="Descripción"
                            />
                          </div>
                        ))}
                        <button
                            type="button"
                            onClick={() => agregarImagenASubtitulo(subIndex)}
                            className="bg-[#9BDAF2] mt-2 p-2 pl-4 pr-4 w-auto text-center text-l font-bold cursor-pointer 
                            hover:bg-white 
                            hover:border-4 
                            hover:border-[#9BDAF2]
                            border-[#9BDAF2]
                            border-4 
                            transition-colors duration-300 rounded-3xl font-bold py-2 px-4 rounded-full hover:scale-105 transition-transform duration-300 ease-in-out"
                          >
                            Agregar Imagen a Este Subtítulo
                        </button>
                        </div>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={agregarSubtitulo}
                  className="bg-[#9BDAF2] mt-2 p-2 pl-4 pr-4 w-auto text-center text-l font-bold cursor-pointer 
                  hover:bg-white 
                  hover:border-4 
                  hover:border-[#9BDAF2]
                  border-[#9BDAF2]
                  border-4 
                  transition-colors duration-300 rounded-3xl font-bold py-2 px-4 rounded-full hover:scale-105 transition-transform duration-300 ease-in-out"
                >
                  Agregar Subtítulo
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2 flex gap-4 justify-center">
            <button
              type="button"
              onClick={onClose}
              className="bg-[#e25321] p-2 pl-4 pr-4 w-[250px] text-center text-l font-bold cursor-pointer 
              hover:bg-white 
              hover:border-4 
              hover:border-[#e25321]
              border-[#e25321]
              border-4 
              transition-colors duration-300 rounded-3xl font-bold py-2 px-4 rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
            >
              Cancelar
            </button>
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
  );
};

export default EditarPublicacion;