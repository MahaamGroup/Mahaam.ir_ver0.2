import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Stethoscope, Scale, Factory, CalendarDays, Compass } from 'lucide-react';
import { siteCmsStore, CMS_UPDATED_EVENT } from '../../lib/siteCmsStore';
import { SpecializedProgramItem, ExperienceStory } from '../../types';

interface ProgramsAndExperiencesHomeSectionProps {
  onNavigate: (path: string) => void;
}

export const ProgramsAndExperiencesHomeSection: React.FC<
  ProgramsAndExperiencesHomeSectionProps
> = ({ onNavigate }) => {
  const [programsMeta, setProgramsMeta] = useState(
    () => siteCmsStore.getHomeModules().programsHomeSection
  );
  const [selectedExpMeta, setSelectedExpMeta] = useState(
    () => siteCmsStore.getHomeModules().selectedExperiencesSection
  );
  const [programs, setPrograms] = useState<SpecializedProgramItem[]>(
    () => siteCmsStore.getActiveSpecializedPrograms()
  );
  const [experiences, setExperiences] = useState<ExperienceStory[]>(
    () => siteCmsStore.getActiveExperiences().slice(0, 3)
  );

  useEffect(() => {
    const sync = () => {
      const hm = siteCmsStore.getHomeModules();
      setProgramsMeta(hm.programsHomeSection);
      setSelectedExpMeta(hm.selectedExperiencesSection);
      setPrograms(siteCmsStore.getActiveSpecializedPrograms());
      setExperiences(siteCmsStore.getActiveExperiences().slice(0, 3));
    };
    window.addEventListener(CMS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(CMS_UPDATED_EVENT, sync);
  }, []);

  const showPrograms =
    programsMeta && !programsMeta.isHidden && !programsMeta.isDeleted && programs.length > 0;
  const showExperiences =
    selectedExpMeta &&
    !selectedExpMeta.isHidden &&
    !selectedExpMeta.isDeleted &&
    experiences.length > 0;

  if (!showPrograms && !showExperiences) {
    return null;
  }

  const getProgramIcon = (slug: string) => {
    switch (slug) {
      case 'healthcare':
        return <Stethoscope className="w-5 h-5 text-[#3658B6]" />;
      case 'legal':
        return <Scale className="w-5 h-5 text-[#0D5A63]" />;
      case 'management-industry':
        return <Factory className="w-5 h-5 text-[#6DA616]" />;
      default:
        return <CalendarDays className="w-5 h-5 text-[#3658B6]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#F8F6F1] text-[#253244] border-b border-[#BAC3CE]/45 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part A: Specialized Programs Highlight */}
        {showPrograms && (
          <div className="space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#BAC3CE]/45 pb-8">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                  <span>{programsMeta.kicker || 'حوزه‌های تخصصی'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans uppercase tracking-wider text-[11px] text-slate-500">
                    {programsMeta.kickerEn || 'Specialized Programs'}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0C2340]">
                  {programsMeta.title}
                </h2>
                <p className="text-sm sm:text-base font-medium text-[#3658B6]">
                  {programsMeta.subtitle}
                </p>
              </div>

              <div className="max-w-md space-y-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                  {programsMeta.description}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(programsMeta.ctaUrl || '/programs')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0C2340] hover:text-[#3658B6] transition-colors cursor-pointer"
                >
                  <span>{programsMeta.ctaText || 'مشاهده برنامه‌های تخصصی'}</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {programs.map((prog, idx) => (
                <motion.button
                  key={prog.id}
                  type="button"
                  onClick={() => onNavigate(`/programs/${prog.slug}`)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="group bg-white border border-[#BAC3CE]/50 hover:border-[#3658B6]/60 rounded-2xl p-6 text-right flex flex-col justify-between space-y-4 transition-all hover:shadow-lg cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F8F6F1] flex items-center justify-center">
                      {getProgramIcon(prog.slug)}
                    </div>
                    <h3 className="text-base font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors">
                      {prog.shortTitle || prog.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {prog.heroSubheadline}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D5A63] group-hover:text-[#3658B6] pt-2">
                    <span>بررسی جزئیات برنامه</span>
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Part B: Selected International Experiences (Case-Based Preview) */}
        {showExperiences && (
          <div className="space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#BAC3CE]/45 pb-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D5A63]">
                  <Compass className="w-4 h-4 text-[#3658B6]" />
                  <span>{selectedExpMeta.kicker || 'تجربه‌های منتخب'}</span>
                </div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#0C2340]">
                  {selectedExpMeta.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedExpMeta.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(selectedExpMeta.ctaUrl || '/experiences')}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-[#0C2340] hover:bg-[#3658B6] rounded-xl transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
              >
                <span>{selectedExpMeta.ctaText || 'مشاهده همه تجربه‌ها'}</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  onClick={() => onNavigate('/experiences')}
                  className="group bg-white border border-[#BAC3CE]/50 hover:border-[#3658B6]/50 rounded-2xl p-6 flex flex-col justify-between space-y-5 transition-all hover:shadow-lg cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#0D5A63]">
                      <span>{exp.field}</span>
                      {exp.region && <span className="text-slate-400">{exp.region}</span>}
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-[#0C2340] group-hover:text-[#3658B6] transition-colors leading-snug">
                      {exp.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed text-justify text-justify-inter-word">
                      {exp.goal || exp.initialSituation}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#EEF1F3] flex items-center justify-between text-xs text-slate-500">
                    <span className="truncate max-w-[75%]">{exp.connectionScope || exp.persona}</span>
                    <ArrowLeft className="w-3.5 h-3.5 text-[#3658B6] shrink-0 transition-transform group-hover:-translate-x-1" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
