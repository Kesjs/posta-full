import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/20/solid';
import { SparklesIcon } from '@heroicons/react/24/outline';

const faqs = [
  {
    id: 1,
    question: "Comment fonctionne l'essai gratuit ?",
    answer:
      "L'essai gratuit de 14 jours vous donne accès à toutes les fonctionnalités de l'offre Pro. Aucune carte de crédit n'est requise pour commencer. À la fin de votre période d'essai, vous pourrez choisir de continuer avec un abonnement payant ou de résilier sans frais.",
  },
  {
    id: 2,
    question: 'Quels réseaux sociaux sont pris en charge ?',
    answer:
      'Posta prend en charge tous les principaux réseaux sociaux dont Facebook, Instagram, Twitter, LinkedIn, Pinterest et TikTok. Nous ajoutons régulièrement de nouvelles plateformes en fonction des demandes de nos utilisateurs.',
  },
  {
    id: 3,
    question: 'Puis-je annuler mon abonnement à tout moment ?',
    answer:
      'Oui, vous pouvez annuler votre abonnement à tout moment depuis votre tableau de bord. Votre abonnement restera actif jusqu\'à la fin de la période de facturation en cours, et vous conserverez l\'accès à toutes les fonctionnalités jusqu\'à cette date.',
  },
  {
    id: 4,
    question: 'Comment la sécurité de mes données est-elle assurée ?',
    answer:
      'La sécurité de vos données est notre priorité absolue. Nous utilisons un chiffrement de bout en bout, une authentification à deux facteurs et des sauvegardes régulières. Nos serveurs sont hébergés sur des infrastructures certifiées ISO 27001 en Europe.',
  },
  {
    id: 5,
    question: 'Puis-je gérer plusieurs comptes sociaux avec un seul abonnement ?',
    answer:
      'Oui, selon votre formule, vous pouvez connecter plusieurs comptes sociaux. L\'offre de base inclut 3 comptes, tandis que les formules supérieures offrent davantage de flexibilité. Consultez notre page de tarification pour plus de détails.',
  },
  {
    id: 6,
    question: 'Quel type de support technique proposez-vous ?',
    answer:
      'Nous proposons un support par email avec un temps de réponse garanti selon votre formule. Les utilisateurs Pro et Entreprise bénéficient également d\'un support prioritaire par chat en direct et téléphone. Notre centre d\'aide en ligne contient également de nombreux tutoriels et articles pour vous guider.',
  },
  {
    id: 7,
    question: 'Comment fonctionne la planification des publications ?',
    answer:
      'Notre calendrier éditorial intuitif vous permet de programmer des publications à l\'avance. Vous pouvez créer des publications uniques ou des séries récurrentes, et notre système se charge de les publier automatiquement aux dates et heures que vous avez définies, même si vous n\'êtes pas connecté.',
  },
  {
    id: 8,
    question: 'Proposez-vous des formations pour prendre en main l\'outil ?',
    answer:
      'Oui, nous proposons des webinaires hebdomadaires gratuits pour les nouveaux utilisateurs, ainsi que des formations personnalisées pour les équipes. Tous nos abonnés ont également accès à notre bibliothèque de tutoriels vidéo et de guides détaillés.',
  },
];

const FAQ = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-24 sm:py-32 bg-black overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9Ii8wODM4NDUiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMCAwYzExLjA0NiAwIDIwIDguOTU0IDIwIDIwcy04Ljk1NCAyMC0yMCAyMFMwIDMxLjA0NiAwIDIwQzAgOC45NTQgOC45NTQgMCAyMCAwczIwIDguOTU0IDIwIDIwYzAgMTEuMDQ2LTguOTU0IDIwLTIwIDIwIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />
      </div>

      <div className="px-6 mx-auto max-w-7xl lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-emerald-500/10 text-emerald-400 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <SparklesIcon className="h-4 w-4 mr-2" />
            Questions fréquentes
          </motion.div>
          
          <motion.h2
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Vous avez des questions ?
          </motion.h2>
          <motion.p
            className="mt-6 text-lg leading-8 text-gray-400"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Voici les réponses aux questions les plus fréquemment posées sur notre plateforme.
          </motion.p>
        </div>

        <div className="max-w-3xl mx-auto mt-16 space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              className="overflow-hidden bg-gray-900/50 border border-gray-800 rounded-xl backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 0.05 * index }}
            >
              <button
                className="flex items-center justify-between w-full px-6 py-5 text-left focus:outline-none group"
                onClick={() => toggleFaq(faq.id)}
                aria-expanded={openFaq === faq.id}
                aria-controls={`faq-${faq.id}`}
              >
                <span className="text-base font-medium text-white group-hover:text-emerald-400 transition-colors">{faq.question}</span>
                <span className="ml-6 flex items-center">
                  {openFaq === faq.id ? (
                    <ChevronUpIcon className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <ChevronDownIcon className="h-5 w-5 text-gray-400 group-hover:text-emerald-400 transition-colors" aria-hidden="true" />
                  )}
                </span>
              </button>
              <AnimatePresence>
                {openFaq === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5">
                      <p className="text-gray-400">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-base text-gray-400">
            Vous avez d'autres questions ?{' '}
            <a href="/Contact" className="font-medium text-emerald-400 hover:text-emerald-300 transition-colors">
              Contactez notre équipe
              <span aria-hidden="true"> &rarr;</span>
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
