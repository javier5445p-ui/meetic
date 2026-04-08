import { useState } from "react";
import "./App.css";

import Navbar from "./componentes/Navbar";

import Inicio from "./paginas/Inicio";
import Explorar from "./paginas/Explorar";
import Consejos from "./paginas/Consejos";
import Testimonios from "./paginas/Testimonios";

import Login from "./paginas/Login";
import Registro from "./paginas/Registro";

function App() {
  const [vista, setVista] = useState("home");
  const [chatAbierto, setChatAbierto] = useState(false);

  return (
    <>
      <Navbar setVista={setVista} />

      {/* HOME */}
      {vista === "home" && (
        <>
          <section id="inicio"><Inicio /></section>
          <section id="explorar"><Explorar /></section>
          <section id="consejos"><Consejos /></section>
          <section id="testimonios"><Testimonios /></section>
        </>
      )}

      {/* LOGIN Y REGISTRO (PANTALLAS APARTE) */}
      {vista === "login" && <Login setVista={setVista} />}
      {vista === "registro" && <Registro setVista={setVista} />}

      {/* CHAT FLOTANTE */}
      <div className="chat-float" onClick={() => setChatAbierto(!chatAbierto)}>
        💬
      </div>

      {/* CHAT BOX */}
      {chatAbierto && (
        <div className="chat-box-float">
          <h4>Chat</h4>
          <p><b>María:</b> Hola 😊</p>
          <input placeholder="Escribe..." />
          <button>Enviar</button>
        </div>
      )}
    </>
  );
}

export default App;