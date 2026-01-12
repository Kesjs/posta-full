import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { RainbowButton } from "../magicui/rainbow-button";

const Logo = "/images/logo-posta.png";

interface NavbarProps {
  isScrolled: boolean;
}

export default function Navbar({ isScrolled }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showFeatures, setShowFeatures] = useState(false);

  return (
    <nav
    className={`fixed top-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[80%] 
      h-16 rounded-3xl z-50 transition-all duration-300
      backdrop-blur-lg shadow-xl border border-white/10
      ${isScrolled ? "bg-gray-900/95" : "bg-gray-900/100"}`}
  >
  
      <div className="flex items-center justify-between px-6 h-full">
        {/* Logo */}
        <a href="/" className="flex items-center h-full space-x-2">
          <img
            src={Logo}
            alt="Posta"
            className="h-12 md:h-14 w-auto object-contain"
          />
          <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-green-600 bg-clip-text text-transparent">
            Posta
          </span>
        </a>

        {/* Desktop Center Nav */}
        <div className="hidden md:flex flex-1 justify-center space-x-8 relative">
          <motion.a
            href="#explore"
            className="text-white hover:text-green-400 transition-colors duration-300 text-base font-medium"
            whileHover={{ scale: 1.05 }}
          >
            Explore
          </motion.a>

          {/* Features Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShowFeatures(true)}
            onMouseLeave={() => setShowFeatures(false)}
          >
            <button className="flex items-center text-white hover:text-green-400 transition-colors duration-300 text-base font-medium gap-1">
              Features <ChevronDown className="h-4 w-4" />
            </button>

            <AnimatePresence>
              {showFeatures && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-10 left-1/2 -translate-x-1/2 w-48 bg-gray-900/95 border border-gray-700 rounded-2xl shadow-lg py-2"
                >
                  <a
                    href="#features-main"
                    className="block px-4 py-2 text-white hover:bg-gray-800 transition-colors"
                  >
                    Fonctionnalités principales
                  </a>
                  <a
                    href="#features-ai"
                    className="flex items-center justify-between px-4 py-2 text-white hover:bg-gray-800 transition-colors"
                  >
                    IA avancée
                    <span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-400 rounded-full">
                    New
                    </span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.a
            href="#pricing"
            className="text-white hover:text-green-400 transition-colors duration-300 text-base font-medium"
            whileHover={{ scale: 1.05 }}
          >
            Pricing
          </motion.a>
          <motion.a
            href="#resources"
            className="text-white hover:text-green-400 transition-colors duration-300 text-base font-medium"
            whileHover={{ scale: 1.05 }}
          >
            Resources
          </motion.a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-4">
          <a
            href="#connexion"
            className="text-white px-6 py-2 rounded-xl border border-white/20 hover:text-green-400 transition-all duration-300"
          >
            Connexion
          </a>
          <a href="#essai">
            <RainbowButton className="px-6 py-2 font-semibold transition-all duration-300 hover:scale-105">
              Essai Gratuit
            </RainbowButton>
          </a>
        </div>

        {/* Burger Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="md:hidden flex flex-col space-y-1 pb-6 pt-4 bg-gray-900/95 backdrop-blur-xl border-t border-white/10 rounded-2xl mx-4"
          >
            {/* Links */}
            <div className="flex flex-col items-stretch w-full">
              <motion.a
                href="#explore"
                className="block text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors text-lg font-medium"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0 }}
              >
                Explore
              </motion.a>

              {/* Dropdown Features Mobile */}
              <div className="relative w-full">
                <button
                  onClick={() => setShowFeatures(!showFeatures)}
                  className="flex justify-between items-center w-full text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors text-lg font-medium"
                >
                  Features <ChevronDown className="h-4 w-4" />
                </button>
                <AnimatePresence>
                  {showFeatures && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col w-full bg-gray-900 rounded-b-2xl border-t border-gray-700"
                    >
                      <a
                        href="#features-main"
                        className="block px-6 py-2 text-white hover:bg-gray-800 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        Fonctionnalités principales
                      </a>
                      <a
                        href="#features-ai"
                        className="flex justify-between px-6 py-2 text-white hover:bg-gray-800 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        IA avancée
                        <span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-400 rounded-full">
                          ✨ New
                        </span>
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.a
                href="#pricing"
                className="block text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors text-lg font-medium"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                Pricing
              </motion.a>
              <motion.a
                href="#resources"
                className="block text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors text-lg font-medium"
                onClick={() => setIsOpen(false)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Resources
              </motion.a>
            </div>

            {/* CTA Mobile */}
            <div className="flex flex-col items-stretch gap-3 w-full px-6 pt-4">
              <a
                href="#connexion"
                onClick={() => setIsOpen(false)}
                className="text-white px-6 py-3 w-full text-center rounded-xl border border-white/20 hover:text-green-400 transition-all duration-300"
              >
                Connexion
              </a>
              <RainbowButton
                className="px-6 py-3 w-full font-semibold transition-all duration-300 hover:scale-105"
                onClick={() => setIsOpen(false)}
              >
                Essai Gratuit
              </RainbowButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
