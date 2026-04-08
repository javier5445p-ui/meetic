export default function Navbar({ setVista }) {
  return (
    <nav className="navbar">
      <h2 className="logo" onClick={() => setVista("home")}>
        meetic
      </h2>

      <div className="menu">
        <span onClick={() => setVista("home")}>Inicio</span>
        <span onClick={() => setVista("home")}>Explorar</span>
        <span onClick={() => setVista("home")}>Consejos</span>
        <span onClick={() => setVista("home")}>Testimonios</span>
      </div>

      <div className="acciones">
        <button className="btn-outline" onClick={() => setVista("login")}>
          Iniciar sesión
        </button>

        <button className="btn-main" onClick={() => setVista("registro")}>
          Registrarse
        </button>
      </div>
    </nav>
  );
}