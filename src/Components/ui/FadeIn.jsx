import { motion, useReducedMotion } from "framer-motion";

export default function FadeIn({ children, className = "", delay = 0, eager = false }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion || eager) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -32px 0px" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
