import { motion } from "motion/react";
import { GraduationCap, Calendar, Award, CheckCircle } from "lucide-react";
import { EDUCATION_DATA } from "../data";

export default function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  return (
    <section
      id="education"
      className="py-20 bg-white dark:bg-zinc-950 transition-colors border-t border-zinc-100 dark:border-zinc-900/40"
    >
      <div className="max-w-4xl mx-auto px-5">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/20 text-cyan-700 dark:text-cyan-400 text-xs font-mono mb-3"
          >
            <GraduationCap size={14} />
            <span>Riwayat Akademik</span>
          </motion.div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Jenjang Pendidikan
          </h2>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
            Perjalanan akademik formal saya dari sekolah menengah kejuruan hingga perguruan tinggi dengan spesialisasi Rekayasa Perangkat Lunak.
          </p>
        </div>

        {/* Timeline Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative pl-6 md:pl-8 border-l-2 border-indigo-100 dark:border-zinc-800 space-y-12 max-w-3xl mx-auto"
        >
          {EDUCATION_DATA.map((edu, idx) => {
            const isLatest = idx === 0;
            return (
              <motion.div
                key={edu.id}
                variants={itemVariants}
                className="relative group"
              >
                {/* Timeline Dot Indicator */}
                <div
                  className={`absolute -left-[31px] md:-left-[39px] top-1.5 h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all bg-white dark:bg-black ${
                    isLatest
                      ? "border-cyan-500 text-cyan-500 ring-4 ring-cyan-400/10 dark:ring-cyan-500/10"
                      : "border-zinc-300 dark:border-zinc-700 text-zinc-400"
                  }`}
                >
                  <Award size={12} className={isLatest ? "animate-pulse" : ""} />
                </div>

                {/* Main Card Content */}
                <div className="p-6 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-slate-50/50 dark:bg-black/40 hover:border-indigo-500/20 dark:hover:border-cyan-500/20 hover:shadow-md transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      {/* Degree Name */}
                      <h3 className="text-lg md:text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                        {edu.degree}
                      </h3>
                      {/* Institution */}
                      <p className="text-sm font-medium text-indigo-600 dark:text-cyan-400">
                        {edu.institution}
                      </p>
                    </div>

                    {/* Metadata Badges */}
                    <div className="flex items-center space-x-2 self-start md:self-center font-mono">
                      <div className="flex items-center space-x-1.5 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 px-3 py-1 rounded text-xs">
                        <Calendar size={12} />
                        <span>{edu.period}</span>
                      </div>
                      
                      <div
                        className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded text-xs font-semibold ${
                          edu.status === "Aktif"
                            ? "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-400 border border-cyan-200/20"
                            : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200/20"
                        }`}
                      >
                        <CheckCircle size={10} />
                        <span>{edu.status}</span>
                      </div>
                    </div>
                  </div>

                  {/* Major Details */}
                  {edu.major && (
                    <div className="mb-3">
                      <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
                        Keilmuan Utama:
                      </span>
                      <span className="text-sm text-zinc-700 dark:text-zinc-300 font-medium">
                        {edu.major}
                      </span>
                    </div>
                  )}

                  {/* Description Box */}
                  <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed pt-2 border-t border-zinc-100 dark:border-zinc-900/60">
                    {edu.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Technical Competency Highlights */}
        <div className="mt-16 text-center max-w-lg mx-auto">
          <p className="text-xs font-mono text-zinc-400">
            FOKUS TEKNIKAL: Web Engineering • Software Architectures • Database Management
          </p>
        </div>

      </div>
    </section>
  );
}
