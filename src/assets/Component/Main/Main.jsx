import CategoriesSection from "./CategoriesSection/CategoriesSection";
import FeaturedArticles from "./FeaturedArticles/FeaturedArticles";
import HeroSection from "./HeroSection/HeroSection";
import LatestArticlesSection from "./LatestArticlesSection/LatestArticlesSection";
import NewsletterSection from "./NewsletterSection/NewsletterSection";

const Main = ({ posts }) => {
  return (
    <>
      <main className="flex-grow pt-20" dir="rtl">
        <HeroSection />
        <FeaturedArticles posts={posts} />
        <CategoriesSection />
        <LatestArticlesSection posts={posts} />
        <NewsletterSection />
      </main>
    </>
  );
};

export default Main;
