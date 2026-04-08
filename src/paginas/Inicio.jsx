import Carrusel from "../componentes/Carrusel";

export default function Inicio({ setVista }) {
  return (
    <section className="hero">
      <div>
        <h1>Encuentra el amor 💘</h1>
        <p>Conecta con personas reales</p>

        <button className="btn-main" onClick={() => setVista("registro")}>
          Empezar ahora
        </button>
      </div>

      <Carrusel />
    </section>
  );
}