import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "Courses", href: "#courses" },
  { name: "About", href: "#about" },
  { name: "FAQs", href: "#faqs" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Purple top strip */}
      {/* <div className="w-full h-2 bg-edu-purple" /> */}
      
      {/* Main navbar */}
      <nav className="w-full bg-edu-purple border-b border-border">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="text-xl font-bold text-foreground">
              EduPlus
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-end gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-primary-foreground transition-colors py-2"
                >
                  {link.name}
                </a>
              ))}


              {/* Desktop Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Button size="sm" className="bg-edu-purple-dark hover:bg-edu-purple hover:border text-primary-foreground rounded-md px-5">
                Sign Up
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="rounded-md  px-5 bg-none border-foreground text-foreground hover:bg-muted"
              >
                Log In
              </Button>
            </div>
            </div>

            

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border animate-fade-in">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-sm font-medium text-foreground hover:text-edu-purple transition-colors py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="flex flex-col gap-3 pt-4 border-t border-border">
                  <Button className="bg-edu-purple hover:bg-edu-purple-dark text-primary-foreground rounded-full">
                    Sign Up
                  </Button>
                  <Button 
                    variant="outline" 
                    className="rounded-full border-foreground text-foreground hover:bg-muted"
                  >
                    Log In
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
