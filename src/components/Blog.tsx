import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Heart, Calendar, Clock, ChevronRight, User, CornerDownRight, X, ArrowLeft, Send } from "lucide-react";
import { INITIAL_BLOG_POSTS } from "../data";
import { BlogPost, Comment } from "../types";

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  // Comment Form inputs
  const [authorName, setAuthorName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");

  // Load from local storage or default seed data
  useEffect(() => {
    const saved = localStorage.getItem("nextsuxd_blog_posts");
    if (saved) {
      try {
        setPosts(JSON.parse(saved));
      } catch (e) {
        setPosts(INITIAL_BLOG_POSTS);
      }
    } else {
      setPosts(INITIAL_BLOG_POSTS);
    }
  }, []);

  // Save changes to local storage whenever state changes
  const savePosts = (updatedPosts: BlogPost[]) => {
    setPosts(updatedPosts);
    localStorage.setItem("nextsuxd_blog_posts", JSON.stringify(updatedPosts));
  };

  const categories = useMemo(() => {
    const set = new Set(posts.map((p) => p.category));
    return ["Semua", ...Array.from(set)];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory = selectedCategory === "Semua" || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  // Handle Incremental Like
  const handleLike = (postId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = posts.map((post) => {
      if (post.id === postId) {
        return { ...post, likes: post.likes + 1 };
      }
      return post;
    });
    savePosts(updated);
    
    // Update currently open detail post state if necessary
    if (selectedPost && selectedPost.id === postId) {
      setSelectedPost((prev) => prev ? { ...prev, likes: prev.likes + 1 } : null);
    }
  };

  // Submit Comments
  const handleAddComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !commentText.trim()) {
      setCommentError("Mohon isi nama dan komentar Anda.");
      return;
    }

    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      author: authorName.trim(),
      text: commentText.trim(),
      date: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),
    };

    const updated = posts.map((post) => {
      if (post.id === postId) {
        const withComment = {
          ...post,
          comments: [...post.comments, newComment],
        };
        // Also sync the modal view state
        setSelectedPost(withComment);
        return withComment;
      }
      return post;
    });

    savePosts(updated);
    setAuthorName("");
    setCommentText("");
    setCommentError("");
  };

  return (
    <section
      id="blog"
      className="py-20 bg-white dark:bg-zinc-950 transition-colors border-t border-zinc-100 dark:border-zinc-900/40"
    >
      <div className="max-w-6xl mx-auto px-5">
        
        {/* Section Heading */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/20 text-cyan-700 dark:text-cyan-400 text-xs font-mono mb-3"
          >
            <MessageSquare size={14} />
            <span>Kanal Opini & Tech</span>
          </motion.div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Blog Interaktif
          </h2>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
            Tulis masukan, sukai artikel favoritmu, dan mari berdiskusi tentang tren teknologi web termutakhir.
          </p>
        </div>

        {/* Search & Categories Tabs bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-zinc-200/50 dark:border-zinc-800/50">
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? "bg-cyan-500 text-black font-semibold shadow-sm"
                      : "bg-slate-50 border border-zinc-200 text-zinc-600 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-450 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="max-w-xs w-full">
            <input
              type="text"
              placeholder="Cari artikel blog..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs md:text-sm px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-slate-50 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Main Grid View */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="group flex flex-col justify-between bg-zinc-50/50 dark:bg-black/20 border border-zinc-100 dark:border-zinc-900/60 rounded-xl p-6 hover:shadow-lg transition-all"
            >
              <div>
                {/* Meta stats */}
                <div className="flex items-center space-x-3 text-[10px] font-mono text-zinc-400 mb-3">
                  <span className="flex items-center space-x-1">
                    <Calendar size={12} />
                    <span>{post.date}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center space-x-1">
                    <Clock size={12} />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                {/* Post click header */}
                <h3
                  onClick={() => setSelectedPost(post)}
                  className="text-lg font-bold text-zinc-950 dark:text-white hover:text-cyan-500 dark:hover:text-cyan-400 cursor-pointer line-clamp-2 transition-colors duration-200"
                >
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs md:text-sm text-zinc-650 dark:text-zinc-400 mt-3 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                {/* Tags inside card */}
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono font-medium text-indigo-700 bg-indigo-50 dark:text-cyan-300 dark:bg-cyan-500/5 px-2 py-0.5 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom widgets bar */}
              <div className="flex items-center justify-between pt-4 mt-6 border-t border-zinc-200/50 dark:border-zinc-900/60">
                <div className="flex items-center space-x-4">
                  {/* Likes static button */}
                  <button
                    onClick={(e) => handleLike(post.id, e)}
                    className="flex items-center space-x-1 group/like text-zinc-500 hover:text-rose-500 dark:text-zinc-400 dark:hover:text-rose-400 transition-colors text-xs cursor-pointer"
                  >
                    <Heart size={14} className="fill-transparent group-hover/like:fill-rose-500 transition-all scale-100 group-active/like:scale-120" />
                    <span>{post.likes}</span>
                  </button>

                  {/* Comments count */}
                  <span className="flex items-center space-x-1 text-zinc-550 dark:text-zinc-450 text-xs">
                    <MessageSquare size={14} />
                    <span>{post.comments.length}</span>
                  </span>
                </div>

                <button
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center space-x-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-cyan-400 dark:hover:text-cyan-300 cursor-pointer"
                >
                  <span>Baca</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Empty blog state fallback */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16 bg-zinc-50 dark:bg-zinc-900/10 rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 max-w-sm mx-auto">
            <p className="text-zinc-500 dark:text-zinc-400 text-sm font-mono">
              Tidak ada tulisan artikel yang sesuai filter.
            </p>
          </div>
        )}

        {/* Detailed Article Modal Layer Overlay */}
        <AnimatePresence>
          {selectedPost && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-900 rounded-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto shadow-2xl relative"
              >
                {/* Back / Close buttons bar */}
                <div className="sticky top-0 bg-white/95 dark:bg-zinc-950/95 border-b border-zinc-100 dark:border-zinc-900 p-4 flex items-center justify-between z-10">
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="inline-flex items-center space-x-2 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                  >
                    <ArrowLeft size={16} />
                    <span>Kembali ke Blog</span>
                  </button>

                  <button
                    onClick={() => setSelectedPost(null)}
                    className="p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Article Detailed Body */}
                <div className="p-6 md:p-8 space-y-6">
                  
                  {/* Category Title Metadata */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-[10px] font-bold font-mono tracking-wider uppercase text-cyan-500 bg-cyan-50 dark:bg-cyan-500/10 px-2.5 py-0.5 rounded">
                        {selectedPost.category}
                      </span>
                      <div className="flex items-center space-x-1.5 text-xs font-mono text-zinc-400">
                        <Calendar size={12} />
                        <span>{selectedPost.date}</span>
                        <span>•</span>
                        <Clock size={12} />
                        <span>{selectedPost.readTime}</span>
                      </div>
                    </div>
                    
                    <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
                      {selectedPost.title}
                    </h1>
                  </div>

                  {/* Body Content with splits formatting */}
                  <div className="text-zinc-700 dark:text-zinc-300 text-sm md:text-base leading-relaxed space-y-4 whitespace-pre-wrap font-sans border-b border-zinc-200/60 dark:border-zinc-800/60 pb-8">
                    {selectedPost.content}
                  </div>

                  {/* Likes Interactive Heart Button */}
                  <div className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-900/60 pb-6">
                    <div className="flex items-center space-x-3.5">
                      <button
                        onClick={() => handleLike(selectedPost.id)}
                        className="flex items-center space-x-2 bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-450 dark:hover:bg-rose-500/20 px-4 py-2 rounded-lg cursor-pointer transition-all active:scale-95 text-sm font-semibold"
                      >
                        <Heart size={16} className="fill-rose-600 dark:fill-rose-450" />
                        <span>Sukai Artikel ({selectedPost.likes})</span>
                      </button>
                    </div>

                    <div className="text-xs font-mono text-zinc-400">
                      Diskusi: {selectedPost.comments.length} Komentar
                    </div>
                  </div>

                  {/* Comments list rendering */}
                  <div className="space-y-6">
                    <h3 className="text-base md:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                      <MessageSquare size={16} className="text-cyan-400" />
                      <span>Kotak Diskusi</span>
                    </h3>

                    <div className="space-y-4">
                      {selectedPost.comments.length > 0 ? (
                        selectedPost.comments.map((comm) => (
                          <div
                            key={comm.id}
                            className="flex space-x-3 bg-zinc-50/70 dark:bg-black/30 border border-zinc-100 dark:border-zinc-900 p-4 rounded-xl"
                          >
                            <div className="p-2 h-9 w-9 rounded-full bg-cyan-100 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold text-sm shrink-0">
                              <User size={16} />
                            </div>
                            <div className="space-y-1 w-full">
                              <div className="flex items-center justify-between">
                                <h4 className="text-xs md:text-sm font-bold text-zinc-900 dark:text-white">
                                  {comm.author}
                                </h4>
                                <span className="text-[10px] font-mono text-zinc-400">
                                  {comm.date}
                                </span>
                              </div>
                              <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                                {comm.text}
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-zinc-450 dark:text-zinc-500 font-mono italic">
                          Belum ada argumen diskusi. Jadilah yang pertama memberikan masukan!
                        </p>
                      )}
                    </div>

                    {/* New Comment submission form */}
                    <form
                      onSubmit={(e) => handleAddComment(selectedPost.id, e)}
                      className="bg-zinc-50/50 dark:bg-black/10 border border-zinc-100 dark:border-zinc-900 p-5 rounded-xl space-y-4 mt-6"
                    >
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                        Tambahkan Pendapat Anda:
                      </h4>

                      {commentError && (
                        <p className="text-xs text-rose-500 font-mono">{commentError}</p>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="block text-[11px] font-mono text-zinc-500 font-semibold">Nama Lengkap</label>
                          <input
                            type="text"
                            placeholder="Contoh: Akmal F."
                            value={authorName}
                            onChange={(e) => setAuthorName(e.target.value)}
                            className="w-full text-xs pl-3 pr-3 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] font-mono text-zinc-500 font-semibold">Tanggapan Komentar</label>
                        <textarea
                          rows={3}
                          placeholder="Tuliskan argumen atau feedback Anda..."
                          value={commentText}
                          onChange={(e) => setCommentText(e.target.value)}
                          className="w-full text-xs p-3 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900 text-zinc-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-transparent resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex items-center space-x-1.5 bg-zinc-900 hover:bg-black dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-black font-semibold text-xs py-2.5 px-4 rounded-lg cursor-pointer"
                      >
                        <span>Kirim Tanggapan</span>
                        <Send size={12} />
                      </button>
                    </form>
                  </div>

                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
