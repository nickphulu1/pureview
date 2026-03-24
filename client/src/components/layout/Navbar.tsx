import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-primary/10 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <a href="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="PureView logo"
              className="h-10 w-auto object-contain"
            />
            <span className="text-xl font-bold text-brand-dark">PureView</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#om-oss" className="text-brand-dark/70 hover:text-primary transition-colors font-medium">Om oss</a>
            <a href="#tjanster" className="text-brand-dark/70 hover:text-primary transition-colors font-medium">Tjänster</a>
            <a href="#recensioner" className="text-brand-dark/70 hover:text-primary transition-colors font-medium">Recensioner</a>
            <a href="#faq" className="text-brand-dark/70 hover:text-primary transition-colors font-medium">FAQ</a>
            <Button asChild>
              <a href="https://pureview.se/bokning" target="_blank" rel="noopener noreferrer">
                Gratis Offert
              </a>
            </Button>
          </div>

          <button
            className="md:hidden p-2 rounded-md text-brand-dark hover:text-primary"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 space-y-2 border-t border-primary/10 mt-2 pt-4">
            <a href="#om-oss" onClick={() => setOpen(false)} className="block px-4 py-2 text-brand-dark/70 hover:text-primary font-medium">Om oss</a>
            <a href="#tjanster" onClick={() => setOpen(false)} className="block px-4 py-2 text-brand-dark/70 hover:text-primary font-medium">Tjänster</a>
            <a href="#recensioner" onClick={() => setOpen(false)} className="block px-4 py-2 text-brand-dark/70 hover:text-primary font-medium">Recensioner</a>
            <a href="#faq" onClick={() => setOpen(false)} className="block px-4 py-2 text-brand-dark/70 hover:text-primary font-medium">FAQ</a>
            <div className="px-4 pt-2">
              <Button asChild className="w-full">
                <a href="https://pureview.se/bokning" target="_blank" rel="noopener noreferrer">
                  Gratis Offert
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
