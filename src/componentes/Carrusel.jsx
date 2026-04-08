import { useState, useEffect } from "react";

const imagenes = [
  "/img/1.jpg",
  "/img/2.jpg",
  "/img/3.jpg",
];

export default function Carrusel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndex((prev) => (prev + 1) % imagenes.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="carrusel">
      <img src={imagenes[index]} alt="carrusel" />
    </div>
  );
}