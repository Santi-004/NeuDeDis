import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../componentes/Header';
import Footer from '../componentes/Footer';
import Carousel from '../componentes/Carousel';
import FormularioComentario from '../componentes/FormularioComentario';
import ListaComentarios from '../componentes/ListaComentarios';
import Logo_NeuDeDis from '../assets/Imagenes/Logo_NeuDeDis.svg';

function Inicio() {
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  useEffect(() => {
    const fetchNoticias = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/publicaciones');
        if (!response.ok) {
          throw new Error('Error al cargar las noticias');
        }
        const data = await response.json();
        // Filtrar solo noticias, ordenar por fecha (más recientes primero) y tomar las primeras 4
        const noticiasRecientes = data
          .filter(item => item.tipo === 'noticia')
          .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
          .slice(0, 4);
        setNoticias(noticiasRecientes);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNoticias();
  }, []);

  // Formatear fecha a un formato legible
  const formatearFecha = (fechaString) => {
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fechaString).toLocaleDateString('es-AR', opciones);
  };

  const manejarEnvioComentario = async (datos) => {
    try {
      const respuesta = await fetch('http://localhost:3001/api/comentarios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(datos),
      });

      const resultado = await respuesta.json();
      if (!respuesta.ok) {
        throw new Error(resultado.error || 'Error al enviar el comentario');
      }
      
      alert('¡Comentario enviado con éxito!');
      setMostrarFormulario(false);
    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Ocurrió un error al enviar el comentario');
    }
  };

  const handleComentarClick = () => {
    setMostrarFormulario(true);
  };

  return (
    <div className='bg-[#F8FAFC]'>
      <Header></Header>
      <Carousel></Carousel>

      {/* Titulo */}
      <div className='flex flex-col items-center justify-center text-center w-full min-h-[25vh] py-8 px-4 sm:px-6 lg:px-10 xl:px-20 bg-[#9BDAF2] mt-[5vh]'>
        <div><h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 sm:mb-6 animacion-bajar font-bold'>¡BIENVENIDO A NEU.DE.DIS!</h1></div>
        <div><p className='text-base sm:text-lg md:text-xl max-w-full md:max-w-3xl lg:max-w-4xl px-4 text-center'>SOMOS UNA ASOCIACIÓN CIVIL SIN FINES DE LUCRO QUE DESDE 2006 TRABAJA POR LA INCLUSIÓN SOCIAL DE PERSONAS CON DISCAPACIDAD EN LA PROVINCIA DE NEUQUÉN. SUS SIGLAS SIGNIFICAN NEUQUÉN DEPORTE Y DISCAPACIDAD.</p></div>
      </div>

      {/* Últimas Noticias */}
      <div className='flex flex-col items-center w-full my-8 md:my-10 px-4 sm:px-6 lg:px-10'>
        <h2 className='text-3xl sm:text-4xl font-bold mb-6 sm:mb-10 text-[#49A646]'>ÚLTIMAS NOTICIAS</h2>
        {loading ? (
          <p>Cargando noticias...</p>
        ) : noticias.length > 0 ? (
          <div className='flex flex-wrap justify-center w-full'>
            {noticias.map((noticia) => (
              <Link 
                key={noticia.id}
                to={`/noticia/${noticia.id}`}  
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)] xl:w-[calc(25%-1rem)] m-1 sm:m-2 aparecer flex flex-col border-3 border-[#9BDAF2] rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="h-[200px]">
                  {/* Imagen */}
                  <img 
                    src={noticia.portada || Logo_NeuDeDis} 
                    alt={noticia.descripcionPortada || noticia.titulo}
                    title={noticia.descripcionPortada || ''}
                    className="w-full h-full "
                  />
                </div>
                {/* Contenido */}
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-gray-600 text-sm mb-2">
                    {formatearFecha(noticia.fecha)}
                  </p>
                  <h3 className="text-xl font-bold mb-2 break-words line-clamp-2 text-[#49A646]">
                    {noticia.titulo}
                  </h3>
                          
                  <p className="text-gray-700 line-clamp-3 flex-1 break-words">
                    {noticia.introduccion}
                  </p>
                  <span className="text-[#e25321] font-medium mt-2 inline-block">
                    Leer más →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p>No hay noticias disponibles</p>
        )}
      </div>

      <div className='flex flex-col items-center w-full my-8 md:my-10 px-4 sm:px-6 lg:px-10'>
        <h2 className='text-3xl sm:text-4xl font-bold mb-6 sm:mb-10 mt-12 text-[#49A646]'>¿QUÉ HACEMOS?</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mx-auto'>
          {/* DEPORTE */}
          <div className='bg-white p-6 rounded-xl border-2 border-[#9BDAF2] shadow-md hover:shadow-lg transition-shadow duration-300'>
            <h3 className='text-2xl font-bold text-[#49A646] mb-4'>DEPORTE</h3>
            <p className='text-gray-700'>Promovemos la inclusión social a través de la actividad física y el deporte, entendiendo que estas prácticas favorecen el desarrollo integral, la socialización y la igualdad de oportunidades para las personas con discapacidad.</p>
          </div>
          
          {/* ENTRENAMIENTO */}
          <div className='bg-white p-6 rounded-xl border-2 border-[#9BDAF2] shadow-md hover:shadow-lg transition-shadow duration-300'>
            <h3 className='text-2xl font-bold text-[#49A646] mb-4'>ENTRENAMIENTO</h3>
            <p className='text-gray-700'>Brindamos un espacio sistemático y sostenido para el desarrollo de actividades físicas, deportivas y recreativas, buscando desarrollar al máximo las capacidades de cada beneficiario y fortaleciendo su independencia, autoestima y participación activa en la comunidad.</p>
          </div>
          
          {/* RECREACIÓN */}
          <div className='bg-white p-6 rounded-xl border-2 border-[#9BDAF2] shadow-md hover:shadow-lg transition-shadow duration-300'>
            <h3 className='text-2xl font-bold text-[#49A646] mb-4'>RECREACIÓN</h3>
            <p className='text-gray-700'>Generamos espacios gratuitos de recreación y actividades lúdicas que permiten la integración, el esparcimiento y el disfrute, acompañando a las personas con discapacidad y sus familias en un entorno inclusivo.</p>
          </div>
        </div>
        
        {/* Resumen Institucional */}
        <div className='mt-12 w-full max-w-4xl mx-auto bg-white p-6 rounded-xl border-2 border-[#9BDAF2] shadow-md hover:shadow-lg transition-shadow duration-300'>
          <h3 className='text-2xl font-bold text-[#49A646] mb-4'>NUESTRA VISIÓN</h3>
          <p className='text-gray-700 mb-4'>
            Consideramos la discapacidad desde un enfoque de derechos humanos, promoviendo una sociedad inclusiva que garantice el acceso comunitario a la actividad física, el deporte, la recreación y oportunidades de empleo con apoyo para las personas con discapacidad y su grupo familiar.
          </p>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6'>
            <div>
              <h4 className='font-bold text-lg mb-2 text-[#49A646]'>INCLUSIÓN SOCIAL</h4>
              <p className='text-gray-700'>A través de la actividad física, el deporte y la recreación, trabajamos para lograr la inclusión de las personas con discapacidad en todas las esferas de la vida, defendiendo, promoviendo y afianzando sus derechos y su participación plena en la comunidad.</p>
            </div>
            <div>
              <h4 className='font-bold text-lg mb-2 text-[#49A646]'>INCLUSIÓN LABORAL</h4>
              <p className='text-gray-700'>Impulsamos el empleo con apoyo dentro de la institución, garantizando que las oportunidades laborales se ajusten a las necesidades, aptitudes y capacidades de cada persona, favoreciendo la autonomía, la participación social y su proyecto de vida adulta.</p>
            </div>
          </div>
        </div>
      </div>

      {/* sobre nosotros */}
      <div className='flex flex-col justify-center w-full p-6 sm:p-8 md:p-10 bg-[#9BDAF2] mb-30 min-h-[300px]'>
        <div className='w-full max-w-7xl mx-auto'>
          <h1 className='text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 font-bold text-start aparecer-izq'>¡CONOCENOS!</h1>
          <p className='text-base sm:text-lg md:text-xl mb-6 max-w-3xl text-start aparecer-izq'>SOMOS UNA ONG QUE TRABAJA DESDE 2006 POR LA INCLUSIÓN SOCIAL DE PERSONAS CON DISCAPACIDAD EN LA PROVINCIA DE NEUQUÉN.</p>
          <Link to='/sobreNosotros' className='block w-full sm:w-auto'>
            <p className='p-2 px-4 w-full sm:w-[250px] text-center text-sm sm:text-base font-bold cursor-pointer 
              hover:bg-[#9BDAF2] 
              hover:border-4 
              hover:border-white
              border-white
              border-4 
              transition-colors duration-300 rounded-3xl bg-white aparecer'>
              SOBRE NOSOTROS
            </p>
          </Link>
        </div>
      </div>
      {/* ubicación */}
      <div className='flex flex-col justify-center w-full p-6 sm:p-8 md:p-10 bg-[#9BDAF2] mb-30 min-h-[300px]'>
        <div className='w-full max-w-7xl mx-auto'>
          <h1 className='text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 font-bold text-start aparecer-izq'>¿DÓNDE QUEDA?</h1>
          <p className='text-base sm:text-lg md:text-xl mb-6 max-w-3xl text-start aparecer-izq'>
            NUESTRA ORGANIZACIÓN SE ENCUENTRA EN GDOR. ANAYA 903-1203, Q8302 NEUQUÉN.
            LOS ESPERAMOS CON LAS PUERTAS ABIERTAS PARA QUIENES NECESITAN ACOMPAÑAMIENTO O DESEAN COLABORAR.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto'>
            <div className='w-full sm:w-auto'>
              <Link to='https://maps.app.goo.gl/jCYssu5bvDwTnyuY9' >
                <p className='p-2 px-4 w-full sm:w-[250px] text-center text-sm sm:text-base font-bold cursor-pointer 
                hover:bg-[#9BDAF2] 
                hover:text-black 
                hover:border-4 
                hover:border-white
                border-white
                border-4 
                transition-colors duration-300 rounded-3xl bg-white aparecer'>
                    UBICACIÓN
                </p>
              </Link>
            </div>
            <div>
              <Link to='/' >
                <p className='p-2 px-4 w-full sm:w-[250px] text-center text-sm sm:text-base font-bold cursor-pointer 
                hover:bg-[#9BDAF2] 
                hover:text-black 
                hover:border-4 
                hover:border-white
                border-white
                border-4 
                transition-colors duration-300 rounded-3xl bg-white aparecer'>
                    VIDEO GUÍA
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Cómo ayudar */}
      <div className='flex flex-col w-full p-6 sm:p-8 md:p-10 bg-[#9BDAF2] mb-30'>
        <div className='w-full max-w-7xl mx-auto'>
          <h1 className='text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 font-bold text-start aparecer-izq'>¿CÓMO AYUDO?</h1>
          <div className='w-full'>
            <p className='text-base sm:text-lg md:text-xl mb-4 sm:mb-6 max-w-5xl text-start aparecer-izq '>EN NEUDEDIS TRABAJAMOS CADA DÍA PARA ACOMPAÑAR Y APOYAR A QUIENES MÁS LO NECESITAN. TU COLABORACIÓN NOS PERMITE SEGUIR CREANDO OPORTUNIDADES Y CONSTRUYENDO UN FUTURO MÁS INCLUSIVO.</p>
            <p className='text-base sm:text-lg md:text-xl  mb-2 sm:mb-4 max-w-5xl text-start aparecer-izq'>
            SI QUERÉS SUMARTE, PODÉS HACERLO DE DOS MANERAS:
            </p>
            <ul className='text-sm sm:text-base md:text-lg mb-6 max-w-5xl text-start list-disc pl-5 sm:pl-6 aparecer-izq'>
              <li className='mb-2'>
                <p><strong>DONANDO</strong>, PARA QUE JUNTOS SIGAMOS LLEVANDO ADELANTE NUESTROS PROYECTOS.</p> 
              </li>
              <li className='mb-2'>
                <p><strong>SIENDO VOLUNTARIO</strong>, COMPLETANDO EL FORMULARIO Y CONVIRTIÉNDOTE EN PARTE ACTIVA DE NUESTRA MISIÓN.</p>
              </li>
            </ul>
          </div>
          <div className='flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto'>
            <Link 
              to='/sobreNosotros#contacto'
              onClick={(e) => {
                e.preventDefault();
                // Update the URL and state
                window.history.pushState(
                  { selectedOption: 'VOLUNTARIADO' },
                  '',
                  '/sobreNosotros#contacto'
                );
                // Force a navigation to the same URL with the new state
                window.dispatchEvent(new Event('popstate'));
              }}
              className='w-full sm:w-auto'
            >
              <p className='p-2 px-4 w-full sm:w-[250px] text-center text-sm sm:text-base font-bold cursor-pointer 
                hover:bg-[#9BDAF2] 
                hover:border-4 
                hover:border-white
                border-white
                border-4 
                transition-colors duration-300 rounded-3xl bg-white aparecer'>
                  QUIERO SER VOLUNTARIO
              </p>
            </Link>
            <Link to='/donar' className='w-full sm:w-auto'>
              <p className='p-2 px-4 w-full sm:w-[250px] text-center text-sm sm:text-base font-bold cursor-pointer 
                hover:bg-[#9BDAF2] 
                hover:text-black 
                hover:border-4 
                hover:border-white
                border-white
                border-4 
                transition-colors duration-300 rounded-3xl bg-white aparecer'>
                  QUIERO DONAR
              </p>
            </Link>
          </div>
        </div>
      </div>
      
      
      {/* Sección de Comentarios */}
      <div className='flex flex-col justify-center w-full p-6 sm:p-8 md:p-10 bg-[#9BDAF2] mb-6 min-h-[300px]'>
        <div className='w-full max-w-7xl mx-auto'>
          <h1 className='text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 font-bold text-start aparecer-izq'>COMENTARIOS</h1>
          <p className='text-base sm:text-lg md:text-xl mb-6 max-w-3xl text-start aparecer-izq'>
            PODÉS DEJAR UN COMENTARIO SOBRE NUESTRA ORGANIZACIÓN, PARA ESO HACÉ CLICK EN EL BOTÓN "COMENTAR".
          </p>
          <button 
            onClick={handleComentarClick}
            className='p-2 px-4 w-full sm:w-[250px] text-center text-sm sm:text-base font-bold cursor-pointer 
              hover:bg-[#9BDAF2] 
              hover:text-black 
              hover:border-4 
              hover:border-white
              border-white
              border-4 
              transition-colors duration-300 rounded-3xl bg-white aparecer'>
            COMENTAR
          </button>
          
          {mostrarFormulario && (
            <FormularioComentario
              onClose={() => setMostrarFormulario(false)}
              onSubmit={manejarEnvioComentario}
            />
          )}
        </div>
      </div>
      
      {/* Lista de Comentarios */}
      <div className='py-10 bg-[#F8FAFC]'>
        <div className='container mx-auto px-4'>
          <h2 className='text-4xl font-bold text-center mb-10'>Comentarios Recientes</h2>
          <ListaComentarios />
        </div>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default Inicio;