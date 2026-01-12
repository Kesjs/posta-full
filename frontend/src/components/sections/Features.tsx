import { motion } from "framer-motion";
import {
  CalendarIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  CpuChipIcon,
  UsersIcon,
  LightBulbIcon,
  SparklesIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";

// Composant réutilisable pour chaque carte
interface FeatureProps {
  name: string;
  description: string;
  icon: any;
  color: string;
}

const FeatureCard = ({ name, description, icon: Icon, color }: FeatureProps) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-10 hover:shadow-lg transition-all"
  >
    <div className="flex items-start">
      <div className={`flex-shrink-0 p-3 rounded-lg ${color}`}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <div className="ml-4">
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        <p className="mt-2 text-gray-300">{description}</p>
      </div>
    </div>
  </motion.div>
);

// Données des fonctionnalités
const featuresMain = [
  {
    name: "Planification Multi-Plateformes",
    description:
      "Publiez sur Facebook, Instagram, Twitter, LinkedIn et plus encore depuis votre dashboard après connexion. Programmez vos publications avec un calendrier visuel intuitif et adaptez-les automatiquement à chaque plateforme.",
    icon: CalendarIcon,
    color: "bg-emerald-500/10 text-emerald-400",
  },
  {
    name: "Analyses Avancées",
    description:
      "Suivez les performances de vos publications avec des rapports détaillés dans le dashboard. Identifiez les meilleurs moments pour publier et maximisez l’engagement.",
    icon: ChartBarIcon,
    color: "bg-indigo-500/10 text-indigo-400",
  },
  {
    name: "Boîte de Réception Unifiée",
    description:
      "Gérez messages, commentaires et mentions en un seul endroit via le dashboard après connexion. Restez connecté avec votre audience sans effort.",
    icon: ChatBubbleLeftRightIcon,
    color: "bg-pink-500/10 text-pink-400",
  },
  {
    name: "Automatisation Intelligente",
    description:
      "Automatisez vos tâches répétitives via le dashboard. Créez des flux de travail personnalisés pour gagner du temps précieux.",
    icon: CpuChipIcon,
    color: "bg-yellow-500/10 text-yellow-400",
  },
  {
    name: "Travail d’Équipe",
    description:
      "Collaborez facilement avec votre équipe depuis le dashboard. Attribuez des tâches, approuvez les publications et gérez les accès.",
    icon: UsersIcon,
    color: "bg-teal-500/10 text-teal-400",
  },
  {
    name: "Gestion de contenu centralisée",
    description:
      "Organisez tous vos contenus, images et vidéos en un seul endroit. Retrouvez facilement vos médias et planifiez vos publications sans perdre de temps.",
    icon: ArrowsPointingOutIcon,
    color: "bg-purple-500/10 text-purple-400",
  },
];

const featuresAI = [
  {
    name: "Analyse intelligente",
    description:
      "Notre IA analyse les tendances en temps réel pour vous suggérer les meilleurs moments et formats de publication.",
    icon: LightBulbIcon,
    color: "bg-indigo-500/10 text-indigo-400",
  },
  {
    name: "Performance optimisée",
    description:
      "Des recommandations personnalisées pour améliorer votre taux d'engagement et votre portée sur chaque réseau social.",
    icon: ChartBarIcon,
    color: "bg-emerald-500/10 text-emerald-400",
  },
  {
    name: "Contenu généré par IA",
    description:
      "Créez des publications percutantes en quelques secondes grâce à notre générateur de contenu alimenté par IA.",
    icon: SparklesIcon,
    color: "bg-pink-500/10 text-pink-400",
  },
  {
    name: "Multipublication",
    description:
      "Publiez sur plusieurs plateformes simultanément avec des adaptations automatiques pour chaque réseau.",
    icon: ArrowsPointingOutIcon,
    color: "bg-yellow-500/10 text-yellow-400",
  },
];

// Sections distinctes pour la clarté
const FeaturesMainSection = () => (
  <>
    <h3 className="text-2xl font-bold text-white mb-8 text-center">Fonctionnalités principales</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
      {featuresMain.map((feature) => (
        <FeatureCard key={feature.name} {...feature} />
      ))}
    </div>
  </>
);

const FeaturesAISection = () => (
  <>
    <h3 className="text-2xl font-bold text-white mb-8 mt-12 text-center">Fonctionnalités IA avancées</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
      {featuresAI.map((feature) => (
        <FeatureCard key={feature.name} {...feature} />
      ))}
    </div>
  </>
);

// Composant principal Features
export default function Features() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Toutes nos fonctionnalités
          </h2>
          <p className="mt-3 text-gray-400 text-lg">
            Optimisez votre stratégie sur les réseaux sociaux avec nos outils puissants et intelligents.
          </p>
        </div>

        <FeaturesMainSection />
        <FeaturesAISection />
      </div>
    </section>
  );
}
