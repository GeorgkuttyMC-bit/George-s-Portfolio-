import { motion } from "motion/react";
import { certifications } from "../data";
import { certifications_de } from "../i18n/data_de";
import { Award, ExternalLink } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import SectionVoiceover from "./SectionVoiceover";

export default function Certifications() {
  const { t, language } = useLanguage();
  
  const currentCertifications = language === 'de' ? certifications_de : certifications;

  return (
    <section id="certifications" className="py-24 bg-neutral-950 border-t border-white/5">
      <div className="container mx-auto px-6 lg:px-12 max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-500/10 mb-6">
            <Award className="w-8 h-8 text-purple-400" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-4 text-balance">
            {t('certifications.title')}
            <SectionVoiceover
              sectionId="certifications"
              text={
                t('certifications.title') +
                ". " +
                t('certifications.description') +
                ". " +
                currentCertifications.map(c => `${c.title}: ${c.workImpact}`).join(" ")
              }
            />
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg leading-relaxed">
            {t('certifications.description')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {currentCertifications.map((cert, index) => {
            const certUrl = `https://www.linkedin.com/feed/update/urn:li:activity:${cert.id}`;
            const embedUrl = `https://www.linkedin.com/embed/feed/update/urn:li:activity:${cert.id}`;

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                className="group bg-neutral-900/70 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-400/40 transition-colors flex flex-col p-4"
              >
                {/* Hyperlinked Certificate Thumbnail */}
                <a
                  href={certUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${cert.title} — ${t('certifications.viewCertificate')}`}
                  className="relative block w-full aspect-[16/10] rounded-xl overflow-hidden bg-neutral-950 border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  {/* Fallback Credential Visual Layer (visible while embed loads or if blocked) */}
                  <div className="absolute inset-0 z-0 flex flex-col justify-between p-5 bg-gradient-to-br from-neutral-900 via-neutral-950 to-purple-950/40">
                    <div className="flex items-center justify-between text-[11px] text-neutral-400">
                      <span className="font-medium tracking-wide uppercase text-purple-300/90">
                        {t('certifications.credentialLabel')}
                      </span>
                      <span className="font-mono text-neutral-500 tabular-nums">
                        #{cert.id.slice(-6)}
                      </span>
                    </div>
                    <div className="space-y-1.5 my-auto py-2">
                      <Award className="w-6 h-6 text-purple-400/80 mb-2" />
                      <p className="text-sm font-semibold text-white line-clamp-2 leading-snug">
                        {cert.title}
                      </p>
                      <p className="text-xs text-neutral-400">
                        {cert.institution} · {cert.category}
                      </p>
                    </div>
                    <div className="h-px w-full bg-gradient-to-r from-purple-500/40 via-white/10 to-transparent" />
                  </div>

                  {/* Scaled LinkedIn Certificate Preview Thumbnail */}
                  <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none transition-transform duration-300 group-hover:scale-[1.03]">
                    <iframe
                      src={embedUrl}
                      title={cert.title}
                      loading="lazy"
                      tabIndex={-1}
                      className="w-[180%] h-[230%] origin-top-left scale-[0.556] border-0 bg-transparent"
                    />
                  </div>

                  {/* Hover Scrim & Action Affordance */}
                  <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                    <span className="text-xs font-medium text-white tracking-wide">
                      {cert.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-purple-600/90 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
                      <span>{t('certifications.viewCertificate')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>

                {/* Certificate Title & How It Helps in Work */}
                <div className="pt-5 px-1 pb-1 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-purple-300/90">
                      <span className="truncate">{cert.institution} · {cert.category}</span>
                      <SectionVoiceover
                        sectionId={`cert-${cert.id}`}
                        text={`${cert.title} from ${cert.institution}. ${t('certifications.workImpactLabel')}: ${cert.workImpact}`}
                        size="sm"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug text-balance">
                      <a
                        href={certUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-purple-300 transition-colors inline-flex items-start gap-2"
                      >
                        <span>{cert.title}</span>
                      </a>
                    </h3>
                  </div>

                  <div className="pt-4 border-t border-white/10 space-y-1.5">
                    <h4 className="text-xs font-semibold tracking-wide text-neutral-300">
                      {t('certifications.workImpactLabel')}
                    </h4>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {cert.workImpact}
                    </p>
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
