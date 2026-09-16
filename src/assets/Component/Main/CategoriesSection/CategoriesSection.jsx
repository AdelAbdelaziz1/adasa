const categoriesConfig = [
  {
    name: "إضاءة",
    count: 3,
    icon: "fa-sun",
    gradient: "from-orange-500 to-yellow-500",
  },
  {
    name: "بورتريه",
    count: 3,
    icon: "fa-user",
    gradient: "from-orange-600 to-orange-400",
  },
  {
    name: "مناظر طبيعية",
    count: 2,
    icon: "fa-mountain-sun",
    gradient: "from-orange-500 to-yellow-500",
  },
  {
    name: "تقنيات",
    count: 5,
    icon: "fa-sliders",
    gradient: "from-orange-500 to-yellow-500",
  },
  {
    name: "معدات",
    count: 3,
    icon: "fa-sun",
    gradient: "from-orange-500 to-yellow-500",
  },
];

const CategoriesSection = () => {
  return (
    <>
      <section className="py-24 bg-[#111111] relative border-y border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-label mb-4 inline-flex items-center">
              <span className="relative flex h-2 w-2 ml-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              التصنيفات
            </span>
            <h2 className="section-title text-white">استكشف حسب الموضوع</h2>
            <p className="section-subtitle max-w-lg mx-auto">
              اعثر على محتوى مصمم حسب اهتماماتك
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categoriesConfig.map((cat, index) => (
              <a
                key={cat.name}
                className="group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1"
                href={`/blog?category=${encodeURIComponent(cat.name)}`}
                data-discover="true"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                    <i
                      className={`fa-solid ${cat.icon} text-xl text-orange-500 group-hover:text-white transition-colors duration-300`}
                    ></i>
                  </div>
                  <h3 className="font-bold text-lg text-white transition-colors duration-300 mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300">
                    {cat.count} مقالة
                  </p>
                  <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-[#262626] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-300">
                    <svg
                      className="w-4 h-4 text-white rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default CategoriesSection;
