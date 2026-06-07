import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Certificates from "./components/Certificates";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import { SOCIAL_LINKS } from "./data";
import { Github, Instagram, Terminal, MessageCircle } from "lucide-react";

function PortfolioContent() {
  const ghLink = SOCIAL_LINKS.find((l) => l.platform === "github");
  const igLink = SOCIAL_LINKS.find((l) => l.platform === "instagram");
  const waLink = SOCIAL_LINKS.find((l) => l.platform === "whatsapp");

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-zinc-900 dark:text-zinc-100 transition-colors duration-350 selection:bg-cyan-400 selection:text-black">
      {/* Responsive Navbar with blur features */}
      <Navbar />

      {/* Main Layout Sections */}
      <main>
        <Hero />
        <Education />
        <Certificates />
        <Blog />
        <Contact />
      </main>

      {/* Minimalist, Clean Footer */}
      <footer className="py-12 bg-white dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-900/60 transition-colors">
        <div className="max-w-6xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo and Tagline */}
          <div className="flex flex-col space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 text-lg font-bold">
              <div className="p-1.5 rounded-md bg-indigo-50 dark:bg-zinc-900 text-indigo-600 dark:text-cyan-400">
                <Terminal size={14} />
              </div>
              <span>Nextsu<span className="text-cyan-500 font-extrabold">XD</span></span>
            </div>
            <p className="text-xs text-zinc-550 dark:text-zinc-500 max-w-sm">
              Portfolio minimalis berlisensi profesional dan pilar pengembangan digital interaktif.
            </p>
          </div>

          {/* Connected Social Shortcuts */}
          <div className="flex items-center space-x-4">
            {ghLink && (
              <a
                id="footer-github-link"
                href={ghLink.url}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                title="GitHub"
              >
                <Github size={18} />
              </a>
            )}
            {igLink && (
              <a
                id="footer-instagram-link"
                href={igLink.url}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                title="Instagram"
              >
                <Instagram size={18} />
              </a>
            )}
            {waLink && (
              <a
                id="footer-whatsapp-link"
                href={waLink.url}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                title="WhatsApp Direct Contact"
              >
                <MessageCircle size={18} />
              </a>
            )}
          </div>

          {/* Legal Claims */}
          <div className="text-center md:text-right space-y-1">
            <p className="text-xs text-zinc-450 dark:text-zinc-500">
              &copy; {new Date().getFullYear()} NextsuXD. Hak Cipta Dilindungi.
            </p>
            <p className="text-[10px] text-zinc-400 font-mono">
              Kota Semarang, Indonesia
            </p>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}

