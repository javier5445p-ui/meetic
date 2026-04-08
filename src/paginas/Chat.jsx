export default function Chat() {
  return (
    <section className="section gray">
      <h2>Chat 💬</h2>

      <div className="chat-box">
        <p><b>María:</b> Hola 😊</p>
        <p><b>Tú:</b> Hola, ¿cómo estás?</p>
        <p><b>María:</b> Bien, ¿y tú?</p>
      </div>

      <input placeholder="Escribe un mensaje..." />
      <button className="btn-main">Enviar</button>
    </section>
  );
}