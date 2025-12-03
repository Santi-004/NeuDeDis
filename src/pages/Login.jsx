import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [Correo, setCorreo] = useState('');
  const [Contraseña, setContraseña] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Correo, Contraseña }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Error al iniciar sesión');
      }

      const data = await res.json();
      localStorage.setItem('isAuth', 'true');
      if (data && data.admin) {
        localStorage.setItem('admin', JSON.stringify(data.admin));
      }
      navigate('/abm');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className='w-[100vw] h-[100vh] flex flex-col justify-center items-center '>
      <div className='bg-white p-6 rounded-lg border-4 border-[#9BDAF2] shadow-lg max-w-md w-full relative'>
        <h1 className='text-lg font-bold mb-4'>INICIAR SESION</h1>
        <form onSubmit={handleSubmit}>
          <div className='flex flex-col mb-3'>
            <label className='font-medium mb-1'>Correo:</label>
            <input
              type="email"
              value={Correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              className='w-full p-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400'
            />
          </div>
          <div className='flex flex-col mb-3'>
            <label className='font-medium mb-1'>Contraseña:</label>
            <input
              type="password"
              value={Contraseña}
              onChange={(e) => setContraseña(e.target.value)}
              required
              className='w-full p-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400'
            />
          </div>
          {error && <div className='mb-3'>
            <p className='font-medium mb-1'>Error:</p>
            <p className='w-full p-2 border-2 border-[#e25321] text-red-600 rounded-lg mb-2'>{error}</p></div>}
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
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
