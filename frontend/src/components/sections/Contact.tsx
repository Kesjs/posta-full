import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici tu peux ajouter ton handler d'envoi (API, email, etc.)
    console.log(formData);
    alert("Merci ! Votre message a été envoyé.");
  };

  return (
    <section id="contact" className="py-24 bg-black text-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Titre et sous-titre */}
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-center mb-4 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Contactez-nous
        </motion.h2>
        <motion.p
          className="text-gray-300 text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Pour toute question sur notre plateforme, planification de contenus ou support SaaS.
        </motion.p>

        {/* Formulaire */}
        <motion.form
          onSubmit={handleSubmit}
          className="grid gap-6 bg-gray-900/50 p-8 rounded-2xl backdrop-blur-sm shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Nom */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                Nom
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Votre nom"
                className="w-full rounded-lg bg-gray-800/70 border border-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="exemple@email.com"
                className="w-full rounded-lg bg-gray-800/70 border border-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
              Message
            </label>
            <textarea
              name="message"
              id="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              required
              placeholder="Votre message ici..."
              className="w-full rounded-lg bg-gray-800/70 border border-gray-700 px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition resize-none"
            />
          </div>

          {/* Bouton d'envoi */}
          <motion.button
            type="submit"
            className="relative inline-flex items-center justify-center rounded-lg px-8 py-3 font-semibold text-white overflow-hidden group bg-emerald-500/80 hover:bg-emerald-400 transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Envoyer le message</span>
            <span className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-500 opacity-30 rounded-lg animate-[spin_6s_linear_infinite]"></span>
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
