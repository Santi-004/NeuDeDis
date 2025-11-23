import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import img1 from "../assets/Imagenes/carousel/imagen1.jpg";
import img2 from "../assets/Imagenes/carousel/imagen2.jpg";
import img3 from "../assets/Imagenes/carousel/imagen3.jpg";

const images = [img1, img2, img3];

function Carousel() {
  const [current, setCurrent] = useState(0);
  const length = images.length;

  // Avanza automáticamente cada 4 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => {
    setCurrent(current === length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? length - 1 : current - 1);
  };

  return (
    <div className="relative w-full mt-[10vh] h-[55vh] overflow-hidden">
      {/* Imágenes */}
      <div
        className="flex transition-transform ease-out duration-700"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index}`}
            className="w-full h-[100vh] object-cover flex-shrink-0"
          />
        ))}
      </div>

      {/* Flechas */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-5 -translate-y-1/2 text-white rounded-full cursor-pointer"
      >
        <FaArrowLeft size={40} className="animacion-escala transition-transform transition-opacity duration-300 hover:bg-black rounded-full p-1"/>
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-5 -translate-y-1/2 text-white rounded-full cursor-pointer"
      >
        <FaArrowRight size={40} className="animacion-escala transition-transform transition-opacity duration-300 hover:bg-black rounded-full p-1"/>
      </button>

      {/* Indicadores */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-3">
        {images.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrent(i)}
            className={`cursor-pointer w-3 h-3 rounded-full transition-all ${
              current === i ? "bg-white" : "bg-gray-400"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
}

export default Carousel;