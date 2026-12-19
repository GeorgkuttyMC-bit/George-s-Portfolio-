import { motion } from "motion/react";
import { Sparkles, Palette, Layers, FileImage } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import SectionVoiceover from "./SectionVoiceover";
import ExperienceSolarVR from "./ExperienceSolarVR";

export default function About() {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: <Sparkles className="w-6 h-6 text-purple-400" />,
      title: "Generative AI",
      description: "Certified in Adobe Firefly & advanced AI design workflows."
    },
    {
      icon: <Layers className="w-6 h-6 text-blue-400" />,
      title: "Augmented Reality",
      description: "Bringing designs to life with Adobe Aero AR experiences."
    },
    {
      icon: <Palette className="w-6 h-6 text-pink-400" />,
      title: "Creative Direction",
      description: "Over 10 years managing projects from conception to execution."
    },
    {
      icon: <FileImage className="w-6 h-6 text-indigo-400" />,
      title: "Infographics",
      description: "Visualizing complex data into compelling narrative stories."
    }
  ];

  const aboutText =
    t('voiceover.about') +
    " " +
    highlights.map(h => h.title + ". " + h.description).join(" ");

  return (
    <section id="about" className="py-24 bg-neutral-950 relative">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 flex items-center gap-4">
              {t('about.title')}
              <SectionVoiceover sectionId="about" text={aboutText} />
            </h2>
            <p className="text-neutral-400 text-lg leading-relaxed mb-8">
              {t('about.description')}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <ExperienceSolarVR />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
