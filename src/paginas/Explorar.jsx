import { useState } from "react";
import Tarjeta from "../componentes/Tarjeta";

const perfiles = [
  { nombre: "María", edad: 25, img: "/img/1.jpg" },
  { nombre: "Lucía", edad: 23, img: "/img/2.jpg" },
  { nombre: "Sofía", edad: 27, img: "/img/3.jpg" }
];

export default function Explorar() {
  const [index, setIndex] = useState(0);

  const siguiente = () => {
    setIndex((prev) => (prev + 1) % perfiles.length);
  };

  return (
    <section className="section">
      <h2>Explorar 🔥</h2>

      <Tarjeta {...perfiles[index]} imagen={perfiles[index].img} />

      <div>
        <button className="btn-no" onClick={siguiente}>❌</button>
        <button className="btn-like" onClick={siguiente}>❤️</button>
      </div>
    </section>
  );
}