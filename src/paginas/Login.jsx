export default function Login({ setVista }) {
  return (
    <div className="auth-container">
      <div className="auth-bg"></div>

      <div className="auth-card">
        <h2>Iniciar sesión</h2>

        <input placeholder="Correo" />
        <input placeholder="Contraseña" />

        <button className="btn-main">Entrar</button>

        <p onClick={() => setVista("registro")}>
          ¿No tienes cuenta? Regístrate
        </p>
      </div>
    </div>
  );
}