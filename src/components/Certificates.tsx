import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, ExternalLink, Search, Filter, ShieldCheck } from "lucide-react";
import { CERTIFICATES_DATA } from "../data";

export default function Certificates() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    const list = new Set(CERTIFICATES_DATA.map((c) => c.category));
    return ["Semua", ...Array.from(list)];
  }, []);

  const filteredCertificates = useMemo(() => {
    return CERTIFICATES_DATA.filter((cert) => {
      const matchesCategory = selectedCategory === "Semua" || cert.category === selectedCategory;
      const matchesSearch =
        cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="certificates"
      className="py-20 bg-slate-50 dark:bg-black transition-colors"
    >
      <div className="max-w-6xl mx-auto px-5">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-cyan-400 text-xs font-mono mb-3"
          >
            <ShieldCheck size={14} />
            <span>Sertifikasi Profesional</span>
          </motion.div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Sertifikat & Lisensi
          </h2>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
            Bukti kompetensi teknis terverifikasi dari berbagai lembaga bersertifikasi nasional maupun global.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-zinc-200/60 dark:border-zinc-800/60">
          
          {/* Categories Tab list */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg cursor-pointer transition-all ${
                    isActive
                      ? "bg-indigo-600 text-white dark:bg-cyan-500 dark:text-black font-semibold shadow-sm"
                      : "bg-white border border-zinc-200 hover:border-zinc-300 text-zinc-600 dark:bg-zinc-900 dark:border-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-400"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box inputs */}
          <div className="relative max-w-xs w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-400 pointer-events-none">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Cari sertifikasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs md:text-sm pl-10 pr-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 dark:focus:ring-cyan-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Certificates Grid List */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCertificates.map((cert) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="group flex flex-col justify-between bg-white dark:bg-zinc-900/65 border border-zinc-200/60 dark:border-zinc-800/60 rounded-xl p-5 hover:shadow-lg dark:hover:border-cyan-400/30 transition-all hover:-translate-y-1"
              >
                <div>
                  {/* Category tag */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block text-[10px] font-bold font-mono tracking-wider uppercase text-cyan-500 bg-cyan-50 dark:bg-cyan-500/10 px-2 py-0.5 rounded">
                      {cert.category}
                    </span>
                    <Award size={18} className="text-zinc-300 dark:text-zinc-700 group-hover:text-cyan-400 transition-colors" />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors">
                    {cert.title}
                  </h3>

                  {/* Issuer */}
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 font-medium">
                    {cert.issuer}
                  </p>

                  {/* Credential ID */}
                  {cert.credentialId && (
                    <p className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 mt-3 bg-zinc-50 dark:bg-zinc-950 px-2 py-1 rounded select-all">
                      ID Kredensial: {cert.credentialId}
                    </p>
                  )}
                </div>

                {/* Footer and Url link */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                  <span className="text-xs font-mono text-zinc-400 font-medium">
                    {cert.date}
                  </span>

                  {cert.credentialUrl && cert.credentialUrl !== "#" ? (
                    <a
                      id={`cert-link-${cert.id}`}
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs flex items-center space-x-1 font-medium text-indigo-600 hover:text-indigo-700 dark:text-cyan-400 dark:hover:text-white transition-colors"
                    >
                      <span>Verifikasi</span>
                      <ExternalLink size={12} />
                    </a>
                  ) : (
                    <span className="text-xs text-zinc-300 dark:text-zinc-700 font-mono">
                      Verifikasi Tertanam
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search Result Fallback */}
        {filteredCertificates.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white dark:bg-zinc-900/10 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 max-w-md mx-auto"
          >
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              Sertifikat yang Anda cari tidak ditemukan. Coba bersihkan pencarian atau filter kategori lainnya.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Semua");
              }}
              className="mt-4 px-4 py-1.5 text-xs font-mono bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-300 rounded cursor-pointer"
            >
              Ubah Parameter
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
}
