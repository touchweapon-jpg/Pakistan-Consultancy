import React, { useState, useEffect } from 'react';
import { BookOpen, Calendar, ChevronRight, Clock, Search, Share2, Tag, User, ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PageType, BlogPost } from '../types';
import { blogPosts } from '../data/blog';

interface BlogViewProps {
  selectedPostId?: string;
  onPageChange: (page: PageType, param?: string) => void;
}

export default function BlogView({ selectedPostId, onPageChange }: BlogViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPost, setCurrentPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    if (selectedPostId) {
      const found = blogPosts.find((p) => p.id === selectedPostId);
      if (found) {
        setCurrentPost(found);
        
        // Dynamically inject SEO Title, Meta Desc, and Schema Markup for Crawler optimization!
        document.title = found.seoTitle;
        
        // Remove existing schema scripts
        const oldSchema = document.getElementById('blog-json-ld');
        if (oldSchema) oldSchema.remove();

        // Create script tag for JSON-LD schema markup
        const schemaScript = document.createElement('script');
        schemaScript.id = 'blog-json-ld';
        schemaScript.type = 'application/ld+json';
        schemaScript.text = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          'headline': found.title,
          'alternativeHeadline': found.seoTitle,
          'genre': found.category,
          'keywords': found.tags.join(' '),
          'wordcount': found.content.split(' ').length,
          'publisher': {
            '@type': 'Organization',
            'name': 'Vertex Global Solutions'
          },
          'datePublished': '2026-06-28',
          'description': found.metaDesc,
          'articleBody': found.content,
          'author': {
            '@type': 'Person',
            'name': found.author.name
          }
        });
        document.head.appendChild(schemaScript);
      }
    } else {
      setCurrentPost(null);
      document.title = "FBR & SECP Tax Blog - Regulatory Compliance Guide Pakistan";
    }
  }, [selectedPostId]);

  const navigateTo = (page: PageType, param?: string) => {
    onPageChange(page, param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categories = ['All', 'SECP', 'Income Tax', 'Sales Tax', 'Import Export'];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory || (selectedCategory === 'SECP' && post.category === 'SECP');
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Dedicated Detail Reading View
  if (currentPost) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 pt-10 space-y-8 animate-in fade-in duration-200">
        
        {/* Breadcrumb & Navigation Back */}
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <button
            onClick={() => navigateTo('blog')}
            className="hover:text-indigo-600 cursor-pointer flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Blog Directory
          </button>
          <span>/</span>
          <span className="text-slate-400 capitalize">{currentPost.category}</span>
          <span>/</span>
          <span className="text-slate-800 font-semibold truncate max-w-xs">{currentPost.title}</span>
        </div>

        {/* Article Header */}
        <div className="space-y-4">
          <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
            {currentPost.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight font-sans">
            {currentPost.title}
          </h1>
          
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-indigo-600" />
              <span className="font-semibold text-slate-700">{currentPost.author.name}</span>
              <span className="text-slate-400">({currentPost.author.role})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              <span>Published: {currentPost.date}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>{currentPost.readTime}</span>
            </div>
          </div>
        </div>

        {/* Persuasive Article Body Content */}
        <article className="prose prose-slate max-w-none text-slate-700 text-sm md:text-base leading-relaxed space-y-6 whitespace-pre-line">
          {currentPost.content}
        </article>

        {/* Tag Badges */}
        <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> Filed under:
          </span>
          {currentPost.tags.map((tag, idx) => (
            <span
              key={idx}
              className="bg-slate-50 border border-slate-200 text-slate-600 text-[11px] font-medium px-2.5 py-1 rounded-md"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Disclaimer / Call to Action inside post */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 space-y-4">
          <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
            Need Expert Representation on this Case?
          </h4>
          <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
            FBR and SECP rules in Pakistan can receive sudden, retroactive revisions via statutory notifications (SROs). Do not act on static articles alone. Let our senior legal partners guide your specific case to guarantee compliance.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigateTo('contact')}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg shadow-sm cursor-pointer transition-all flex items-center gap-1.5"
            >
              Book Free Case Audit <ArrowUpRight className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-lg shadow-sm cursor-pointer transition-all"
            >
              WhatsApp Support
            </a>
          </div>
        </div>

      </div>
    );
  }

  // Blog Directory Listing View
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-10 space-y-12">
      
      {/* Upper Title banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest block">
          Tax Intelligence Hub
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
          FBR Circulars, SECP Guides, & Business Slabs Decoded
        </h1>
        <p className="text-slate-500 text-xs md:text-sm">
          Keep your business compliant. We translate complex tax laws, provincial levies, and trademark codes into clear, actionable guidelines written by certified FCAs.
        </p>
      </div>

      {/* Categories Selector & Search Row */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
        
        {/* Category Pill Filters */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Keyword Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search keywords e.g. WeBOC, SMC, ATL..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
          />
        </div>

      </div>

      {/* Directory Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => navigateTo('blog-detail', post.id)}
              className="bg-white rounded-2xl border border-slate-150 overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="p-6 md:p-8 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="text-slate-400 text-[11px] font-medium">{post.readTime}</span>
                </div>
                
                <h3 className="text-sm md:text-base font-extrabold text-slate-950 group-hover:text-indigo-600 transition-all leading-snug">
                  {post.title}
                </h3>
                
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Lower info block */}
              <div className="p-6 md:p-8 pt-0 mt-auto border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-500">
                    {post.author.name[0]}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-600">{post.author.name}</span>
                </div>
                <span className="text-[10px] font-bold text-indigo-600 group-hover:translate-x-1 transition-all inline-flex items-center gap-0.5">
                  Read Guide <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-700">No Articles Found</h3>
          <p className="text-slate-500 text-xs mt-1">
            Try adjusting your category search filters or use a different keyword.
          </p>
        </div>
      )}

    </div>
  );
}
