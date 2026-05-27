import { Button } from "@/components/ui/button";
import { Heart, Search } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TE</span>
            </div>
            <span className="font-display text-xl font-bold text-foreground hidden sm:inline">
              TechEvents
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Eventos
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Categorias
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Criar Evento
            </a>
            <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Sobre
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
              <Heart className="w-5 h-5 text-foreground" />
            </button>
            <Button variant="outline" size="sm" className="hidden sm:inline-flex">
              Entrar
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Inscreva-se
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4 space-y-3">
            <a href="#" className="block text-sm font-medium text-foreground hover:text-primary transition-colors">
              Eventos
            </a>
            <a href="#" className="block text-sm font-medium text-foreground hover:text-primary transition-colors">
              Categorias
            </a>
            <a href="#" className="block text-sm font-medium text-foreground hover:text-primary transition-colors">
              Criar Evento
            </a>
            <a href="#" className="block text-sm font-medium text-foreground hover:text-primary transition-colors">
              Sobre
            </a>
            <Button variant="outline" size="sm" className="w-full">
              Entrar
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
