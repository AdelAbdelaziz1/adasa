import { useState, useEffect } from "react";

const parseContent = (content = "") => {
  if (!content) return [];

  const blocks = content.split("\n\n").filter(Boolean);
  const sections = [];
  let current = null;

  blocks.forEach((block) => {
    const trimmedBlock = block.trim();
    if (trimmedBlock.startsWith("## ")) {
      current = {
        title: trimmedBlock.replace("## ", "").trim(),
        paragraphs: [],
      };
      sections.push(current);
    } else if (current) {
      current.paragraphs.push(trimmedBlock);
    } else {
      sections.push({ title: null, paragraphs: [trimmedBlock] });
    }
  });

  return sections;
};

const formatDate = (dateStr) => {
  try {
    return new Date(dateStr).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
};

const BlogArticle = ({ posts = [], currentSlug }) => {
  const [slug, setSlug] = useState(currentSlug || "");
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    if (!currentSlug && typeof window !== "undefined") {
      const parts = window.location.pathname.split("/").filter(Boolean);
      setSlug(parts[parts.length - 1] || "");
    }
  }, [currentSlug]);

  useEffect(() => {
    if (!slug || posts.length === 0) {
      setPost(null);
      return;
    }
    const found = posts.find((p) => p.slug === slug);
    setPost(found || null);
  }, [slug, posts]);

  useEffect(() => {
    if (!post) {
      setRelatedPosts([]);
      return;
    }
    const related = posts
      .filter((p) => p.category === post.category && p.id !== post.id)
      .slice(0, 3);
    setRelatedPosts(related);
  }, [post, posts]);

  if (!post) {
    return (
      <main className="flex-grow pt-20" dir="rtl">
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center px-4">
          <p className="text-neutral-400 text-lg mb-4">
            {slug ? "لم يتم العثور على المقال." : "جارٍ تحميل المقال..."}
          </p>
          {slug && (
            <a
              href="/blog"
              className="px-6 py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors"
            >
              العودة للمدونة
            </a>
          )}
        </div>
      </main>
    );
  }

  const sections = parseContent(post.content);
  const introParagraphs =
    sections.find((s) => s.title === null)?.paragraphs || [];
  const headingSections = sections.filter((s) => s.title !== null);

  return (
    <main className="flex-grow pt-20" dir="rtl">
      <article className="bg-[#0a0a0a] min-h-screen">
        <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
          <img
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover"
            src={post.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/30 to-transparent"></div>

          <div className="absolute top-8 right-8 left-8">
            <nav className="inline-flex items-center gap-2 px-4 py-2 bg-black/30 backdrop-blur-md rounded-full text-sm border border-white/10">
              <a
                className="text-white/70 hover:text-white transition-colors"
                href="/"
              >
                <i className="fa-solid fa-home"></i>
              </a>
              <i className="fa-solid fa-chevron-left text-white/30 text-xs"></i>
              <a
                className="text-white/70 hover:text-white transition-colors"
                href="/blog"
              >
                المدونة
              </a>
              <i className="fa-solid fa-chevron-left text-white/30 text-xs"></i>
              <span className="text-orange-400 font-medium truncate max-w-[200px]">
                {post.category}
              </span>
            </nav>
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <div className="max-w-5xl mx-auto">
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <a
                  className="px-4 py-2 bg-orange-500 text-white text-sm font-bold rounded-full hover:bg-orange-600 transition-colors"
                  href={`/blog?category=${post.category}`}
                >
                  {post.category}
                </a>
                <div className="flex items-center gap-4 text-white/70 text-sm">
                  <span className="flex items-center gap-2">
                    <i className="fa-regular fa-calendar"></i>
                    {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-2">
                    <i className="fa-regular fa-clock"></i>
                    {post.readTime}
                  </span>
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight max-w-4xl">
                {post.title}
              </h1>

              <div className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 w-fit">
                <img
                  alt={post.author?.name || "الكاتب"}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-orange-500/50"
                  src={post.author?.avatar}
                />
                <div>
                  <p className="font-bold text-white">{post.author?.name}</p>
                  <p className="text-sm text-white/60">{post.author?.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-[1fr_300px] gap-12">
            <div className="order-2 lg:order-1">
              {post.excerpt && (
                <div className="p-6 bg-gradient-to-r from-orange-500/10 to-yellow-500/5 rounded-2xl border border-orange-500/20 mb-10">
                  <p className="text-lg text-neutral-200 leading-relaxed italic">
                    "{post.excerpt}"
                  </p>
                </div>
              )}

              <div className="prose-custom">
                {introParagraphs.map((para, idx) => (
                  <p
                    key={`intro-${idx}`}
                    className="text-neutral-300 leading-relaxed mb-6 text-lg"
                  >
                    {para}
                  </p>
                ))}

                {headingSections.map((section, idx) => (
                  <div key={`section-${idx}`}>
                    <h2
                      id={`section-${idx}`}
                      className="text-2xl md:text-3xl font-bold text-white mt-14 mb-6 flex items-center gap-4 scroll-mt-24"
                    >
                      <span className="flex items-center justify-center w-10 h-10 bg-orange-500/10 rounded-xl border border-orange-500/30">
                        <i className="fa-solid fa-camera text-orange-500"></i>
                      </span>
                      {section.title}
                    </h2>
                    {section.paragraphs.map((para, pIdx) => (
                      <p
                        key={`p-${idx}-${pIdx}`}
                        className="text-neutral-300 leading-relaxed mb-6 text-lg"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {post.tags && post.tags.length > 0 && (
                <div className="mt-14 p-6 bg-[#111111] rounded-2xl border border-[#262626]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center border border-orange-500/30">
                      <i className="fa-solid fa-tags text-orange-500"></i>
                    </div>
                    <h3 className="font-bold text-white">الوسوم</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 bg-[#1a1a1a] text-neutral-400 text-sm rounded-full border border-[#262626] hover:border-orange-500/50 hover:text-orange-500 transition-colors cursor-pointer"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 p-6 bg-[#111111] rounded-2xl border border-[#262626]">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center border border-orange-500/30">
                      <i className="fa-solid fa-share-nodes text-orange-500"></i>
                    </div>
                    <h3 className="font-bold text-white">شارك المقال</h3>
                  </div>
                  <div className="flex gap-2">
                    <button
                      aria-label="Share on Twitter"
                      className="w-11 h-11 bg-[#1a1a1a] border border-[#262626] rounded-xl flex items-center justify-center text-neutral-400 hover:bg-[#1da1f2] hover:text-white hover:border-transparent transition-all duration-300"
                    >
                      <i className="fa-brands fa-x-twitter"></i>
                    </button>
                    <button
                      aria-label="Share on LinkedIn"
                      className="w-11 h-11 bg-[#1a1a1a] border border-[#262626] rounded-xl flex items-center justify-center text-neutral-400 hover:bg-[#0077b5] hover:text-white hover:border-transparent transition-all duration-300"
                    >
                      <i className="fa-brands fa-linkedin-in"></i>
                    </button>
                    <button
                      aria-label="Share on WhatsApp"
                      className="w-11 h-11 bg-[#1a1a1a] border border-[#262626] rounded-xl flex items-center justify-center text-neutral-400 hover:bg-[#25d366] hover:text-white hover:border-transparent transition-all duration-300"
                    >
                      <i className="fa-brands fa-whatsapp"></i>
                    </button>
                    <button
                      aria-label="Copy Link"
                      className="w-11 h-11 bg-[#1a1a1a] border border-[#262626] rounded-xl flex items-center justify-center text-neutral-400 hover:bg-orange-500 hover:text-white hover:border-transparent transition-all duration-300"
                    >
                      <i className="fa-solid fa-link"></i>
                    </button>
                  </div>
                </div>
              </div>

              {post.author && (
                <div className="mt-6 p-8 bg-gradient-to-br from-[#161616] to-[#111111] rounded-2xl border border-[#262626]">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                    <img
                      alt={post.author.name}
                      className="w-24 h-24 rounded-2xl object-cover ring-4 ring-orange-500/20"
                      src={post.author.avatar}
                    />
                    <div className="text-center sm:text-right flex-1">
                      <span className="text-xs text-orange-500 font-semibold uppercase tracking-wider">
                        كاتب المقال
                      </span>
                      <h3 className="text-xl font-bold text-white mt-1">
                        {post.author.name}
                      </h3>
                      <p className="text-neutral-500 text-sm mb-3">
                        {post.author.role}
                      </p>
                      <p className="text-neutral-400 text-sm leading-relaxed">
                        {post.author.role} شغوف بمشاركة المعرفة والخبرات في عالم
                        التصوير الفوتوغرافي.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <aside className="order-1 lg:order-2">
              <div className="lg:sticky lg:top-24 space-y-6">
                {headingSections.length > 0 && (
                  <div className="p-6 bg-[#111111] rounded-2xl border border-[#262626]">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center border border-orange-500/30">
                        <i className="fa-solid fa-list text-orange-500"></i>
                      </div>
                      <h3 className="font-bold text-white">محتويات المقال</h3>
                    </div>
                    <nav className="space-y-2">
                      {headingSections.map((section, idx) => (
                        <a
                          key={`toc-${idx}`}
                          href={`#section-${idx}`}
                          className="flex items-center gap-3 p-3 rounded-xl text-neutral-400 hover:text-orange-500 hover:bg-orange-500/5 transition-all duration-300 group"
                        >
                          <span className="flex items-center justify-center w-6 h-6 bg-[#1a1a1a] rounded-lg text-xs font-bold text-neutral-500 group-hover:bg-orange-500/10 group-hover:text-orange-500 transition-colors">
                            {idx + 1}
                          </span>
                          <span className="text-sm">{section.title}</span>
                        </a>
                      ))}
                    </nav>
                  </div>
                )}

                <div className="p-6 bg-[#111111] rounded-2xl border border-[#262626]">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-[#0a0a0a] rounded-xl">
                      <i className="fa-regular fa-clock text-orange-500 text-xl mb-2"></i>
                      <p className="text-white font-bold">{post.readTime}</p>
                      <p className="text-neutral-500 text-xs">وقت القراءة</p>
                    </div>
                    <div className="text-center p-4 bg-[#0a0a0a] rounded-xl">
                      <i className="fa-regular fa-calendar text-orange-500 text-xl mb-2"></i>
                      <p className="text-white font-bold text-sm">
                        {formatDate(post.date)}
                      </p>
                      <p className="text-neutral-500 text-xs">تاريخ النشر</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gradient-to-br from-orange-500/10 to-yellow-500/5 rounded-2xl border border-orange-500/20">
                  <div className="text-center">
                    <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <i className="fa-solid fa-envelope text-orange-500 text-xl"></i>
                    </div>
                    <h3 className="font-bold text-white mb-2">
                      لا تفوّت جديدنا
                    </h3>
                    <p className="text-neutral-400 text-sm mb-4">
                      اشترك للحصول على أحدث المقالات
                    </p>
                    <a
                      className="block w-full py-3 bg-orange-500 text-white font-semibold rounded-xl hover:bg-orange-600 transition-colors text-center"
                      href="/blog"
                    >
                      تصفح المزيد
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {relatedPosts.length > 0 && (
            <div className="mt-20 pt-12 border-t border-[#262626]">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 bg-orange-500/10 rounded-2xl flex items-center justify-center border border-orange-500/30">
                    <i className="fa-solid fa-images text-orange-500 text-xl"></i>
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      مقالات قد تعجبك
                    </h2>
                    <p className="text-neutral-500 text-sm">
                      استكشف المزيد من المحتوى المميز
                    </p>
                  </div>
                </div>
                <a
                  className="hidden sm:flex items-center gap-2 text-orange-500 hover:text-orange-400 transition-colors group"
                  href="/blog"
                >
                  عرض الكل
                  <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
                </a>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedPosts.map((rp) => (
                  <a
                    key={rp.id}
                    href={`/blog/${rp.slug}`}
                    className="group relative bg-[#111111] rounded-2xl overflow-hidden border border-[#262626] hover:border-orange-500/30 transition-all duration-500"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        alt={rp.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        src={rp.image}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111111] to-transparent"></div>
                      <span className="absolute top-4 right-4 px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full">
                        {rp.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-white group-hover:text-orange-500 transition-colors line-clamp-2 mb-3">
                        {rp.title}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-neutral-500">
                        <span className="flex items-center gap-2">
                          <img
                            alt={rp.author?.name || "الكاتب"}
                            className="w-6 h-6 rounded-full"
                            src={rp.author?.avatar}
                          />
                          {rp.author?.name}
                        </span>
                        <span>{rp.readTime}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </main>
  );
};

export default BlogArticle;
