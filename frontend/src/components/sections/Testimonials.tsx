import { motion } from 'framer-motion';
import { StarIcon } from '@heroicons/react/20/solid';
import { ClientLogo } from '../ui/ClientLogo';
import { ArrowRightIcon, PlayIcon, SparklesIcon } from '@heroicons/react/24/outline';

const testimonials = [
  {
    id: 1,
    name: 'Sophie Martin',
    role: 'Responsable Marketing Digital',
    company: 'La Belle Équipe',
    imageSrc: 'https://randomuser.me/api/portraits/women/43.jpg',
    content:
      "Posta a révolutionné notre façon de gérer nos réseaux sociaux. L'interface est intuitive et les fonctionnalités d'automatisation nous font gagner des heures chaque semaine. Notre engagement a augmenté de 75% depuis que nous utilisons la plateforme.",
    rating: 5,
  },
  {
    id: 2,
    name: 'Thomas Dubois',
    role: 'Fondateur',
    company: 'TechStart',
    imageSrc: 'https://randomuser.me/api/portraits/men/32.jpg',
    content:
      "En tant que startup, nous avions besoin d'une solution complète sans nous ruiner. Posta offre le parfait équilibre entre fonctionnalités et prix. Le support client est réactif et l'outil évolue constamment avec de nouvelles fonctionnalités.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Amélie Leroy',
    role: 'Responsable Communication',
    company: 'Bien-être & Co',
    imageSrc: 'https://randomuser.me/api/portraits/women/68.jpg',
    content:
      "La planification de contenu n'a jamais été aussi simple. J'apprécie particulièrement les suggestions d'IA qui nous aident à optimiser nos publications. L'analyse des performances est complète et nous permet de prendre des décisions éclairées.",
    rating: 4,
  },
  {
    id: 4,
    name: 'Nicolas Bernard',
    role: 'Directeur Marketing',
    company: 'Aventure Outdoor',
    imageSrc: 'https://randomuser.me/api/portraits/men/75.jpg',
    content:
      "Nous utilisons Posta pour gérer les comptes de plusieurs de nos clients. La fonctionnalité multi-comptes est parfaite pour notre agence. Les rapports détaillés nous font gagner un temps précieux lors des réunions clients.",
    rating: 5,
  },
];

const clients = [
  { name: 'TechStart' },
  { name: 'La Belle Équipe' },
  { name: 'Bien-être & Co' },
  { name: 'Aventure Outdoor' },
  { name: 'Gourmet Express' },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-24 bg-black sm:py-32 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9Ii8wODM4NDUiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMCAwYzExLjA0NiAwIDIwIDguOTU0IDIwIDIwcy04Ljk1NCAyMC0yMCAyMFMwIDMxLjA0NiAwIDIwQzAgOC45NTQgOC45NTQgMCAyMCAwczIwIDguOTU0IDIwIDIwYzAgMTEuMDQ2LTguOTU0IDIwLTIwIDIwIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />
      </div>
      
      <div className="px-6 mx-auto max-w-7xl lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div 
            className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-400 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SparklesIcon className="h-4 w-4 mr-2" />
            Témoignages clients
          </motion.div>
          
          <motion.h2
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Ils nous font confiance
          </motion.h2>
          <motion.p
            className="mt-6 text-lg leading-8 text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Découvrez ce que nos clients disent de leur expérience avec Posta et comment nous les aidons à atteindre leurs
            objectifs sur les réseaux sociaux.
          </motion.p>
        </div>

        <div className="grid max-w-6xl grid-cols-1 gap-8 mx-auto mt-16 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="flex flex-col justify-between p-8 bg-gray-900/50 rounded-2xl border border-gray-800/50 backdrop-blur-sm hover:border-emerald-500/30 transition-colors duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * (index % 2) }}
            >
              <div>
                <div className="flex items-center">
                  {[0, 1, 2, 3, 4].map((rating) => (
                    <StarIcon
                      key={rating}
                      className={classNames(
                        rating < testimonial.rating ? 'text-yellow-400' : 'text-gray-700',
                        'h-5 w-5 flex-shrink-0'
                      )}
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-500">
                    {testimonial.rating}/5
                  </span>
                </div>
                <p className="mt-4 text-base leading-7 text-gray-300">"{testimonial.content}"</p>
              </div>
              <div className="flex items-center mt-8">
                <div className="relative">
                  <img
                    className="w-12 h-12 rounded-full bg-gray-800 border-2 border-emerald-500/30"
                    src={testimonial.imageSrc}
                    alt={`${testimonial.name} - ${testimonial.role} chez ${testimonial.company}`}
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-gray-900"></div>
                </div>
                <div className="ml-4">
                  <p className="text-base font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Logos clients */}
        <motion.div 
          className="mt-24 sm:mt-32"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            {/* Ligne de dégradé décorative */}
            <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
            
            <div className="text-center">
              <motion.h3 
                className="text-sm font-medium text-emerald-400/80 tracking-widest"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                REJOIGNEZ PLUS DE 5 000 ENTREPRISES QUI NOUS FONT CONFIANCE
              </motion.h3>
              
              <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-5">
                {clients.map((client, index) => (
                  <motion.div
                    key={client.name}
                    className="flex items-center justify-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    transition={{ 
                      duration: 0.3, 
                      delay: 0.05 * index,
                      type: 'spring',
                      stiffness: 300,
                      damping: 15
                    }}
                  >
                    <ClientLogo 
                      name={client.name}
                      className="opacity-70 hover:opacity-100 transition-all duration-300 filter grayscale hover:grayscale-0"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA final */}
        <motion.div 
          className="mt-24 max-w-5xl mx-auto relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Effet de lueur derrière la carte */}
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl blur-2xl -z-10 opacity-60" />
          
          <div className="relative p-0.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-cyan-500/10 backdrop-blur-sm">
            <div className="p-8 rounded-[15px] bg-gradient-to-br from-gray-900 to-gray-900/80 border border-gray-800/50">
              <div className="max-w-3xl mx-auto text-center">
                <motion.h3 
                  className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  Prêt à transformer votre présence sur les réseaux sociaux ?
                </motion.h3>
                <motion.p 
                  className="mt-4 text-lg text-gray-400"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  Rejoignez des milliers d'entreprises qui utilisent déjà Posta pour gagner du temps et augmenter leur portée.
                </motion.p>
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
                                <ArrowRightIcon className="ml-2 -mr-1 h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                              </span>
                            </a>
                
                            <a
                              href="#demo"
                              className="group inline-flex items-center justify-center rounded-lg bg-gray-800/50 px-6 py-3.5 text-base font-medium text-gray-200 ring-1 ring-inset ring-gray-700 hover:bg-gray-800 hover:ring-emerald-500/30 transition-colors"
                            >
                              <PlayIcon className="mr-2 h-5 w-5 text-emerald-400 group-hover:text-emerald-300 transition-colors" aria-hidden="true" />
                              Voir une démo
                            </a>
                          </motion.div>
               
              </div>
            </div>
          </div>
          
          {/* Effets décoratifs */}
          <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-emerald-500/10 blur-3xl -z-10" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-teal-500/10 blur-3xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
