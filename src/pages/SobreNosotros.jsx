import React, { useState, useRef, useEffect } from 'react';
import Header from '../componentes/Header';
import Footer from '../componentes/Footer';
import { FaArrowRight, FaFilePdf, FaBullseye, FaHistory, FaUserTie, FaFileAlt, FaEnvelope, FaPhone, FaUser } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

// Array de miembros
const miembros = [
  { id: 1, nombre: 'ELIANA PAOLA BELTRAN', cargo: 'Presidenta', descripcion: 'Designada en la Asamblea Ordinaria.', imagen: '/assets/eliana.png' },
  { id: 2, nombre: 'GERMAN ESTEBAN CIALZETA', cargo: 'Vicepresidente', descripcion: 'Miembro de la comisión directiva.', imagen: '/assets/german.png' },
  { id: 3, nombre: 'NADIA EUGENIA BELLOTTI', cargo: 'Secretaria', descripcion: 'Responsable de la gestión documental y administrativa de la asociación.', imagen: '/assets/nadia.png' },
  { id: 4, nombre: 'MARIANA NOEMI IGLESIAS', cargo: 'Tesorera', descripcion: 'Encargada del balance económico y financiero.', imagen: '/assets/mariana.png' },
  { id: 5, nombre: 'ANDREA VIVIANA DUCA', cargo: '1° VOCAL TITULAR', descripcion: 'Miembro de la comisión directiva encargado de apoyar y supervisar las decisiones de la organización.', imagen: '/assets/andrea.png' },
  { id: 6, nombre: 'MARIA DELIA STEVEN', cargo: '2° VOCAL TITULAR', descripcion: 'Miembro de la comisión directiva encargado de apoyar y supervisar las decisiones de la organización.', imagen: '/assets/maria.png' },
  { id: 7, nombre: 'LAUTARO EZEQUIEL AGUILAR TRECANA', cargo: '3° VOCAL TITULAR', descripcion: 'Miembro de la comisión directiva encargado de apoyar y supervisar las decisiones de la organización.', imagen: '/assets/lautaro.png' },
  { id: 8, nombre: 'SONIA CARLA RODRIGUEZ', cargo: '1° VOCAL SUPLENTE', descripcion: 'Miembro de la comisión directiva encargado de apoyar y supervisar las decisiones de la organización.', imagen: '/assets/sonia.png' },
  { id: 9, nombre: 'ANGELICA  FABIANA LAVAGNINO', cargo: '2° VOCAL SUPLENTE', descripcion: 'Miembro de la comisión directiva encargado de apoyar y supervisar las decisiones de la organización.', imagen: '/assets/angelica.png' },
  { id: 10, nombre: 'ALEJANDRA CARMONA', cargo: '3° VOCAL SUPLENTE', descripcion: 'Miembro de la comisión directiva encargado de apoyar y supervisar las decisiones de la organización.', imagen: '/assets/alejandra.png' },
];

// Array de documentos institucionales
const documentosInstitucionales = [
  { nombre: 'ESTATUTO', archivo: '/assets/archivos/Estatuto%20NEUDEDIS0001.pdf' },
];

// Componente SobreNosotros
function SobreNosotros() {
  const [seccionActiva, setSeccionActiva] = useState('mision');
  const [seleccionado, setSeleccionado] = useState(miembros[0]);
  const form = useRef();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: ''
  });
  
  // Array de asuntos
  const asuntos = [
    'VOLUNTARIADO',
    'SOLICITAR ASISTENCIA',
    'DONACIONES',
    'INFORMACIÓN GENERAL',
    'PARTICIPAR EN PROGRAMAS O TALLERES',
    'COLABORACIONES',
    'CONSULTAS SOBRE EVENTOS',
    'PRESENTACIÓN DE PROYECTOS',
    'QUEJAS O SUGERENCIAS',
    'PRENSA O DIFUSIÓN'
  ];
  const [formEnviado, setFormEnviado] = useState(false);

  // Handle navigation with hash and pre-selected option
  useEffect(() => {
    // Function to handle the hash change and state update
    const handleNavigation = () => {
      const hash = window.location.hash;
      if (hash === '#contacto') {
        // Set the active section to 'contacto'
        setSeccionActiva('contacto');
        
        // Get the current state from history
        const currentState = window.history.state;
        
        // If we have a selectedOption in the state, update the form
        if (currentState && currentState.selectedOption) {
          setFormData(prev => ({
            ...prev,
            asunto: currentState.selectedOption
          }));
        } else if (window.location.search.includes('voluntario')) {
          // Fallback for direct URL access with query parameter
          setFormData(prev => ({
            ...prev,
            asunto: 'VOLUNTARIADO'
          }));
        }
      }
    };

    // Initial check
    handleNavigation();

    // Listen for popstate events (back/forward navigation)
    window.addEventListener('popstate', handleNavigation);
    
    // Clean up the event listener
    return () => {
      window.removeEventListener('popstate', handleNavigation);
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    emailjs.sendForm(
      'service_rv0h8ye', // Tu Service ID
      'template_4uix4ff', // Template ID
      form.current,
      'x3qWua-SrBkJEcYF1' // Public Key actualizada
    )
    .then((result) => {
      console.log('Correo enviado!', result.text);
      setFormEnviado(true);
      // Limpiar el formulario
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        asunto: '',
        mensaje: ''
      });
      // Ocultar el mensaje de éxito después de 5 segundos
      setTimeout(() => setFormEnviado(false), 5000);
    }, (error) => {
      console.error('Error al enviar:', error.text);
      alert('Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.');
    });
  };
  
  const handleTextAreaChange = (e) => {
    const { name, value } = e.target;
    if (name === 'mensaje' && value.length > 500) return;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const separarNombreApellido = (nombreCompleto) => {
    const partes = nombreCompleto.split(' '); // Separa el nombre completo en partes
    const nombre = partes.slice(0, -1).join(' '); // Une todas las partes excepto la última
    const apellido = partes[partes.length - 1]; // Obtiene la última parte
    return { nombre, apellido };
  };

  const { nombre, apellido } = separarNombreApellido(seleccionado.nombre);

  const renderSeccion = () => {
    switch(seccionActiva) {
      case 'mision':
        return (
          <div className="space-y-6 uppercase">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-[#49A646] mb-4">Misión</h3>
              <p className="text-gray-700 leading-relaxed flex flex-col">
                <span className='mb-2'>La misión de Neu.De.Dis. es promover una sociedad inclusiva desde un enfoque de derechos humanos, brindando un espacio comunitario donde las personas con discapacidad y sus familias
                   accedan de manera gratuita al deporte, la recreación y la actividad física. Como asociación civil sin fines de lucro, trabajamos para defender, afianzar y visibilizar los derechos de las
                  personas con discapacidad, ofreciendo oportunidades que favorezcan su participación plena en la vida comunitaria.
                </span>
                <span>
                  Nos comprometemos a desarrollar al máximo las capacidades de cada beneficiario, entendiendo que la actividad física, el deporte y la recreación son herramientas fundamentales para la
                  inclusión en todas las esferas de la vida. A través de prácticas deportivas socializadoras e inclusivas, buscamos promover la autonomía, el bienestar y la igualdad de oportunidades, consolidando un espacio donde la diversidad sea reconocida, valorada y acompañada.
                </span>
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-[#49A646] mb-4">Objetivos</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <FaArrowRight className="text-[#49A646] mt-1 mr-2 flex-shrink-0" />
                  <span>Contribuir a la visualización de la actividad física y deportiva como una opción válida para el mejoramiento integral de las personas con discapacidad.</span>
                </li>
                <li className="flex items-start">
                  <FaArrowRight className="text-[#49A646] mt-1 mr-2 flex-shrink-0" />
                  <span>Favorecer el acceso a las actividades físicas, a través de la recreación y el deporte, favoreciendo la inclusión social y la igualdad de oportunidades, para los niños, adolescentes y adultos con discapacidad y su grupo familiar.</span>
                </li>
                <li className="flex items-start">
                  <FaArrowRight className="text-[#49A646] mt-1 mr-2 flex-shrink-0" />
                  <span>Contribuir al mejoramiento sustancial de la calidad de vida, independencia, autoestima de las personas con discapacidad y sus familias.</span>
                </li>
                <li className="flex items-start">
                  <FaArrowRight className="text-[#49A646] mt-1 mr-2 flex-shrink-0" />
                  <span>Incrementar la infraestructura accesible de la sede y sus ingresos.</span>
                </li>
                <li className="flex items-start">
                  <FaArrowRight className="text-[#49A646] mt-1 mr-2 flex-shrink-0" />
                  <span>Difundir los derechos de las personas con discapacidad.</span>
                </li>
                <li className="flex items-start">
                  <FaArrowRight className="text-[#49A646] mt-1 mr-2 flex-shrink-0" />
                  <span>Brindar a las personas con discapacidad la posibilidad del empleo con apoyo dentro de la institución.</span>
                </li>
              </ul>
            </div>
          </div>
        );
      
      case 'historia':
        return (
          <div className="bg-white p-6 rounded-xl shadow-md space-y-6 uppercase">
            <h3 className="text-2xl font-bold text-[#49A646] mb-4">Nuestra Historia</h3>
            <div className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Neu.De.Dis. es una Asociación de la Sociedad Civil sin fines de lucro, en la que se brinda a un sector social un espacio gratuito para el desarrollo de actividades físicas, deportivas
                y recreativas en forma sistemática y sostenida desde marzo a diciembre. La institución nace así como respuesta comunitaria y solidaria, buscando ofrecer oportunidades reales para la inclusión 
                social a través del deporte y la recreación.
              </p>
              <p className="text-gray-700 leading-relaxed">
               Al advertir que no existía la igualdad de oportunidades en la vida comunitaria y se vulneraba, entre otros derechos, el acceso a las actividades deportivas y recreativas. 
               Así, con el propósito de alcanzar el bien común mediante la defensa, promoción y afianzamiento de los derechos de las personas con discapacidad y el acceso gratuito a la actividad física,
                el deporte y la recreación, comienza a dirigir sus acciones, sin fines de lucro, con el deseo de fortalecer y reafirmar el propósito de consolidar estrechos vínculos de solidaridad y compromiso. 
              </p>
              <p className="text-gray-700 leading-relaxed">
               Entendiendo que sea cual sea su condición física, intelectual o sensorial, todas las personas tienen derecho a vivir y desarrollarse plenamente dentro de la sociedad, donde la igualdad de derechos es una parte intrínseca de la igualdad de oportunidades.

              </p>
              <p className="text-gray-700 leading-relaxed">
               Desde entonces se busca permanentemente desarrollar al máximo las capacidades de cada uno de los beneficiarios de la asociación, entendiendo que a través de la actividad física, el deporte y la recreación se puede lograr la inclusión de las personas con discapacidad en todas las esferas de la vida.

              </p>
              <p className="text-gray-700 leading-relaxed">
                Neu.De.Dis. entiende a las prácticas deportivas socializadoras como las relacionadas con la práctica de actividades físicas y/o deportivas que tengan en cuenta los siguientes aspectos:
                  <ul className='list-disc pl-6'>
                    <li>Práctica deportiva flexible, abierta y adecuada a los grupos y su idiosincrasia.</li>
                    <li>Visualización del deporte como herramienta de socialización e inclusión.</li>
                    <li>Consideración de la competencia como un elemento motivador en la estructura de los juegos deportivos, pero en función del juego por el juego mismo.</li>
                  </ul>

              </p>
              <div className="bg-[#9BDAF2]/20 p-4 rounded-lg border-l-4 border-[#49A646]">
                <p className="italic text-gray-700">
                  "Mucha gente pequeña, en lugares pequeños, haciendo cosas pequeñas, pueden cambiar el mundo."
                </p>
              </div>
            </div>
          </div>
        );
      
      case 'autoridades':
        return (
          <div className="space-y-8 uppercase">
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold text-[#49A646] mb-6">Nuestro Equipo Directivo</h3>
              
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <img
                    src={seleccionado.imagen}
                    alt={seleccionado.nombre}
                    className="w-32 h-32 rounded-full border-4 border-[#49A646]"
                  />
                  <div className="text-left mt-4 md:mt-0">
                    <h4 className="text-xl font-bold text-gray-800">{nombre} {apellido}</h4>
                    <p className="text-[#49A646] font-medium">{seleccionado.cargo}</p>
                    <p className="text-gray-600 mt-2">{seleccionado.descripcion}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Conoce a todo el equipo</h4>
                <div className="flex items-center gap-4 w-full overflow-x-auto pb-4 items-start pt-2">
                  {miembros.map((miembro) => {
                    const { nombre, apellido } = separarNombreApellido(miembro.nombre);
                    return (
                      <button
                        key={miembro.id}
                        onClick={() => setSeleccionado(miembro)}
                        className={`flex flex-col items-center transition-all min-w-[100px] ${
                          seleccionado.id === miembro.id ? 'opacity-100 scale-105' : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={miembro.imagen}
                          alt={miembro.nombre}
                          className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-[#49A646]"
                        />
                        <span className="text-xs md:text-sm mt-2 text-center font-medium text-gray-700">{nombre}</span>
                        <span className="text-xs text-center text-gray-600">{apellido}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'documentos':
        return (
          <div className="bg-white p-6 rounded-xl shadow-md uppercase">
            <h3 className="text-2xl font-bold text-[#49A646] mb-6">Documentos Institucionales</h3>
            <p className="text-gray-600 mb-6">
              Aquí podrás encontrar los documentos oficiales de nuestra organización. Haciendo clic en cada uno podrás descargarlos.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {documentosInstitucionales.map((doc, index) => (
                <a 
                  key={index} 
                  href={doc.archivo} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center p-4 border-2 border-[#9BDAF2] rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="bg-[#49A646]/10 p-3 rounded-full mr-4">
                    <FaFilePdf className="text-[#49A646] text-xl" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">{doc.nombre}</h4>
                    <p className="text-sm text-gray-500">PDF • {Math.floor(Math.random() * 5) + 1} MB</p>
                  </div>
                </a>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 border-l-4 border-[#49A646] rounded">
              <p className="text-gray-600">
                <strong>Nota:</strong> Para visualizar los documentos necesitarás tener instalado un lector de PDF como Adobe Acrobat Reader.
              </p>
            </div>
          </div>
        );

      case 'contacto':
        return (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-md border-4 border-[#9BDAF2]">
              <h3 className="text-2xl font-bold text-[#49A646] mb-6 uppercase">Contáctanos</h3>
              
              {formEnviado ? (
                <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-6">
                  <p className="text-green-700 font-medium">¡Mensaje enviado con éxito!</p>
                  <p className="text-green-600 text-sm mt-1">Nos pondremos en contacto contigo a la brevedad.</p>
                </div>
              ) : (
                <p className="text-gray-600 mb-6">
                  Completa el siguiente formulario y nos pondremos en contacto contigo a la brevedad.
                </p>
              )}

              <form ref={form} onSubmit={handleSubmit} className="space-y-4">
                {/* NOMBRE Y APELLIDO */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaUser className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    placeholder="NOMBRE Y APELLIDO"
                    className="w-full pl-10 pr-4 py-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* EMAIL */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaEnvelope className="text-gray-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="EMAIL"
                      className="w-full pl-10 pr-4 py-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
                      required
                    />
                  </div>

                  {/* TELÉFONO */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaPhone className="text-gray-400" />
                    </div>
                    <input
                      type="tel"
                      name="telefono"
                      value={formData.telefono}
                      onChange={handleInputChange}
                      placeholder="TELÉFONO (OPCIONAL)"
                      className="w-full pl-10 pr-4 py-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 uppercase"
                      style={{ textTransform: 'uppercase' }}
                    />
                  </div>
                </div>

                {/* ASUNTO */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FaFileAlt className="text-gray-400" />
                  </div>
                  <select
                    name="asunto"
                    value={formData.asunto}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 appearance-none bg-white uppercase"
                    required
                    style={{ textTransform: 'uppercase' }}
                  >
                    <option value="">SELECCIONE UN ASUNTO</option>
                    {asuntos.map((asunto, index) => (
                      <option key={index} value={asunto}>
                        {asunto}
                      </option>
                    ))}
                  </select>
                </div>

                {/* MENSAJE */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-sm font-medium text-gray-700 uppercase">MENSAJE</label>
                    <span className="text-xs text-gray-500">
                      {formData.mensaje.length}/500 CARACTERES
                    </span>
                  </div>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleTextAreaChange}
                    placeholder="ESCRIBE TU MENSAJE AQUÍ..."
                    rows="4"
                    maxLength={500}
                    className="w-full px-4 py-2 border-2 border-[#9BDAF2] rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300"
                    required
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    className="w-full bg-[#49A646] text-white py-2 px-6 rounded-lg font-medium hover:bg-[#3e8a3c] transition-colors focus:outline-none focus:ring-2 focus:ring-[#49A646] focus:ring-opacity-50"
                  >
                    Enviar Mensaje
                  </button>
                </div>
              </form>

              <div className="mt-8 border-t border-gray-200 pt-6">
                <h4 className="font-semibold text-gray-800 mb-3">Otras formas de contacto</h4>
                <div className="space-y-2">
                  <p className="flex items-center text-gray-600">
                    <FaEnvelope className="mr-2 text-[#49A646]" />
                    <span className='lowercase'>neuquenneudedis@gmail.com</span>
                  </p>
                  <p className="flex items-center text-gray-600">
                    <FaPhone className="mr-2 text-[#49A646]" />
                    <span>+54 299 </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-[#9BDAF2]/20 mt-[15vh] uppercase">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* Encabezado */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#49A646] mb-4">Sobre Nosotros</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conocé más sobre nuestra misión, historia y el equipo que hace posible nuestro trabajo diario.
          </p>
        </div>
        
        {/* Navegación */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button 
            onClick={() => setSeccionActiva('mision')}
            className="p-2 px-4 min-[250px]:w-[250px] flex text-center justify-center items-center text-white text-sm sm:text-base font-bold cursor-pointer
                  hover:bg-white
                  hover:text-[#49A646]
                  hover:border-4 
                  hover:border-[#49A646]
                  border-[#49A646]
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-[#49A646]"
          >
            <FaBullseye className="mr-2" />
            MISIÓN Y OBJETIVOS
          </button>
          
          <button 
            onClick={() => setSeccionActiva('historia')}
            className="p-2 px-4 min-[250px]:w-[250px] flex text-center justify-center items-center text-white text-sm sm:text-base font-bold cursor-pointer
                  hover:bg-white
                  hover:text-[#49A646]
                  hover:border-4 
                  hover:border-[#49A646]
                  border-[#49A646]
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-[#49A646]"
          >
            <FaHistory className="mr-2" />
            NUESTRA HISTORIA
          </button>
          
          <button 
            onClick={() => setSeccionActiva('autoridades')}
            className="p-2 px-4 min-[250px]:w-[250px] flex text-center justify-center items-center text-white text-sm sm:text-base font-bold cursor-pointer
                  hover:bg-white
                  hover:text-[#49A646]
                  hover:border-4 
                  hover:border-[#49A646]
                  border-[#49A646]
                  border-4 
                  transition-colors duration-300 rounded-3xl bg-[#49A646]"
          >
            <FaUserTie className="mr-2" />
            AUTORIDADES
          </button>
          
          <button 
            onClick={() => setSeccionActiva('documentos')}
            className="p-2 px-4 min-[250px]:w-[250px] flex text-center justify-center items-center text-white text-sm sm:text-base font-bold cursor-pointer
                    hover:bg-white
                    hover:text-[#49A646]
                    hover:border-4 
                    hover:border-[#49A646]
                    border-[#49A646]
                    border-4 
                    transition-colors duration-300 rounded-3xl bg-[#49A646]"
          >
            <FaFileAlt className="mr-2" />
            DOCUMENTOS
          </button>
          
          <button 
            onClick={() => setSeccionActiva('contacto')}
            className="p-2 px-4 min-[250px]:w-[250px] flex text-center justify-center items-center text-white text-sm sm:text-base font-bold cursor-pointer
                    hover:bg-white
                    hover:text-[#49A646]
                    hover:border-4 
                    hover:border-[#49A646]
                    border-[#49A646]
                    border-4 
                    transition-colors duration-300 rounded-3xl bg-[#49A646]"
          >
            <FaEnvelope className="mr-2" />
            CONTACTO
          </button>
        </div>
        
        {/* Contenido de la sección */}
        <div className="mb-16">
          {renderSeccion()}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default SobreNosotros;
