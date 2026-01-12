import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    monthlyPrice: "0",
    yearlyPrice: "0",
    description: "Démarrez facilement avec les outils essentiels.",
    features: [
      "5 publications par mois",
      "1 compte social",
      "Fonctionnalités de base",
      "Support communautaire",
    ],
    highlighted: false,
  },
  {
    name: "Pro",
    monthlyPrice: "15",
    yearlyPrice: "150",
    description: "Boostez votre présence avec des outils avancés.",
    features: [
      "Publications illimitées",
      "Jusqu'à 5 comptes sociaux",
      "Planification intelligente",
      "Statistiques détaillées",
      "Support prioritaire",
    ],
    highlighted: true,
  },
  {
    name: "Entreprise",
    monthlyPrice: "49",
    yearlyPrice: "490",
    description: "Solution complète pour équipes et marques.",
    features: [
      "Tout le plan Pro",
      "Comptes illimités",
      "Collaboration d'équipe",
      "Rapports avancés",
      "Support dédié 24/7",
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="Pricing" className="py-24 bg-black">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.h2
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Des tarifs adaptés à vos besoins
        </motion.h2>
        <motion.p
          className="mt-4 text-lg text-gray-300 max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Choisissez le plan idéal pour optimiser votre stratégie sociale.
        </motion.p>

        {/* Toggle */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className={`text-sm font-medium transition ${billing === "monthly" ? "text-emerald-400" : "text-gray-400"}`}>Mensuel</span>
          <button
            onClick={() => setBilling(billing === "monthly" ? "yearly" : "monthly")}
            className="relative flex h-7 w-14 items-center rounded-full bg-emerald-500/20 p-1 transition-colors hover:bg-emerald-500/30"
          >
            <motion.span
              layout
              className="h-5 w-5 rounded-full bg-emerald-400 shadow"
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              style={{ x: billing === "monthly" ? 0 : 28 }}
            />
          </button>
          <span className={`text-sm font-medium transition ${billing === "yearly" ? "text-emerald-400" : "text-gray-400"}`}>
            Annuel{" "}
            <span className="ml-1 rounded bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-400">
              -20%
            </span>
          </span>
        </div>

        {/* Grid des plans */}
        <motion.div
          className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              className={`relative flex flex-col rounded-2xl p-10 bg-gradient-to-br from-gray-900/70 to-gray-800/50 backdrop-blur-md shadow-sm transition hover:shadow-lg ${tier.highlighted ? "ring-2 ring-emerald-400/70 shadow-2xl" : ""}`}
              variants={cardVariants}
              whileHover={{ y: -8 }}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white shadow-md">
                  Populaire
                </span>
              )}
              <h3 className="text-xl font-bold text-white">{tier.name}</h3>
              <p className="mt-2 text-gray-300">{tier.description}</p>

              {/* Prix */}
              <div className="mt-6 flex items-baseline justify-center gap-x-2">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={billing}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="text-4xl font-bold text-white"
                  >
                    ${billing === "monthly" ? tier.monthlyPrice : tier.yearlyPrice}
                  </motion.span>
                </AnimatePresence>
                <span className="text-gray-300">/{billing === "monthly" ? "mois" : "an"}</span>
              </div>

              {/* Features */}
              <ul className="mt-8 space-y-4 text-left">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <motion.div
                      className="flex-shrink-0"
                      whileHover={{ scale: 1.1, rotate: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Check className="h-5 w-5 text-emerald-400" />
                    </motion.div>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
