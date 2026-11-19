import React from "react";
import { motion } from "motion/react";
import { experiences } from "../data";
import { experiences_de } from "../i18n/data_de";
import { useLanguage } from "../context/LanguageContext";
import SectionVoiceover from "./SectionVoiceover";
import { Briefcase, Calendar, MapPin, Target, Compass, Lightbulb, Layers } from "lucide-react";

export default function Experience() {
  const { t, language } = useLanguage();
  
  const currentExperiences = language === 'de' ? experiences_de : experiences;

  return (
    <section id="experience" className="py-24 bg-neutral-950 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-indigo-900/10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-6">
            <Briefcase className="w-4 h-4" />
            <span className="font-semibold tracking-wider text-sm uppercase">
              {t('experience.subtitle')}
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-4 text-balance">
            {t('experience.title')}
            <SectionVoiceover
              sectionId="experience"
              text={
                t('voiceover.experience') +
                " " +
                currentExperiences
                  .map(e => `${e.role} at ${e.company}. ${e.summary}`)
                  .join(" ")
              }
            />
          </h2>
          <p className="text-neutral-400 max-w-3xl mx-auto text-lg leading-relaxed">
            {t('experience.description')}
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto space-y-10">
          {currentExperiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 hover:border-white/20 transition-colors"
            >
              {/* Role & Company Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6">
                <div className="space-y-1.5">
                  <div className="text-sm font-semibold tracking-wider uppercase text-blue-400">
                    {exp.company}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-3 text-balance">
                    {exp.role}
                    <SectionVoiceover
                      sectionId={`exp-${exp.id}`}
                      text={`${exp.role} at ${exp.company}, ${exp.date}. ${t('experience.challengeLabel')}: ${exp.challenge} ${t('experience.approachLabel')}: ${exp.approach} ${t('experience.decisionsLabel')}: ${exp.designDecisions} ${t('experience.outcomeLabel')}: ${exp.outcome}`}
                      size="sm"
                    />
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-400 md:text-right shrink-0 pt-1">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
                    {exp.date}
                  </span>
                  <span aria-hidden="true" className="text-neutral-600 hidden sm:inline">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Lead Problem-Solving Summary */}
              <p className="text-neutral-200 text-base md:text-lg leading-relaxed pb-8">
                {exp.summary}
              </p>

              {/* 4-Pillar Problem Solving Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 pt-8 border-t border-white/10">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <Target className="w-4 h-4 text-blue-400 shrink-0" />
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">01</span>
                    <h4>{t('experience.challengeLabel')}</h4>
                  </div>
                  <p className="text-neutral-400 text-sm md:text-[15px] leading-relaxed">
                    {exp.challenge}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <Compass className="w-4 h-4 text-blue-400 shrink-0" />
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">02</span>
                    <h4>{t('experience.approachLabel')}</h4>
                  </div>
                  <p className="text-neutral-400 text-sm md:text-[15px] leading-relaxed">
                    {exp.approach}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <Lightbulb className="w-4 h-4 text-blue-400 shrink-0" />
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">03</span>
                    <h4>{t('experience.decisionsLabel')}</h4>
                  </div>
                  <p className="text-neutral-400 text-sm md:text-[15px] leading-relaxed">
                    {exp.designDecisions}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <Layers className="w-4 h-4 text-blue-400 shrink-0" />
                    <span className="font-mono text-xs text-neutral-500 tabular-nums">04</span>
                    <h4>{t('experience.outcomeLabel')}</h4>
                  </div>
                  <p className="text-neutral-400 text-sm md:text-[15px] leading-relaxed">
                    {exp.outcome}
                  </p>
                </div>
              </div>

              {/* Deliverables Footer Row (Zero-Pill Clean Typographic Separators) */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 text-xs md:text-sm">
                <span className="font-semibold text-neutral-300 shrink-0">
                  {t('experience.deliverablesLabel')}:
                </span>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-neutral-400">
                  {exp.deliverables.map((item, idx) => (
                    <React.Fragment key={item}>
                      <span>{item}</span>
                      {idx < exp.deliverables.length - 1 && (
                        <span aria-hidden="true" className="text-neutral-600">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
