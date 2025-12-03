import React from 'react';
import Header from '../componentes/Header';
import Footer from '../componentes/Footer';
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

function Donar() {
  return (
    <div className="bg-gradient-to-b from-white to-[#9BDAF2]/20 min-h-screen bg-fixed ">
      <Header />
      
      <div className="min-h-screen flex flex-col">
        <div className="flex-grow flex flex-col items-center pl-6 pr-6 pb-6 pt-0 mt-[15vh]">
          <div className="w-full max-w-7xl">
            {/* Título con efecto de aparición */}
            <div className="flex justify-center mb-8 sm:mb-12">
              <h1 className="text-4xl font-bold mb-4">
                ¿CÓMO HACER UNA DONACIÓN?
              </h1>
            </div>

            {/* Contenedor de tarjetas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* Tarjeta de Transferencia */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden border-4 border-[#9BDAF2] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="bg-[#49A646] p-4 sm:p-6 text-center">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    <i className="fas fa-exchange-alt mr-2"></i> TRANSFERENCIA BANCARIA
                  </h2>
                </div>
                <div className="p-4 sm:p-6 text-gray-800">
                  <ol className="space-y-4 text-sm sm:text-base">
                    <li className="flex items-start">
                      <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">1</span>
                      <div>
                        <strong>ABRÍ TU APLICACIÓN DEL BANCO</strong>
                        <p className="text-gray-600">(Home Banking, Mercado Pago, etc.)</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">2</span>
                      <div>
                        <strong>BUSCÁ "TRANSFERIR" O "ENVIAR DINERO"</strong>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">3</span>
                      <div>
                        <strong>ELEGÍ CÓMO TRANSFERIR:</strong>
                        <ul className="mt-1 space-y-1">
                          <li className="flex items-center">
                            <span className="font-semibold w-16">ALIAS:</span>
                            <span className="bg-[#E8F5FF] px-2 py-1 rounded">nqn.dep.discapacidad</span>
                          </li>
                          <li className="flex items-center">
                            <span className="font-semibold w-16">CBU:</span>
                            <span className="bg-[#E8F5FF] px-2 py-1 rounded">19100933-55009359737432</span>
                          </li>
                          <li className="flex items-center">
                            <span className="font-semibold w-16">CVU:</span>
                            <span className="bg-[#E8F5FF] px-2 py-1 rounded">0000003100021345277878</span>
                          </li>
                        </ul>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">4</span>
                      <div>
                        <strong>ESCRIBÍ EL MONTO</strong>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">5</span>
                      <div>
                        <strong>REVISÁ LOS DATOS</strong>
                        <p className="text-gray-600">NEU.DE.DIS NEUQUÉN DEPORTE Y DISCAPACIDAD</p>
                        <p className="text-gray-600"><strong>CUIT/CUIL:</strong> 30-71030965-1</p>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">6</span>
                      <div>
                        <strong>CONFIRMÁ LA OPERACIÓN</strong>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">7</span>
                      <div>
                        <strong>GUARDÁ EL COMPROBANTE</strong>
                        <p className="text-gray-600"> SI QUERÉS, PODÉS ENVIARLO POR MAIL A: NEUQUENNEUEDIS@GMAIL.COM</p>
                      </div>
                    </li>
                  </ol>
                </div>
              </div>

              {/* Tarjeta de QR */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl overflow-hidden border-4 border-[#9BDAF2] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="bg-[#49A646] p-4 sm:p-6 text-center">
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    <i className="fas fa-qrcode mr-2"></i> ESCANEAR CÓDIGO QR
                  </h2>
                </div>
                <div className="p-4 sm:p-6 flex flex-col items-center">
                  <div className="w-full">
                    <h3 className="text-lg font-bold mb-3 text-[#49A646]">¿CÓMO USAR EL CÓDIGO QR?</h3>
                    <ol className="space-y-3 text-sm sm:text-base">
                      <li className="flex items-center">
                        <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">1</span>
                        <span>Abrí tu app de pagos (Mercado Pago, billetera virtual, etc.)</span>
                      </li>
                      <li className="flex items-center">
                        <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">2</span>
                        <span>Buscá la opción "Escanear QR"</span>
                      </li>
                      <li className="flex items-center">
                        <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">3</span>
                        <span>Apuntá la cámara al código QR</span>
                      </li>
                      <li className="flex items-center">
                        <span className="bg-[#49A646] text-white font-bold rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 mr-3">4</span>
                        <span>Confirmá el monto y la operación</span>
                      </li>
                    </ol>
                  </div>
                  <div className="mb-6 text-center">
                    <p className="text-gray-700 mb-4">Escaneá este código con tu app de pagos preferida</p>
                    <div className="bg-white p-4 rounded-xl shadow-inner border-2 border-gray-200">
                      <img 
                        src="/assets/qr.png" 
                        alt="Código QR para donar" 
                        className="w-48 h-48 mx-auto" 
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sección de contacto */}
            <div className="mt-8 sm:mt-12 bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border-4 border-[#9BDAF2] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="text-center">
                <h3 className="text-xl sm:text-2xl font-bold text-[#49A646] mb-4">¿NECESITÁS AYUDA?</h3>
                <p className="mb-4">Si tenés alguna duda o necesitás asistencia con tu donación, no dudes en contactarnos:</p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                  <a 
                    href="mailto:neuquenneuedis@gmail.com" 
                    className='p-2 px-4 min-[300px]:w-[300px] flex text-center justify-center items-center text-sm sm:text-base font-bold cursor-pointer 
                    hover:bg-white
                    hover:text-black 
                    hover:border-4 
                    hover:border-[#9BDAF2]
                    border-[#9BDAF2]
                    border-4 
                    transition-colors duration-300 rounded-3xl bg-[#9BDAF2]'
                  >
                    <i className="fas fa-envelope mr-2"> <FaEnvelope size={24}/> </i> 
                    <span>neuquenneuedis@gmail.com</span>
                  </a>
                  <a 
                    href="https://wa.me/5492991234567" 
                    className="p-2 px-4 min-[300px]:w-[300px] flex text-center justify-center items-center text-white text-sm sm:text-base font-bold cursor-pointer
                    hover:bg-white
                    hover:text-[#25D366]
                    hover:border-4 
                    hover:border-[#25D366]
                    border-[#25D366]
                    border-4 
                    transition-colors duration-300 rounded-3xl bg-[#25D366]"
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <i className="fab mr-2"> <FaWhatsapp size={24}/></i> Enviar mensaje
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default Donar;