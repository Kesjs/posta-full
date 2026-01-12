import { motion } from 'framer-motion';
import {
  CalendarIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  LightBulbIcon,
  ArrowRightIcon,
  SparklesIcon,
  UserIcon,
  ArrowDownIcon,
} from '@heroicons/react/24/outline';
import type { ComponentType } from 'react';

interface Item {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

interface Step {
  step: number;
  title: string;
  description: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const problems: Item[] = [
  {
    title: 'Gestion chronophage',
    description: 'Gérer plusieurs comptes sociaux prend trop de temps, dispersant vos efforts et réduisant votre productivité.',
    icon: CalendarIcon,
  },
  {
    title: 'Manque de clarté',
    description: 'Sans analyses précises, il est difficile de savoir ce qui engage vraiment votre audience.',
    icon: ChartBarIcon,
  },
  {
    title: 'Interactions dispersées',
    description: 'Répondre aux messages et commentaires sur différentes plateformes est chaotique et inefficace.',
    icon: ChatBubbleLeftRightIcon,
  },
];

const solutions: Item[] = [
  {
    title: 'Planification unifiée',
    description: 'Programmez vos publications sur toutes les plateformes depuis un dashboard intuitif après connexion.',
    icon: CalendarIcon,
  },
  {
    title: 'Analyses en temps réel',
    description: 'Accédez à des rapports détaillés dans le dashboard pour optimiser vos stratégies sociales.',
    icon: ChartBarIcon,
  },
  {
    title: 'Boîte de réception centralisée',
    description: 'Gérez messages et commentaires dans un seul espace, accessible après connexion sécurisée.',
    icon: ChatBubbleLeftRightIcon,
  },
];

const howItWorks: Step[] = [
  {
    step: 1,
    title: 'Créez votre compte',
    description: 'Inscrivez-vous gratuitement en quelques clics et connectez-vous à Posta pour accéder au dashboard.',
    icon: UserIcon,
  },
  {
    step: 2,
    title: 'Connectez vos réseaux',
    description: 'Liez vos comptes sociaux (Facebook, Instagram, Twitter, LinkedIn) depuis le dashboard.',
    icon: SparklesIcon,
  },
  {
    step: 3,
    title: 'Créez et optimisez',
    description: 'Utilisez notre éditeur IA et nos analyses pour planifier et optimiser vos publications.',
    icon: LightBulbIcon,
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.5, 
      delay: index * 0.1, 
      type: 'spring' as const 
    },
  }),
  hover: { 
    scale: 1.05, 
    rotate: 1, 
    transition: { duration: 0.3 } 
  },
} as const;

const stepVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 50 },
  visible: (index: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { 
      duration: 0.6, 
      delay: index * 0.2, 
      type: 'spring' as const, 
      stiffness: 100 
    },
  }),
  hover: { 
    scale: 1.05, 
    transition: { duration: 0.3 } 
  },
} as const;



const ProblemSolutionHowItWorks = () => {
  return (
    <section id="Explore" className="relative py-16 sm:py-24 bg-black overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-40 w-96 h-96 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        {/* Problems Section */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-400 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
          >
            <SparklesIcon className="h-4 w-4 mr-2" aria-hidden={true} />
            Les défis à relever
          </motion.div>
          <motion.h2
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Les défis de la gestion des réseaux sociaux
          </motion.h2>
          <motion.p
            className="mt-6 text-lg leading-8 text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Gérer plusieurs plateformes peut être complexe et chronophage. Voici les problèmes courants rencontrés par les équipes.
          </motion.p>
        </motion.div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-5xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-12 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
            {problems.map((problem, index) => (
              <motion.div
                key={problem.title}
                className="relative pl-16 p-6 rounded-xl bg-gray-900/50 border border-gray-800/50"
                custom={index}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
                variants={itemVariants}
              >
                <dt className="text-lg font-semibold leading-7 text-white flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-red-400 shadow-lg">
                    <problem.icon className="h-6 w-6 text-white" aria-hidden={true} />
                  </div>
                  {problem.title}
                </dt>
                <dd className="mt-2 text-gray-400">{problem.description}</dd>
              </motion.div>
            ))}
          </dl>
        </div>

        {/* Solutions Section */}
        <motion.div
          className="mx-auto max-w-3xl text-center mt-24 sm:mt-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-400 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
          >
            <SparklesIcon className="h-4 w-4 mr-2" aria-hidden={true} />
            Nos solutions
          </motion.div>
          <motion.h2
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Nous simplifions votre gestion des réseaux sociaux 
          </motion.h2>
          <motion.p
            className="mt-6 text-lg leading-8 text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Une fois connecté à votre dashboard, Posta vous offre des outils puissants pour gérer vos réseaux sociaux efficacement.
          </motion.p>
        </motion.div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-5xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-12 lg:max-w-none lg:grid-cols-3 lg:gap-y-16">
            {solutions.map((solution, index) => (
              <motion.div
                key={solution.title}
                className="relative pl-16 p-6 rounded-xl bg-gray-900/50 border border-gray-800/50"
                custom={index}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
                variants={itemVariants}
              >
                <dt className="text-lg font-semibold leading-7 text-white flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-400 shadow-lg">
                    <solution.icon className="h-6 w-6 text-white" aria-hidden={true} />
                  </div>
                  {solution.title}
                </dt>
                <dd className="mt-2 text-gray-400">{solution.description}</dd>
              </motion.div>
            ))}
          </dl>
        </div>

        {/* How It Works Section */}
        <motion.div
          className="mx-auto max-w-3xl text-center mt-24 sm:mt-32"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-400 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: 'spring' }}
          >
            <SparklesIcon className="h-4 w-4 mr-2" aria-hidden={true} />
            Étapes simples
          </motion.div>
          <motion.h2
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Comment Ca fonctionne ?
          </motion.h2>
          <motion.p
            className="mt-6 text-lg leading-8 text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Connectez-vous et découvrez comment gérer vos réseaux sociaux en trois étapes simples via notre dashboard intuitif.
          </motion.p>
        </motion.div>
        <div className="mx-auto mt-16 max-w-4xl sm:mt-20 lg:mt-24">
          <div className="relative space-y-12 lg:space-y-16">
            {howItWorks.map((step, index) => (
              <motion.div
                key={step.title}
                className="relative flex items-start gap-6"
                custom={index}
                initial="hidden"
                whileInView="visible"
                whileHover="hover"
                viewport={{ once: true }}
                variants={stepVariants}
              >
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-400 text-white font-bold text-lg">
                  {step.step}
                </div>
                {index < howItWorks.length - 1 && (
                  <div className="absolute top-12 left-6 h-full w-0.5 bg-emerald-400/30" style={{ height: 'calc(100% + 3rem)' }} />
                )}
                <div className="flex-1 p-6 rounded-xl bg-gray-900/50 border border-gray-800/50">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-400 shadow-lg">
                      <step.icon className="h-6 w-6 text-white" aria-hidden={true} />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  </div>
                  <p className="mt-2 text-gray-400">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div 
          className="mt-20 sm:mt-24 relative z-10"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative mx-auto max-w-6xl rounded-2xl overflow-hidden border border-gray-800/50 bg-gradient-to-br from-gray-900/80 to-gray-900/50 backdrop-blur-sm shadow-2xl">
            {/* … screenshot content identique … */}
          </div>
        </motion.div>
     
      </div>
    </section>
  );
};

export default ProblemSolutionHowItWorks;