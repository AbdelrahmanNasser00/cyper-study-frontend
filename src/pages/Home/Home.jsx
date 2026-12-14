import HeroSection from "./Components/Hero-sections/HeroSection";
import StatsSection from "./Components/Stats-section/StatsSection";
import CategoriesSection from "./Components/Categories-section/CategoriesSection";
import FeaturedCoursesSection from "./Components/Featured-courses-section/FeaturedCoursesSection";
import BecomeInstructorSection from "./Components/Become-instructor-Section/BecomeInstructorSection";
import TestimonialsSection from "./Components/Testimonials-section/TestimonialsSection";
import NewsletterSection from "./Components/Newsletter-section/NewsletterSection";
import { CATEGORIES } from "@/utils/constants";

const TESTIMONIALS = [
  {
    id: "alex-johnson",
    name: "Alex Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    role: "Software Engineer",
    company: "Google",
    testimonial:
      "The full-stack engineering courses on Cyber Study helped me transition into systems work. The curriculum is practical, well-structured, and aligned with real production standards.",
    rating: 5,
  },
  {
    id: "sarah-williams",
    name: "Sarah Williams",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
    role: "Product Designer",
    company: "Amazon",
    testimonial:
      "I pivoted from marketing into product design thanks to the hands-on design systems track. Every module gave me portfolio-ready artifacts and actionable feedback.",
    rating: 5,
  },
  {
    id: "michael-chen",
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    role: "Data Scientist",
    company: "Microsoft",
    testimonial:
      "The data science curriculum cut straight through theory overload and taught me how to ship reliable ML pipelines with confidence.",
    rating: 5,
  },
];

const Home = () => {
  return (
    <div className="overflow-x-clip">
      <HeroSection />
      <StatsSection />
      <CategoriesSection categories={CATEGORIES} />
      <FeaturedCoursesSection />
      <BecomeInstructorSection />
      <TestimonialsSection testimonials={TESTIMONIALS} />
      <NewsletterSection />
    </div>
  );
};

export default Home;
