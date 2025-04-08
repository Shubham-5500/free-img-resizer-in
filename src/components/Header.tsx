import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";
import { Image, Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <Image className="h-8 w-auto" />
          <a
            href="/"
            className="p-2 text-xl font-bold bg-gradient-to-r from-blue to-purple bg-clip-text text-transparent"
          >
            Free Img Resizer
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <a
            href="/"
            className="text-foreground hover:text-blue transition-colors"
          >
            Home
          </a>
          <a
            href="/features"
            className="text-foreground hover:text-blue transition-colors"
          >
            Features
          </a>
          <a
            href="/about"
            className="text-foreground hover:text-blue transition-colors"
          >
            About
          </a>
        </div>
        <div className="md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden py-4 animate-accordion-down">
          <div className="flex flex-col space-y-3">
            <Link
              to="/"
              className="px-4 py-2 rounded-md hover:bg-muted transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/features"
              className="px-4 py-2 rounded-md hover:bg-muted transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              to="/about"
              className="px-4 py-2 rounded-md hover:bg-muted transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
