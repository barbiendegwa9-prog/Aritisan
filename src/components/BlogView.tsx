import React, { useState } from 'react';
import { Search, Hash, Heart, MessageSquare, PlusCircle, ArrowLeft, Send } from 'lucide-react';
import { BlogPost, BlogComment } from '../types';

interface BlogViewProps {
  blogs: BlogPost[];
  onAddComment: (postId: string, comment: BlogComment) => void;
  onLikePost: (postId: string) => void;
}

export default function BlogView({ blogs, onAddComment, onLikePost }: BlogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePostId, setActivePostId] = useState<string | null>(null);

  // New Comment form states
  const [commentAuthor, setCommentAuthor] = useState<string>('');
  const [commentText, setCommentText] = useState<string>('');
  const [commentError, setCommentError] = useState<string>('');

  const categories = ['All', 'Baking Tips', 'New Products', 'News', 'Events'];

  // Filter blog posts
  const filteredBlogs = blogs.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activePost = blogs.find(b => b.id === activePostId);

  const handleCommentSubmit = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!commentAuthor.trim() || !commentText.trim()) {
      setCommentError('Please fill in both your Name and the Comment message.');
      return;
    }

    const newComment: BlogComment = {
      id: `comm_${Date.now()}`,
      author: commentAuthor,
      content: commentText,
      date: new Date().toISOString().split('T')[0]
    };

    onAddComment(postId, newComment);
    setCommentAuthor('');
    setCommentText('');
    setCommentError('');
  };

  return (
    <div className="space-y-16 pb-20 animate-fadeIn" id="blog-news-section">
      
      {/* Blog Landing Hero */}
      <section className="bg-amber-100/35 border-b border-amber-100 py-12 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">The Baker's Journal</span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
            Baking Tips, Launches & Bakery News
          </h1>
          <p className="max-w-xl mx-auto text-stone-600 text-xs sm:text-sm leading-relaxed">
            Read expert sourdough formulas, safety checklists, wedding cake drafts, and sweet confectionery announcements straight from our chef's oven space.
          </p>
        </div>
      </section>

      {activePostId && activePost ? (
        
        /* SINGLE PAGE ARTICLE VIEW */
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Back button link */}
          <button
            onClick={() => setActivePostId(null)}
            className="inline-flex items-center space-x-2 text-xs font-bold text-bento-brown hover:text-amber-900 hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Journal grid</span>
          </button>

          {/* Featured Image */}
          <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl border border-bento-brown/10 bg-stone-50">
            <img 
              referrerPolicy="no-referrer"
              src={activePost.imageUrl} 
              alt={activePost.title} 
              className="h-full w-full object-cover"
            />
          </div>

          {/* Article Header Metadata */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-lg bg-bento-beige border border-bento-brown/20 px-2.5 py-1 text-bento-brown font-bold font-mono">
                {activePost.category}
              </span>
              <span className="text-stone-400 font-mono">Published • {activePost.date}</span>
              <span className="text-stone-400">• By {activePost.author}</span>
            </div>
            <h2 className="font-display text-2xl font-extrabold text-stone-950 sm:text-3xl md:text-4xl">
              {activePost.title}
            </h2>
          </div>

          {/* Core Markdown-style content spaces */}
          <div className="whitespace-pre-line text-xs sm:text-sm text-stone-700 leading-relaxed font-sans space-y-4 border-b border-stone-200/60 pb-10">
            {activePost.content}
          </div>

          {/* Article Engagement Metrics */}
          <div className="flex items-center space-x-6 pb-8 border-b border-stone-200/50">
            <button
              onClick={() => onLikePost(activePost.id)}
              className="flex items-center space-x-2 text-xs font-bold text-stone-500 hover:text-rose-600 transition-colors cursor-pointer group"
              title="Like this article"
            >
              <Heart className="h-5 w-5 text-stone-400 group-hover:text-rose-600 group-hover:scale-110 group-hover:fill-current transition-all" />
              <span>{activePost.likes} Likes</span>
            </button>
            <span className="flex items-center space-x-2 text-xs text-stone-400">
              <MessageSquare className="h-5 w-5" />
              <span>{activePost.comments.length} Comments</span>
            </span>
          </div>

          {/* COMMENTS FEED SEGMENT */}
          <section className="space-y-8" id="article-comments">
            <h3 className="font-display text-lg font-bold text-stone-950">
              User Conversation ({activePost.comments.length})
            </h3>

            {/* Existing Comments List */}
            {activePost.comments.length === 0 ? (
              <p className="text-xs italic text-stone-500 bg-stone-50 rounded-xl p-4 border border-dashed border-stone-200">
                No comments written yet. Be the very first to share your thoughts on these baking tips!
              </p>
            ) : (
              <div className="space-y-4" id="comments-list">
                {activePost.comments.map((comm) => (
                  <div key={comm.id} className="rounded-xl border border-stone-100 bg-stone-50/50 p-5 space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold">
                      <span className="text-stone-900">{comm.author}</span>
                      <span className="text-stone-400 font-mono text-[10px]">{comm.date}</span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed font-sans">
                      "{comm.content}"
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Comment Form */}
            <form onSubmit={(e) => handleCommentSubmit(e, activePost.id)} className="rounded-3xl border border-bento-brown/10 bg-bento-beige/40 p-6 space-y-4">
              <h4 className="font-display text-sm font-bold text-stone-900">Add Public Comment</h4>
              
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Your Full Name</label>
                  <input
                    type="text"
                    value={commentAuthor}
                    onChange={(e) => setCommentAuthor(e.target.value)}
                    placeholder="E.g. Chef Jane"
                    className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:border-bento-brown focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Your comment Message</label>
                <textarea
                  rows={3}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Ask a yeast fermentation question or comment on allergen safety structures here..."
                  className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:border-bento-brown focus:outline-none"
                />
              </div>

              {commentError && (
                <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200/40 rounded px-2.5 py-1">
                  ⚠️ {commentError}
                </p>
              )}

              <button
                type="submit"
                id="comment-submit-btn"
                className="rounded-full bg-stone-950 px-5 py-2.5 text-xs font-bold text-white uppercase hover:bg-stone-850 transition-colors inline-flex items-center space-x-1 cursor-pointer"
              >
                <span>Post Comment</span>
                <Send className="h-3.5 w-3.5" />
              </button>

            </form>

          </section>

        </article>

      ) : (
        
        /* BLOG GRID FEED VIEW */
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Controls Bar */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-b border-stone-200/50 pb-8">
            
            {/* Category selection */}
            <div className="flex flex-wrap gap-1.5 overflow-x-auto min-w-0" id="blog-category-tabs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-2xl px-5 py-2 text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-bento-brown text-white shadow-xs'
                      : 'bg-white text-stone-700 hover:bg-stone-55 border border-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Keyword search box */}
            <div className="relative min-w-[260px]">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search baking tips, HACCP, recipe news..."
                className="w-full rounded-2xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-xs shadow-xs focus:border-bento-brown focus:outline-none"
              />
            </div>

          </div>

          {/* Articles Grid */}
          {filteredBlogs.length === 0 ? (
            <div className="text-center py-20 bg-stone-55 rounded-3xl border border-dashed border-stone-250">
              <MessageSquare className="h-10 w-10 text-stone-400/40 mx-auto" />
              <h3 className="font-display text-base font-bold text-stone-900 mt-2">No Articles Found</h3>
              <p className="text-xs text-stone-500">Try choosing the 'All' tab or searching simpler terms.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((post) => (
                <article 
                  key={post.id}
                  className="flex flex-col rounded-3xl border border-bento-brown/10 bg-white overflow-hidden shadow-xs hover:shadow-md hover:border-bento-brown/20 transition-all"
                >
                  <div className="aspect-video w-full bg-stone-100 overflow-hidden relative">
                    <img 
                      referrerPolicy="no-referrer"
                      src={post.imageUrl} 
                      alt={post.title} 
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-lg bg-bento-brown px-2.5 py-1 text-[8.5px] font-bold text-white uppercase font-mono tracking-wider shadow-md">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 space-y-4">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono text-stone-400">{post.date} • By {post.author}</span>
                      <h3 className="font-display text-base font-bold text-stone-950 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-stone-500 leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-auto pt-4 border-t border-stone-150 flex items-center justify-between">
                      <div className="flex items-center space-x-3 text-stone-400 text-xs">
                        <span className="flex items-center space-x-1.5">
                          <Heart className="h-3.5 w-3.5 text-rose-500" />
                          <span>{post.likes}</span>
                        </span>
                        <span className="flex items-center space-x-1.5">
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>{post.comments.length}</span>
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setActivePostId(post.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-xs font-bold text-bento-brown hover:text-amber-900 hover:underline cursor-pointer"
                      >
                        Read Full Post →
                      </button>
                    </div>

                  </div>
                </article>
              ))}
            </div>
          )}

        </section>
      )}

    </div>
  );
}
