import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95">
      <div className="container mx-auto">
        <div className="flex items-center justify-center h-16">
          <div className="flex items-center space-x-12">
            <a href="#product" className="text-white/80 hover:text-primary transition-colors">
              Product
            </a>
            <Button variant="ghost" className="text-primary hover:text-primary/80">
              Book a demo
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}