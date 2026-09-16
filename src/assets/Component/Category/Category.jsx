import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import CategoryHeroSection from "./CategoryHeroSection/CategoryHeroSection";
import CategoryMainContent from "./CategoryMainContent/CategoryMainContent";
import CategoryStickyFilter from "./CategoryStickyFilter/CategoryStickyFilter";

const POSTS_PER_PAGE = 6;

const Category = ({ posts = [] }) => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("جميع المقالات");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredPosts, setFilteredPosts] = useState(posts);

  useEffect(() => {
    const catFromUrl = searchParams.get("cat");
    if (catFromUrl) {
      setSelectedCategory(catFromUrl);
    }
  }, [searchParams]);

  useEffect(() => {
    let result = posts;

    if (selectedCategory !== "جميع المقالات") {
      result = result.filter((post) => post.category === selectedCategory);
    }

    if (searchTerm.trim() !== "") {
      const term = searchTerm.trim().toLowerCase();
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(term) ||
          post.excerpt.toLowerCase().includes(term),
      );
    }

    setFilteredPosts(result);
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, posts]);


  useEffect(() => {
    let result = posts;

    if (selectedCategory !== "جميع المقالات") {
      result = result.filter((post) => post.category === selectedCategory);
    }

    if (searchTerm.trim() !== "") {
      const term = searchTerm.trim().toLowerCase();
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(term) ||
          post.excerpt.toLowerCase().includes(term),
      );
    }

    setFilteredPosts(result);
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, posts]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE),
  );

  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE,
  );

  return (
    <main className="flex-grow pt-20" dir="rtl">
      <div className="min-h-screen bg-[#0a0a0a]">
        <CategoryHeroSection />

        <CategoryStickyFilter
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        <CategoryMainContent
          posts={paginatedPosts}
          totalCount={filteredPosts.length}
          viewMode={viewMode}
          setViewMode={setViewMode}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </div>
    </main>
  );
};

export default Category;
