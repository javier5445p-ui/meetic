import { motion } from "framer-motion";

export default function Consejos() {
  return (
    <section id="consejos" className="section gray">
      <h2>Consejos para ligar</h2>

      <div className="grid">
        <motion.div
          className="card"
          whileHover={{ scale: 1.05 }}
        >
          Sé tú mismo 😌
        </motion.div>

        <motion.div
          className="card"
          whileHover={{ scale: 1.05 }}
        >
          Escucha activamente 👂
        </motion.div>

        <motion.div
          className="card"
          whileHover={{ scale: 1.05 }}
        >
          Ten confianza 💪
        </motion.div>
      </div>
    </section>
  );
}