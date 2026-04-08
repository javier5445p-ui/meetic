export default function Registro() {
  return (
    <div className="auth-container">

      <div className="auth-bg"></div>

      <div className="auth-card">
        <h2>Crear cuenta</h2>

        <input type="text" placeholder="Nombre" />
        <input type="email" placeholder="Correo electrónico" />
        <input type="password" placeholder="Contraseña" />

        <button className="btn-main">Registrarse</button>

        <p className="auth-link">
          ¿Ya tienes cuenta? <span>Inicia sesión</span>
        </p>
      </div>
    </div>
  );
}