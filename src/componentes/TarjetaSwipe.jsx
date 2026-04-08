
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function TarjetaSwipe({ perfil, alDeslizar }) {
  const x = useMotionValue(0);
  const rotacion = useTransform(x, [-200, 200], [-15, 15]);

  const manejarFin = () => {
    if (x.get() > 100) {
      alDeslizar("like");
    } else if (x.get() < -100) {
      alDeslizar("nope");
    }
  };

  return (
    <motion.div
      className="swipe-card"
      drag="x"
      style={{ x, rotate: rotacion }}
      onDragEnd={manejarFin}
    >
      <img src={perfil.img} />
      <h3>{perfil.nombre}</h3>
      <p>{perfil.desc}</p>
    </motion.div>
  );
}