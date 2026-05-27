import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const categories = [
  { id: "all", label: "Todos" },
  { id: "ai", label: "Inteligência Artificial" },
  { id: "web", label: "Desenvolvimento Web" },
  { id: "data", label: "Data Science" },
  { id: "mobile", label: "Mobile" },
  { id: "security", label: "Segurança" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "blockchain", label: "Blockchain" },
];

interface CategoryFilterProps {
  onCategoryChange?: (category: string) => void;
  onSearchChange?: (search: string) => void;
}

export default function CategoryFilter({ onCategoryChange, onSearchChange }: CategoryFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    onCategoryChange?.(categoryId);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    onSearchChange?.(value);
  };

  return (
    <section className="bg-white py-8 md:py-12">
      <div className="container space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Buscar eventos, palestrantes, temas..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-12 py-6 text-base"
          />
        </div>

        {/* Category Buttons */}
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              variant={selectedCategory === category.id ? "default" : "outline"}
              className={`rounded-full font-medium transition-all ${
                selectedCategory === category.id
                  ? "bg-primary text-white"
                  : "border-2 border-primary text-primary hover:bg-primary/5"
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
