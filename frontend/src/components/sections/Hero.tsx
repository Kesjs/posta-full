import { motion } from 'framer-motion';
import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text";
import { ArrowRightIcon, PlayIcon, ArrowDownIcon } from '@heroicons/react/24/outline';
import { LightRays } from '@/components/ui/light-rays';

const scrollIndicatorVariants = {
  animate: { 
    scale: 1.1 as any,
    y: 10 as any,
    transition: { 
      duration: 1.5, 
      repeat: Infinity as number, 
      ease: 'easeInOut' as const,
      repeatType: 'reverse' as const
    } 
  },
} as const;

const Hero = () => {
  return (
    <section className="relative pt-32 pb-0 sm:pt-40 lg:pt-48 overflow-hidden bg-black">
      <div className="absolute inset-0 -z-10">
        <LightRays
          rayOrigins={8}
          mouseInfluence={0.3}
          pulseSpeed={0.8}
          baseOpacity={0.15}
          falloff={0.7}
          color="rgba(100, 200, 255, 0.6)"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Animated blobs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-40 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>

        <div className="max-w-4xl mx-auto text-center relative">
          {/* Badge nouveau */}
          <motion.div 
            className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-400 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <AnimatedShinyText>
              <span className="text-white"> Nouveau : Génération de contenu par IA</span>
            </AnimatedShinyText>          
          </motion.div>

          {/* Titre principal */}
          <motion.h1
            className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="block font-extrabold text-6xl">
              <motion.span
                className="text-white"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
              >
Tout votre contenu, un seul hub intelligent              </motion.span>
            </span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p 
            className="mt-8 text-xl text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
Générez, planifiez et publiez tous vos contenus sans quitter votre tableau de bord unique.  </motion.p>

          {/* CTA */}
          <motion.div 
            className="mt-10 mb-24 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <a
              href="#"
              className="relative group inline-flex items-center justify-center rounded-lg px-8 py-4 text-base font-semibold text-white shadow-lg overflow-hidden"
            >
              <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 animate-[spin_6s_linear_infinite]"></span>
              <span className="absolute inset-[2px] rounded-lg bg-gray-900"></span>
              <span className="relative flex items-center">
                Commencez gratuitement
                <ArrowRightIcon className="ml-2 -mr-1 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            </a>

            <a
              href="#demo"
              className="group inline-flex items-center justify-center rounded-lg bg-gray-800/50 px-6 py-3.5 text-base font-medium text-gray-200 ring-1 ring-inset ring-gray-700 hover:bg-gray-800 hover:ring-emerald-500/30 transition-colors"
            >
              <PlayIcon className="mr-2 h-5 w-5 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
              Voir une démo
            </a>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="flex justify-center mt-12"
            animate="animate"
            variants={scrollIndicatorVariants}
          >
            <a href="#Explore" aria-label="Faites défiler pour voir les fonctionnalités">
              <ArrowDownIcon className="h-8 w-8 text-emerald-400" />
            </a>
          </motion.div>
        </div>

        {/* Screenshot / illustration */}
        <motion.div 
          className="mt-20 sm:mt-24 relative z-10"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative mx-auto max-w-6xl rounded-2xl overflow-hidden border border-gray-800/50 bg-gradient-to-br from-gray-900/80 to-gray-900/50 backdrop-blur-sm shadow-2xl">
            {/* Ici tu peux mettre ton screenshot ou mockup */}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
