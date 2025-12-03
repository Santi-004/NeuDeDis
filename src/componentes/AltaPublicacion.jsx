import React, { useState } from 'react';
import { HiOutlineX } from "react-icons/hi";

function AltaPublicacion({ onGuardar, tipoFijo }) {
  const [titulo, setTitulo] = useState(''); // Estado para el título
  const [fecha, setFecha] = useState(''); // Estado para la fecha
  const [introduccion, setIntroduccion] = useState(''); // Estado para la introducción
  const [tipo, setTipo] = useState(tipoFijo || 'actividad'); // Estado para el tipo
  const [portada, setPortada] = useState({ url: '', descripcion: '' }); // Estado para la portada
  const [imagenes, setImagenes] = useState([{ url: '', descripcion: '' }]); // Estado para las imágenes
  const [subtitulos, setSubtitulos] = useState([ // Estado para los subtítulos
    { titulo: '', texto: '', imagenes: [{ url: '', descripcion: '' }] },
  ]);
  const [formAbierto, setFormAbierto] = useState(false); // Estado para el formulario abierto

  // Función para cambiar la imagen
  const handleImagenChange = (index, field, value) => { //
    const copia = [...imagenes]; // Crea una copia de las imágenes
    copia[index] = { ...copia[index], [field]: value }; // Cambia la imagen
    setImagenes(copia); // Actualiza las imágenes
  };

  const agregarImagen = () => { 
    setImagenes((prev) => [...prev, { url: '', descripcion: '' }]); // Agrega una imagen
  };

  const eliminarImagen = (index) => { 
    setImagenes((prev) => prev.filter((_, i) => i !== index)); // Elimina una imagen
  };

  // Función para cambiar el título del subtitulo
  const handleSubtituloTituloChange = (index, value) => {
    const copia = [...subtitulos]; // Crea una copia de los subtítulos
    copia[index].titulo = value; // Cambia el título del subtitulo
    setSubtitulos(copia); // Actualiza los subtítulos
  };

  // Función para cambiar el texto del subtitulo
  const handleSubtituloTextoChange = (index, value) => {
    const copia = [...subtitulos]; // Crea una copia de los subtítulos
    copia[index].texto = value; // Cambia el texto del subtitulo
    setSubtitulos(copia); // Actualiza los subtítulos
  };

  // Función para cambiar la imagen del subtitulo
  const handleSubtituloImagenChange = (subIndex, imgIndex, field, value) => {
    const copia = [...subtitulos]; // Crea una copia de los subtítulos
    copia[subIndex].imagenes[imgIndex] = { 
      ...copia[subIndex].imagenes[imgIndex], // Crea una copia de la imagen
      [field]: value // Cambia la imagen
    };
    setSubtitulos(copia); // Actualiza los subtítulos
  };

  // Función para agregar un subtitulo
  const agregarSubtitulo = () => {
    setSubtitulos((prev) => [...prev, { titulo: '', texto: '', imagenes: [''] }]);
  };

  // Función para eliminar un subtitulo
  const eliminarSubtitulo = (index) => {
    setSubtitulos((prev) => prev.filter((_, i) => i !== index));
  };

  // Función para agregar una imagen a un subtitulo
  const agregarImagenASubtitulo = (subIndex) => {
    const copia = [...subtitulos];
    copia[subIndex].imagenes.push({ url: '', descripcion: '' });
    setSubtitulos(copia);
  };

  // Función para eliminar una imagen de un subtitulo
  const eliminarImagenDeSubtitulo = (subIndex, imgIndex) => {
    const copia = [...subtitulos];
    copia[subIndex].imagenes = copia[subIndex].imagenes.filter((_, i) => i !== imgIndex);
    setSubtitulos(copia);
  };

  // Función para enviar el formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    const publicacion = {
      titulo, // Título de la publicación
      fecha: tipo === 'noticia' ? (fecha || null) : null, // Fecha de la publicación
      introduccion, // Introducción de la publicación
      tipo, // Tipo de la publicación
      portada: portada.url.trim(), // URL de la portada
      descripcionPortada: portada.descripcion, // Descripción de la portada
      imagenes: imagenes // Imágenes de la publicación
        .filter(img => img.url.trim() !== '') // Filtra las imágenes
        .map(img => ({ // Mapea las imágenes
          url: img.url.trim(),
          descripcion: img.descripcion // Descripción de la imagen
        })),
      subtitulos: subtitulos.map((s) => ({ // Mapea los subtítulos
        titulo: s.titulo, // Título del subtitulo
        texto: s.texto, // Texto del subtitulo
        imagenes: s.imagenes // Imágenes del subtitulo
          .filter(img => img.url.trim() !== '') // Filtra las imágenes
          .map(img => ({ // Mapea las imágenes
            url: img.url.trim(), // URL de la imagen
            descripcion: img.descripcion // Descripción de la imagen
          })),
      })),
    };

    onGuardar(publicacion); // Envía la publicación

    setTitulo(''); // Limpia el título
    setFecha(''); // Limpia la fecha
    setIntroduccion(''); // Limpia la introducción
    setTipo(tipoFijo || 'actividad'); // Limpia el tipo
    setPortada({ url: '', descripcion: '' }); // Limpia la portada
    setImagenes([{ url: '', descripcion: '' }]); // Limpia las imágenes
    setSubtitulos([{ titulo: '', texto: '', imagenes: [{ url: '', descripcion: '' }] }]); // Limpia los subtítulos
    setFormAbierto(false); // Cierra el formulario
  };

  const tituloFormulario = tipoFijo === 'actividad' // Si el tipo es actividad
    ? 'Nueva actividad' // Muestra el título de la actividad
    : tipoFijo === 'noticia' // Si el tipo es noticia
      ? 'Nueva noticia' // Muestra el título de la noticia
      : 'Nueva publicación'; // Muestra el título de la publicación

  const textoBoton = tipoFijo === 'actividad' // Si el tipo es actividad
    ? 'Nueva Actividad' // Muestra el texto del botón de la actividad
    : tipoFijo === 'noticia' // Si el tipo es noticia
      ? 'Nueva Noticia' // Muestra el texto del botón de la noticia
      : 'Nueva publicación'; // Muestra el texto del botón de la publicación

  return (
    <div>
      <button
        onClick={() => setFormAbierto(true)}
        className="bg-[#9BDAF2] p-2 pl-4 pr-4 w-[250px] text-center text-l font-bold cursor-pointer 
        hover:bg-white 
        hover:border-4 
        hover:border-[#9BDAF2]
        border-[#9BDAF2]
        border-4 
        transition-colors duration-300 rounded-3xl max-w-[400px] font-bold py-2 px-4 rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
      >
        {textoBoton}
      </button>

      {formAbierto && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white p-6 rounded-lg border-4 border-[#9BDAF2] shadow-lg max-w-[90vw] w-full max-h-[90vh] overflow-y-auto relative">
            <button
              onClick={() => setFormAbierto(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-500 font-bold"
            >
              <HiOutlineX size={30} />
            </button>
            <h2 className="text-2xl font-bold mb-4">{tituloFormulario}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block font-semibold mb-1">Imagen de portada (URL)</label>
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
                  />
                </div>
              )}

              <div>
                <label className="block font-semibold mb-1">Introducción</label>
                <textarea
                  value={introduccion}
                  onChange={(e) => setIntroduccion(e.target.value)}
                  className="w-full min-h-[100px] p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Imágenes de la publicación (URLs)</label>
                <div className="space-y-2">
                  {imagenes.map((img, index) => (
                    <div key={index} className="space-y-2 mb-10 border-2 border-[#9BDAF2] rounded-lg px-2 py-1">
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
                      <div className="flex gap-2 items-center">
                        <input
                          type="text"
                          value={img.url}
                          onChange={(e) => handleImagenChange(index, 'url', e.target.value)}
                          className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                          placeholder="URL de la imagen"
                        />
                      </div>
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
                    Agregar imagen
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-xl mb-1 mt-6">Subtítulos</label>
                <div className="space-y-4">
                  {subtitulos.map((sub, sIndex) => (
                    <div key={sIndex} className="border-2 border-[#9BDAF2] rounded-lg p-3 bg-gray-50">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold">Subtítulo {sIndex + 1}</span>
                        <button
                          type="button"
                          onClick={() => eliminarSubtitulo(sIndex)}
                          className="bg-[#e25321] mt-2 p-2 pl-4 pr-4 w-auto text-center text-l font-bold cursor-pointer 
                          hover:bg-white
                          hover:border-4 
                          hover:border-red-600
                          border-[#e25321]
                          border-4 
                          transition-colors duration-300 rounded-3xl font-bold py-2 px-4 rounded-full hover:scale-105 transition-transform duration-300 ease-in-out"
                        >
                          Eliminar subtítulo
                        </button>
                      </div>
                      <input
                        type="text"
                        value={sub.titulo}
                        onChange={(e) => handleSubtituloTituloChange(sIndex, e.target.value)}
                        className="w-full p-2 mb-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                        placeholder="Subtítulo"
                      />
                      <textarea
                        value={sub.texto}
                        onChange={(e) => handleSubtituloTextoChange(sIndex, e.target.value)}
                        className="w-full p-2 mb-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                        placeholder="Texto del subtítulo"
                      />
                      <div>
                        <span className="font-semibold text-sm">Imágenes de este subtítulo (URLs)</span>
                        <div className="space-y-2 mt-1">
                          {sub.imagenes.map((img, imgIndex) => (
                            <div key={imgIndex} className="space-y-2 border-2 border-[#9BDAF2] rounded-lg px-2 py-1">
                              <div className="flex justify-between items-center mb-1">
                                  <span className="text-sm">Imagen {imgIndex + 1}</span>
                                  <button
                                  type="button"
                                  onClick={() => eliminarImagenDeSubtitulo(sIndex, imgIndex)}
                                  className="text-[#e25321] font-bold cursor-pointer hover:bg-red-600 hover:text-white hover:rounded-full hover:scale-120 transition-transform duration-300 ease-in-out"
                                  >
                                  <HiOutlineX size={30} />
                                  </button>
                              </div>
                              <input
                                type="text"
                                value={img.url || ''}
                                onChange={(e) =>
                                  handleSubtituloImagenChange(
                                    sIndex,
                                    imgIndex,
                                    'url',
                                    e.target.value
                                  )
                                }
                                className="w-full border-2 border-[#9BDAF2] rounded-lg px-2 py-1"
                                placeholder="URL de la imagen"
                              />

                              <input
                                type="text"
                                value={img.descripcion || ''}
                                onChange={(e) =>
                                  handleSubtituloImagenChange(
                                    sIndex,
                                    imgIndex,
                                    'descripcion',
                                    e.target.value
                                  )
                                }
                                className="w-full border-2 border-[#9BDAF2] rounded-lg px-2 py-1"
                                placeholder="Descripción de la imagen"
                              />
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => agregarImagenASubtitulo(sIndex)}
                            className="bg-[#9BDAF2] mt-2 p-2 pl-4 pr-4 w-auto text-center text-l font-bold cursor-pointer 
                            hover:bg-white 
                            hover:border-4 
                            hover:border-[#9BDAF2]
                            border-[#9BDAF2]
                            border-4 
                            transition-colors duration-300 rounded-3xl font-bold py-2 px-4 rounded-full hover:scale-105 transition-transform duration-300 ease-in-out"
                          >
                            Agregar imagen a este subtítulo
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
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
                  Agregar subtítulo
                </button>
              </div>

              <div className="pt-2 flex gap-4 justify-center">
                <button
                  type="button"
                  onClick={() => setFormAbierto(false)}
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
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AltaPublicacion;
