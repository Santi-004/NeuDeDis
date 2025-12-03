import { useState } from 'react';
import { useAdmins } from '../hooks/useAdmins';
import { HiOutlineX } from "react-icons/hi";

export default function AltaAdmin() {
  const { agregarAdmin } = useAdmins();
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [formAbierto, setFormAbierto] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nombre || !apellido || !correo || !contrasena) {
      alert('Todos los campos son obligatorios');
      return;
    }

    await agregarAdmin({
      Nombre: nombre,
      Apellido: apellido,
      Correo: correo,
      Contraseña: contrasena,
    });

    setNombre('');
    setApellido('');
    setCorreo('');
    setContrasena('');
    setFormAbierto(false);
  };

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
        Crear Admin
      </button>

      {formAbierto && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white p-6 rounded-lg border-4 border-[#9BDAF2] shadow-lg max-w-md w-full relative">
            <button
              onClick={() => setFormAbierto(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-500 font-bold"
            >
              <HiOutlineX size={30} />
            </button>

            <h2 className="text-lg font-bold mb-4">Crear Admin</h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="font-medium">Nombre:</label>
                <input
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>

              <div className="mb-3">
                <label className="font-medium">Apellido:</label>
                <input
                  type="text"
                  value={apellido}
                  onChange={(e) => setApellido(e.target.value)}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>

              <div className="mb-3">
                <label className="block font-medium">Correo:</label>
                <input
                  type="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>

              <div className="mb-3">
                <label className="block font-medium">Contraseña:</label>
                <input
                  type="password"
                  value={contrasena}
                  onChange={(e) => setContrasena(e.target.value)}
                  className="w-full p-2 border-2 border-[#9BDAF2] rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
              </div>

              <div className="flex items-center justify-center">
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
                  Agregar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
