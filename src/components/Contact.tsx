import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MessageSquare, Send, CheckCircle2, Trash2, ShieldQuestion, HelpCircle, ExternalLink } from "lucide-react";
import { SOCIAL_LINKS } from "../data";
import { MessageSubmission } from "../types";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submissions, setSubmissions] = useState<MessageSubmission[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showInbox, setShowInbox] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("nextsuxd_contact_submissions");
    if (saved) {
      try {
        setSubmissions(JSON.parse(saved));
      } catch (e) {
        setSubmissions([]);
      }
    }
  }, []);

  const saveSubmissions = (updated: MessageSubmission[]) => {
    setSubmissions(updated);
    localStorage.setItem("nextsuxd_contact_submissions", JSON.stringify(updated));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Mohon isi field wajib: Nama, Email, dan Pesan Kolaborasi.");
      return;
    }

    const newSub: MessageSubmission = {
      id: `msg_${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subject.trim() || "Pekerjaan Jasa Baru",
      message: message.trim(),
      date: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      unread: true,
    };

    const updated = [newSub, ...submissions];
    saveSubmissions(updated);

    // Reset Form Fields
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");

    // Show Success feedback
    setIsSuccess(true);
    setTimeout(() => setIsSuccess(false), 6000);
  };

  const handleDeleteSub = (id: string) => {
    const updated = submissions.filter((s) => s.id !== id);
    saveSubmissions(updated);
  };

  return (
    <section
      id="contact"
      className="py-20 bg-slate-50 dark:bg-black transition-colors"
    >
      <div className="max-w-6xl mx-auto px-5">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 text-cyan-750 dark:text-cyan-400 text-xs font-mono mb-3"
          >
            <HelpCircle size={14} />
            <span>Pemberdayaan Klien</span>
          </motion.div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Hubungi & Kolaborasi
          </h2>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
            Diskusikan kebutuhan project web, penawaran harga jasa, atau sekadar menyapa secara langsung dengan mudah.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Direct channels left - col-5 */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-xl border border-zinc-200/50 dark:border-zinc-900 bg-white dark:bg-zinc-950/60 space-y-6">
              
              <h3 className="text-base font-bold text-zinc-950 dark:text-white tracking-tight uppercase font-mono text-cyan-550 dark:text-cyan-400">
                Pintu Kontak Instan
              </h3>
              
              <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Butuh respons kilat? Anda dapat membuka obrolan chat Whatsapp otomatis atau langsung mengirimkan email formal ke alamat saya di bawah ini.
              </p>

              {/* Email channel */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-650 dark:text-cyan-400 mt-1 shrink-0">
                  <Mail size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Email Resmi</h4>
                  <a
                    id="contact-email-link"
                    href="mailto:bahrulilmiizzudin18@gmail.com"
                    className="text-sm md:text-base font-semibold text-zinc-900 dark:text-white hover:text-cyan-400 transition-colors flex items-center gap-1.5 break-all"
                  >
                    <span>bahrulilmiizzudin18@gmail.com</span>
                    <ExternalLink size={12} className="shrink-0 text-zinc-400" />
                  </a>
                  <p className="text-xs text-zinc-450 dark:text-zinc-500">Estimasi balasan: kurang dari 24 jam.</p>
                </div>
              </div>

              {/* Phone WhatsApp Channel */}
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-950/20 text-cyan-600 dark:text-cyan-400 mt-1 shrink-0">
                  <Phone size={20} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-mono text-zinc-400 uppercase tracking-wider">WhatsApp Direct</h4>
                  <a
                    id="contact-whatsapp-link"
                    href="https://wa.me/6288985651476?text=Halo%20NextsuXD,%20saya%20tertarik%20untuk%20konsultasi%20mengenai%20project%20web"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm md:text-base font-semibold text-zinc-900 dark:text-white hover:text-cyan-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>+62 889-8565-1476</span>
                    <ExternalLink size={12} className="text-zinc-400" />
                  </a>
                  <p className="text-xs text-zinc-450 dark:text-zinc-500">Klik langsung untuk meluncurkan ruang obrolan WA.</p>
                </div>
              </div>

            </div>

            {/* Submissions Inbox Button inside Contact */}
            {submissions.length > 0 && (
              <div className="p-5 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-white/20 dark:bg-black/30 flex items-center justify-between">
                <div className="space-y-0.5">
                  <h4 className="text-xs font-bold text-zinc-900 dark:text-white">Formulir Terkirim ({submissions.length})</h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Hasil kiriman Anda tercatat di browser lokal ini.</p>
                </div>
                <button
                  onClick={() => setShowInbox(!showInbox)}
                  className="px-3.5 py-1.5 rounded-lg border border-zinc-200 hover:bg-zinc-100 text-zinc-700 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:text-zinc-400 text-xs font-mono cursor-pointer transition-colors"
                >
                  {showInbox ? "Sembunyikan" : "Buka Kotak"}
                </button>
              </div>
            )}

          </div>

          {/* Form input right - col-7 */}
          <div className="lg:col-span-7">
            
            <AnimatePresence mode="wait">
              {showInbox ? (
                /* Interactive Browser Guest Mailbox */
                <motion.div
                  key="inbox"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="p-6 md:p-8 rounded-xl border border-zinc-200/50 dark:border-zinc-900 bg-white dark:bg-zinc-950 space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-900 pb-3">
                    <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-emerald-500 animate-bounce" />
                      <span>Log Obrolan Anda</span>
                    </h3>
                    <button
                      onClick={() => setShowInbox(false)}
                      className="text-xs font-mono text-cyan-500 hover:underline cursor-pointer"
                    >
                      Kembali ke Formulir
                    </button>
                  </div>

                  <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1">
                    {submissions.map((sub) => (
                      <div
                        key={sub.id}
                        className="p-4 rounded-lg bg-slate-50 dark:bg-black/50 border border-zinc-200/40 dark:border-zinc-900 relative group"
                      >
                        <button
                          onClick={() => handleDeleteSub(sub.id)}
                          className="absolute top-4 right-4 p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-400 hover:text-rose-500 transition-colors cursor-pointer"
                          title="Hapus riwayat kiriman"
                        >
                          <Trash2 size={14} />
                        </button>
                        
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono text-zinc-400 block">{sub.date}</span>
                          <span className="block text-xs font-bold text-zinc-900 dark:text-white">Dari: {sub.name} &lt;{sub.email}&gt;</span>
                          {sub.phone && <span className="block text-[11px] font-mono text-cyan-600 dark:text-cyan-400">Tel: {sub.phone}</span>}
                          <span className="block text-sm font-semibold text-indigo-600 dark:text-indigo-400 mt-2">Subjek: {sub.subject}</span>
                          <p className="text-xs md:text-sm text-zinc-650 dark:text-zinc-350 bg-white dark:bg-black p-3 rounded border border-zinc-100 dark:border-zinc-900 mt-2 whitespace-pre-wrap leading-relaxed">
                            {sub.message}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                /* Main Interactive Form Body */
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="p-6 md:p-8 rounded-xl border border-zinc-200/50 dark:border-zinc-900 bg-white dark:bg-zinc-950 space-y-6"
                >
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                      Formulir Kontak Portofolio
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Isi detail rencana sistem atau project Anda di bawah ini secara ringkas.
                    </p>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-lg text-xs font-mono bg-rose-50 dark:bg-rose-950/10 border border-rose-200/30 text-rose-500">
                      {errorMsg}
                    </div>
                  )}

                  {isSuccess && (
                    <div className="p-4 rounded-xl text-xs md:text-sm bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/30 text-emerald-650 dark:text-emerald-400 flex items-center gap-2">
                      <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                      <div>
                        <strong>Pesan Terkirim!</strong> Tanggapan Anda telah tercatat dengan aman pada mailbox browser lokal NextsuXD.
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono text-zinc-500 font-bold uppercase tracking-wider">
                          Nama Anda <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: bahroel"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full text-xs md:text-sm px-3.5 py-2.5 border border-zinc-200 dark:border-zinc-850 rounded-lg bg-slate-50/50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                        />
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono text-zinc-500 font-bold uppercase tracking-wider">
                          Email Aktif <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="namamu@domain.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full text-xs md:text-sm px-3.5 py-2.5 border border-zinc-200 dark:border-zinc-850 rounded-lg bg-slate-50/50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Phone Number */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono text-zinc-500 font-bold uppercase tracking-wider">
                          Nomor Telepon
                        </label>
                        <input
                          type="tel"
                          placeholder="Contoh: +62 812-345-678"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full text-xs md:text-sm px-3.5 py-2.5 border border-zinc-200 dark:border-zinc-850 rounded-lg bg-slate-50/50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                        />
                      </div>

                      {/* Subject */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-mono text-zinc-500 font-bold uppercase tracking-wider">
                          Subjek Diskusi
                        </label>
                        <input
                          type="text"
                          placeholder="Tawaran Kerjasama / Konsultasi"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full text-xs md:text-sm px-3.5 py-2.5 border border-zinc-200 dark:border-zinc-850 rounded-lg bg-slate-50/50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-cyan-400"
                        />
                      </div>

                    </div>

                    {/* Message body */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono text-zinc-500 font-bold uppercase tracking-wider">
                        Detail Pesan Kolaborasi <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Uraikan detail project Anda, fitur rancangan, serta koordinasi waktu..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full text-xs md:text-sm p-3.5 border border-zinc-200 dark:border-zinc-850 rounded-lg bg-slate-50/50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-cyan-400 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center space-x-2 bg-zinc-900 hover:bg-black dark:bg-cyan-500 dark:text-black dark:hover:bg-cyan-400 text-white font-bold text-xs md:text-sm py-3 px-6 rounded-xl cursor-pointer transition-colors active:scale-99"
                    >
                      <span>Kirim Formulir Sekarang</span>
                      <Send size={15} />
                    </button>

                  </form>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
