// src/components/magicui/rainbow-button.tsx
import { ReactNode } from "react";
import { motion } from "framer-motion";

interface RainbowButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export const RainbowButton = ({ children, className = "", onClick }: RainbowButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 text-black bg-white font-semibold px-5 py-2.5 rounded-full shadow-lg ${className}`}
    >
      {children}
    </motion.button>
  );
};
