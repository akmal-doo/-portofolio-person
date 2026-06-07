import { motion } from "motion/react";
import { ArrowRight, Mail, Phone, Github, Instagram, MessageCircle, Send, Globe } from "lucide-react";
import { SOCIAL_LINKS } from "../data";

export default function Hero() {
  const emailLink = SOCIAL_LINKS.find((l) => l.platform === "email");
  const waLink = SOCIAL_LINKS.find((l) => l.platform === "whatsapp");
  const igLink = SOCIAL_LINKS.find((l) => l.platform === "instagram");
  const ghLink = SOCIAL_LINKS.find((l) => l.platform === "github");
  const ttLink = SOCIAL_LINKS.find((l) => l.platform === "tiktok");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-slate-50 dark:bg-black"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-cyan-400/10 dark:bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content Left */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            {/* Status Indicator */}
            <motion.div
              variants={itemVariants}
              className="inline-flex self-start items-center space-x-2 bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-950 px-3 py-1 rounded-full"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span className="text-xs font-mono font-medium text-indigo-700 dark:text-cyan-400">
                Tersedia untuk Pekerjaan Jasa & Kolaborasi
              </span>
            </motion.div>

            {/* Typography Heading */}
            <div className="space-y-2">
              <motion.h4
                variants={itemVariants}
                className="text-base md:text-lg font-mono font-medium text-indigo-600 dark:text-indigo-400"
              >
                Halo semuanya, saya
              </motion.h4>
              <motion.h1
                variants={itemVariants}
                className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-950 dark:text-white"
              >
                Nextsu<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">XD</span>
              </motion.h1>
              <motion.h2
                variants={itemVariants}
                className="text-xl sm:text-2xl font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Full-Stack Developer & Designer Kreatif
              </motion.h2>
            </div>

            {/* Introduction paragraph */}
            <motion.p
              variants={itemVariants}
              className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl"
            >
              Saya adalah pengembang perangkat lunak independen yang berkomitmen merancang antarmuka digital minimalis berkinerja tinggi. Mengombinasikan estetika visual mutakhir dengan performa kode bersih serta solusi interaktif bertenaga tinggi.
            </motion.p>

            {/* Direct contact badges */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs md:text-sm font-mono"
            >
              <div className="flex items-center space-x-2.5 text-zinc-700 dark:text-zinc-300">
                <div className="p-1.5 rounded bg-zinc-200/50 dark:bg-zinc-800/50 text-indigo-500">
                  <Mail size={16} />
                </div>
                <span>bahrulilmiizzudin18@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2.5 text-zinc-700 dark:text-zinc-300">
                <div className="p-1.5 rounded bg-zinc-200/50 dark:bg-zinc-800/50 text-cyan-500">
                  <Phone size={16} />
                </div>
                <span>+62 889-8565-1476</span>
              </div>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 pt-3"
            >
              <button
                id="cta-whatsapp-hero"
                onClick={() => window.open(waLink?.url, "_blank")}
                className="relative inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-medium text-sm md:text-base py-3 px-6 rounded-xl hover:shadow-lg hover:shadow-cyan-500/20 active:scale-98 transition-all cursor-pointer"
              >
                <span>Hubungi Saya Langsung</span>
                <MessageCircle size={18} />
              </button>
              
              <button
                id="cta-blog-hero"
                onClick={() => handleScrollToSection("blog")}
                className="inline-flex items-center space-x-2 border border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white font-medium text-sm md:text-base py-3 px-6 rounded-xl transition-all cursor-pointer"
              >
                <span>Baca Blog Interaktif</span>
                <ArrowRight size={16} />
              </button>
            </motion.div>

            {/* Social Media Integration */}
            <motion.div variants={itemVariants} className="pt-4 flex flex-col space-y-2">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
                Media Sosial Terintegrasi:
              </span>
              <div className="flex items-center gap-3">
                {ghLink && (
                  <a
                    id="hero-github-link"
                    href={ghLink.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-500 dark:hover:text-cyan-400 transition-colors"
                    title="NextsuXD Github"
                  >
                    <Github size={20} />
                  </a>
                )}
                {igLink && (
                  <a
                    id="hero-instagram-link"
                    href={igLink.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-500 dark:hover:text-cyan-400 transition-colors"
                    title="NextsuXD Instagram"
                  >
                    <Instagram size={20} />
                  </a>
                )}
                {ttLink && (
                  <a
                    id="hero-tiktok-link"
                    href={ttLink.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-500 dark:hover:text-cyan-400 transition-colors flex items-center justify-center font-bold text-sm tracking-tighter"
                    title="NextsuXD TikTok"
                  >
                    {/* Custom aesthetic TikTok look inside standard container */}
                    <span className="font-mono text-xs">TIKTOK</span>
                  </a>
                )}
                <a
                  id="hero-web-link"
                  href="#home"
                  className="p-2.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-indigo-500 dark:hover:text-cyan-400 transition-colors"
                  title="Portfolio Web"
                >
                  <Globe size={20} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Avatar Right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 15, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center items-center"
          >
            <div className="relative group w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96">
              {/* Outer decorative ring */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-2xl blur-md opacity-75 group-hover:opacity-100 group-hover:blur-lg transition duration-700" />
              
              {/* Image Frame Container */}
              <div className="relative w-full h-full bg-zinc-950 rounded-2xl overflow-hidden p-1.5 flex items-center justify-center">
                <img
                  src="/src/assets/images/user_avatar_1780828896405.png"
                  alt="Avatar NextsuXD - Bahrul Ilmi Izzudin"
                  className="w-full h-full object-cover rounded-xl transition duration-500 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Tech stats floating overlays */}
                <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-cyan-500/30 text-[10px] font-mono text-cyan-400 z-20 flex items-center space-x-1">
                  <span>LOC: Semarang, ID</span>
                </div>
                <div className="absolute top-4 right-4 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-indigo-500/30 text-[10px] font-mono text-indigo-300 z-20 flex items-center space-x-1">
                  <span>ROLE: Full Stack</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
