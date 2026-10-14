import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { aiArtworks } from "../data";
import { ExternalLink, ChevronLeft, ChevronRight, Play, Instagram } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import SectionVoiceover from "./SectionVoiceover";

export default function AIArtWork() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 5;
  const { t } = useLanguage();
  
  const totalItems = aiArtworks.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + itemsPerPage) % totalItems);
    }, 10000); // 10 seconds auto-advance
    return () => clearInterval(timer);
  }, [totalItems, itemsPerPage]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + itemsPerPage) % totalItems);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - itemsPerPage + totalItems) % totalItems);
  };

  const visibleItems = [];
  for (let i = 0; i < itemsPerPage; i++) {
    visibleItems.push(aiArtworks[(currentIndex + i) % totalItems]);
  }

  return (
    <section id="ai-artwork" className="py-24 bg-neutral-950 overflow-hidden border-t border-white/5 relative">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-purple-900/10 via-pink-900/10 to-rose-900/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px] relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <a 
            href="https://instagram.com/georgecreativestudio?psln=MWJjdmU0ZXVqMXZhdQ%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-rose-500/10 border border-pink-500/20 text-pink-400 mb-6 hover:bg-pink-500/20 transition-all cursor-pointer shadow-sm"
          >
            <Instagram className="w-5 h-5 text-pink-400" />
            <span className="font-semibold tracking-wider text-sm uppercase">@georgecreativestudio</span>
          </a>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-4">
            {t('aiArt.title')}
            <SectionVoiceover 
              sectionId="ai-artwork" 
              text={t('aiArt.title') + ". " + t('aiArt.description') + ". " + aiArtworks.slice(0, 10).map(w => w.title).join(", ")} 
              size="md"
            />
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            {t('aiArt.description')}
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative mb-16 w-full mx-auto">
          {/* Navigation buttons centered on the reel visual area */}
          <div className="flex justify-between items-center absolute top-[38%] -translate-y-1/2 w-full z-40 px-2 sm:px-0 sm:-left-6 sm:-right-6 lg:-left-12 lg:-right-12 pointer-events-none">
            <button 
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-neutral-900/95 hover:bg-neutral-800 border border-white/10 flex items-center justify-center text-white backdrop-blur-md transition-all absolute left-2 sm:-left-6 shadow-2xl pointer-events-auto hover:scale-105 active:scale-95"
              aria-label="Previous artwork reels"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-neutral-900/95 hover:bg-neutral-800 border border-white/10 flex items-center justify-center text-white backdrop-blur-md transition-all absolute right-2 sm:-right-6 shadow-2xl pointer-events-auto hover:scale-105 active:scale-95"
              aria-label="Next artwork reels"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((artwork, idx) => (
                <motion.a
                  key={`${artwork.id}-${currentIndex}-${idx}`}
                  href={artwork.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.85, x: 40 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.85, x: -40 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group flex flex-col rounded-2xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-pink-500/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-pink-500 shadow-xl hover:shadow-pink-950/40 hover:-translate-y-1"
                >
                  {/* Clean, Unobstructed Reel Preview */}
                  <div className="aspect-[9/16] w-full overflow-hidden relative bg-neutral-950">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    
                    {/* Subtle hover tint */}
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-colors pointer-events-none" />

                    {/* Center Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-tr from-purple-600 via-pink-600 to-rose-600 text-white flex items-center justify-center shadow-xl shadow-black/70 group-hover:scale-110 group-hover:shadow-pink-600/50 transition-all duration-300 border border-white/25">
                        <Play className="w-5 h-5 md:w-6 md:h-6 ml-0.5 fill-white" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Separate Heading and Details Area Under the Reel */}
                  <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between bg-neutral-900/95 border-t border-white/10">
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1.5">
                        <span className="text-pink-400 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                          <Instagram className="w-3 h-3 flex-shrink-0" /> Reel
                        </span>
                        <span className="text-[10px] text-neutral-500 font-mono">
                          #{artwork.id}
                        </span>
                      </div>
                      
                      <h3 className="text-sm font-bold text-white group-hover:text-pink-300 transition-colors line-clamp-2 leading-snug">
                        {artwork.title}
                      </h3>
                      
                      {artwork.subtitle && (
                        <p className="text-xs text-neutral-400 line-clamp-2 mt-1">
                          {artwork.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/5">
                      <SectionVoiceover 
                        sectionId={`ai-artwork-${artwork.id}`} 
                        text={`${artwork.title}. ${artwork.subtitle}`} 
                        size="sm" 
                      />
                      <div className="inline-flex items-center gap-1 text-xs text-neutral-400 group-hover:text-pink-400 transition-colors">
                        <span className="text-[11px] font-medium hidden sm:inline">Watch</span>
                        <div className="w-6 h-6 rounded-full bg-white/10 group-hover:bg-pink-600 flex items-center justify-center transition-all flex-shrink-0">
                          <ExternalLink className="w-3 h-3 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </div>
        </div>
        
        {/* Bottom CTA to view full Instagram */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="https://instagram.com/georgecreativestudio?psln=MWJjdmU0ZXVqMXZhdQ%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-600 hover:from-purple-500 hover:via-pink-500 hover:to-rose-500 text-white font-medium rounded-full transition-all duration-300 shadow-lg shadow-pink-900/25 hover:shadow-pink-900/50 hover:scale-105 active:scale-95"
          >
            <Instagram className="w-5 h-5" />
            {t('aiArt.viewAll')}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
