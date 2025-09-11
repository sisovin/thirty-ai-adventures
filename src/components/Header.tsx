import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Brain, Menu, X, Sparkles, Trophy, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Challenge", href: "#challenge", icon: Trophy },
    { label: "Categories", href: "#categories", icon: Sparkles },
    { label: "Community", href: "#community", icon: Users },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-white/10">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-discovery via-creation to-wellness rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-wellness rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">30</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-white">AI Challenge</h1>
              <p className="text-xs text-white/70">30-Day Exploration</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-2 text-white/80 hover:text-white transition-colors duration-200 group"
                >
                  <Icon className="w-4 h-4 group-hover:text-discovery transition-colors" />
                  <span className="font-medium">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            <Button 
              size="sm" 
              className="hidden sm:flex bg-gradient-to-r from-discovery to-creation hover:from-discovery/90 hover:to-creation/90 text-white border-0"
            >
              Start Challenge
            </Button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-out",
          isMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        )}>
          <nav className="py-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </a>
              );
            })}
            
            <div className="px-4 pt-2">
              <Button 
                size="sm" 
                className="w-full bg-gradient-to-r from-discovery to-creation hover:from-discovery/90 hover:to-creation/90 text-white border-0"
              >
                Start Challenge
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};