import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CategorySection from "./components/CategorySection";
import ExploreView from "./components/ExploreView";
import Footer from "./components/Footer";
import { CATEGORIES } from "./constants";
import type { Category } from "./types";

export default function App() {
  const [selectedLocation, setSelectedLocation] = useState("Nairobi Central");
  const [role, setRole] = useState<"Customer" | "Provider" | "Admin">("Customer");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [providerModalOpen, setProviderModalOpen] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const found = CATEGORIES.find(
      (c) => c.name.toLowerCase().includes(query.toLowerCase()) && c.active
    );
    if (found) setSelectedCategory(found);
  };

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
  };

  const handleClearCategory = () => {
    setSelectedCategory(null);
  };

  const handleCustomerCTA = () => {
    // Scroll to category section
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleProviderCTA = () => {
    setProviderModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        role={role}
        onRoleChange={setRole}
      />

      <Hero
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        onSearch={handleSearch}
        onCustomerCTA={handleCustomerCTA}
        onProviderCTA={handleProviderCTA}
      />

      <div id="categories">
        <CategorySection onCategorySelect={handleCategorySelect} />
      </div>

      <ExploreView
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onClearCategory={handleClearCategory}
        providerModalOpen={providerModalOpen}
        onProviderModalClose={() => setProviderModalOpen(false)}
      />

      <Footer />
    </div>
  );
}