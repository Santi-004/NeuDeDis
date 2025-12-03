// src/componentes/FormularioComentario.jsx
import { useState, useEffect } from 'react';
import { FaTimes, FaPaperPlane } from 'react-icons/fa';
import { HiOutlineX } from "react-icons/hi";

const FormularioComentario = ({ onClose, onSubmit }) => {
  const [error, setError] = useState(''); // Estado para el error
  const [formData, setFormData] = useState({ // Estado para el formulario
    nombre: '', // Nombre del usuario
    apellido: '', // Apellido del usuario
    correo: '', // Correo del usuario
    contenido: '' // Contenido del comentario
  });
  const [fecha, setFecha] = useState(new Date().toISOString()); // Fecha del comentario

  // Manejar cambios en el formulario
  const handleChange = (e) => { 
    const { name, value } = e.target; // Obtiene el nombre y el valor del campo
    setFormData(prev => ({ // Actualiza el estado del formulario
      ...prev, // Copia el estado anterior
      [name]: value // Actualiza el valor del campo
    }));
    // Limpiar el error cuando el usuario escribe
    if (name === 'contenido' && error) {
      setError(''); // Limpia el error
    }
  };

  // Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validar longitud del contenido
    if (formData.contenido.length > 500) {
      setError('El comentario no puede tener más de 500 caracteres');
      return;
    }

    const now = new Date(); // Obtiene la fecha actual
    const offset = now.getTimezoneOffset(); // Obtiene el offset de la zona horaria
    const fechaHoraLocal = new Date(now.getTime() - (offset * 60 * 1000)).toISOString(); // Obtiene la fecha y hora local
    
    onSubmit({
      ...formData, // Copia el estado anterior
      fecha: fechaHoraLocal // Actualiza el valor del campo
    });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6 relative border-4 border-[#9BDAF2]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 hover:text-[#e25321] cursor-pointer"
        >
          <HiOutlineX size={30} />
        </button>
        
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Deja tu comentario</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Nombre</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                maxLength="50"
                className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
            
            <div>
              <label className="block font-semibold mb-1">Apellido</label>
              <input
                type="text"
                name="apellido"
                value={formData.apellido}
                onChange={handleChange}
                required
                maxLength="50"
                className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1">Correo electrónico</label>
            <input
              type="email"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              required
              className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Fecha</label>
            <input
              type="text"
              value={new Date().toLocaleString('es-AR', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              })}
              disabled
              className="w-full p-2 border-2 border-[#9BDAF2] rounded-md cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Comentario</label>
            <textarea
              name="contenido"
              value={formData.contenido}
              onChange={handleChange}
              required
              maxLength="500"
              rows="4"
              className={`w-full px-3 py-2 border ${
                formData.contenido.length > 500 ? 'border-red-500' : 'border-2 border-[#9BDAF2]'
              } w-full px-3 py-2  rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300`}
              placeholder="Escribe tu comentario aquí..."
            ></textarea>
            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-gray-500">
                {formData.contenido.length}/500 caracteres
              </p>
              {formData.contenido.length > 500 && (
                <p className="text-xs text-red-500">
                  Has excedido el límite de 500 caracteres
                </p>
              )}
            </div>
            {error && (
              <p className="text-xs text-red-500 mt-1">{error}</p>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-2">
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
              className="bg-[#49A646] p-2 pl-4 pr-4 w-auto text-center text-l font-bold cursor-pointer 
              hover:bg-white 
              hover:border-4 
              hover:border-[#49A646]
              border-[#49A646]
              border-4 
              transition-colors duration-300 rounded-3xl font-bold py-2 px-4 rounded-full w-full hover:scale-105 transition-transform duration-300 ease-in-out"
            >
              Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormularioComentario;