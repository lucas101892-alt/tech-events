import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import EventsGrid from "@/components/EventsGrid";
import Footer from "@/components/Footer";

/**
 * Home Page - TechEvents Platform
 * 
 * Design Philosophy: Modern tech platform with vibrant blue/purple gradient theme
 * - Clean, professional layout with emphasis on event discovery
 * - Interactive filtering and search capabilities
 * - Responsive design for all devices
 * - Premium typography with Playfair Display for headings
 */
export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <HeroSection />
      <CategoryFilter
        onCategoryChange={setSelectedCategory}
        onSearchChange={setSearchTerm}
      />
      <EventsGrid
        selectedCategory={selectedCategory}
        searchTerm={searchTerm}
      />
      <Footer />
    </div>
  );
}
