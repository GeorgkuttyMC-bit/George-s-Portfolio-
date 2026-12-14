import React from "react";
import { motion } from "motion/react";
import { ExternalLink, Code, Layers, BookOpen, AlertCircle, Wrench, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import SectionVoiceover from "./SectionVoiceover";
import { webApps } from "../data";

export default function AIPoweredWebApps() {
  const { language } = useLanguage();
  const isDe = language === "de";

  return (
    <section id="ai-web-apps" className="py-24 bg-neutral-900 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[20%] right-[-5%] w-[40%] h-[40%] rounded-full bg-blue-900/10 blur-[120px]" />
        <div className="absolute bottom-[20%] left-[-5%] w-[40%] h-[40%] rounded-full bg-purple-900/10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-4">
            <Code className="w-4 h-4" />
            <span className="font-semibold tracking-wider text-sm uppercase">Interactive Web Apps</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-4 text-balance">
            AI Powered Web Applications
            <SectionVoiceover sectionId="ai-web-apps" text="AI Powered Web Applications. Interactive platforms combining modern web design with generative AI." />
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            Explore my suite of fully functional, AI-integrated web applications. View live previews and interact directly with them below.
          </p>
        </motion.div>

        <div className="flex flex-col gap-10 lg:gap-12">
          {webApps.map((app, index) => {
            const isFeaturedDetailed = Boolean(app.howToUse || app.studentScenario);
            const appIndexLabel = String(index + 1).padStart(2, "0");

            return (
              <motion.article
                key={app.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.25) }}
                className="flex flex-col bg-neutral-950 border border-white/10 rounded-3xl overflow-hidden shadow-2xl group hover:border-purple-500/40 transition-colors"
              >
                {/* Browser Header */}
                <div className="bg-neutral-900 border-b border-white/10 p-3 sm:p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
                    <div className="flex gap-1.5 mr-1 sm:mr-2 shrink-0">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <span className="font-mono text-xs text-purple-400/90 tabular-nums shrink-0">
                      {appIndexLabel}
                    </span>
                    <div className="bg-neutral-950 border border-white/5 rounded-md px-3 sm:px-4 py-1.5 text-[10px] sm:text-xs text-neutral-400 font-mono flex items-center gap-2 truncate max-w-[180px] sm:max-w-md">
                      {app.url}
                    </div>
                  </div>
                  <a
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs sm:text-sm text-purple-300 hover:text-white transition-colors bg-purple-500/15 hover:bg-purple-500/25 px-3.5 py-1.5 rounded-lg shrink-0 whitespace-nowrap"
                  >
                    <span className="hidden sm:inline">{isDe ? "App öffnen" : "Open App"}</span>
                    <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                </div>

                {/* Iframe Preview */}
                <div className="relative w-full bg-neutral-800 border-b border-white/10 aspect-[4/3] md:aspect-[16/9] max-h-[560px]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="animate-pulse flex flex-col items-center gap-3">
                      <Layers className="w-8 h-8 text-neutral-600" />
                      <span className="text-neutral-500 text-sm font-medium">Loading Application...</span>
                    </div>
                  </div>
                  <iframe
                    src={app.url}
                    title={app.title}
                    className="absolute inset-0 w-full h-full border-0 relative z-10"
                    loading="lazy"
                  />
                </div>

                {/* App Details Footer */}
                <div className="p-6 md:p-8 lg:p-10 bg-neutral-900/50 flex-grow flex flex-col">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white group-hover:text-purple-300 transition-colors flex items-center gap-3 text-balance">
                      <span>{app.title}</span>
                      {isFeaturedDetailed && (
                        <SectionVoiceover
                          sectionId={`webapp-${app.id}`}
                          text={
                            `${app.title}. ${app.description} ` +
                            (app.howToUse ? `How to use it: ${app.howToUse.join(" ")} ` : "") +
                            (app.studentScenario
                              ? `${app.studentScenario.heading}. Problem: ${app.studentScenario.problem} How to solve using the app: ${app.studentScenario.howToSolve} The solution: ${app.studentScenario.solution}`
                              : "")
                          }
                          size="sm"
                        />
                      )}
                    </h3>
                  </div>

                  <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6 max-w-4xl">
                    {app.description}
                  </p>

                  {/* How to Use Steps */}
                  {app.howToUse && app.howToUse.length > 0 && (
                    <div className="pt-6 mt-2 border-t border-white/10">
                      <div className="flex items-center gap-2 text-sm font-semibold text-white mb-4">
                        <BookOpen className="w-4 h-4 text-purple-400 shrink-0" />
                        <h4>{isDe ? "So funktioniert die App" : "How to Use This App"}</h4>
                      </div>
                      <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {app.howToUse.map((step, stepIdx) => (
                          <li key={stepIdx} className="space-y-1.5">
                            <span className="font-mono text-xs text-purple-400 tabular-nums font-semibold">
                              0{stepIdx + 1}
                            </span>
                            <p className="text-sm text-neutral-400 leading-relaxed">
                              {step}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Real-Life Student Scenario: Problem -> How to Solve -> Solution */}
                  {app.studentScenario && (
                    <div className="pt-8 mt-8 border-t border-white/10">
                      <h4 className="text-base sm:text-lg font-semibold text-white mb-5">
                        {app.studentScenario.heading}
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-semibold text-white">
                            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                            <span className="font-mono text-xs text-neutral-500 tabular-nums">01</span>
                            <h5>{isDe ? "Das Problem" : "The Problem"}</h5>
                          </div>
                          <p className="text-sm text-neutral-400 leading-relaxed">
                            {app.studentScenario.problem}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-semibold text-white">
                            <Wrench className="w-4 h-4 text-blue-400 shrink-0" />
                            <span className="font-mono text-xs text-neutral-500 tabular-nums">02</span>
                            <h5>{isDe ? "Lösung mit der App" : "How to Solve Using the App"}</h5>
                          </div>
                          <p className="text-sm text-neutral-400 leading-relaxed">
                            {app.studentScenario.howToSolve}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-semibold text-white">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span className="font-mono text-xs text-neutral-500 tabular-nums">03</span>
                            <h5>{isDe ? "Die Lösung" : "The Solution"}</h5>
                          </div>
                          <p className="text-sm text-neutral-400 leading-relaxed">
                            {app.studentScenario.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Clean Metadata Stack Footer */}
                  <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-neutral-400">
                      {app.tech.map((techItem, i) => (
                        <React.Fragment key={techItem}>
                          <span>{techItem}</span>
                          {i < app.tech.length - 1 && (
                            <span aria-hidden="true" className="text-neutral-600">·</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-purple-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{isDe ? "Live-Anwendung starten" : "Launch Live App"}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
