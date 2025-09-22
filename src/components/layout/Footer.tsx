import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container flex flex-col md:flex-row items-center justify-between py-8 md:py-6">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
          <Link to="/" className="flex items-center space-x-2">
            <img src="https://storage.googleapis.com/fenado-ai-farm-public/generated/0ddc0332-14d7-404c-901a-f99cb8031522.png" alt="CityRoute" className="h-8 w-8" />
            <span className="font-bold text-foreground">CityRoute</span>
          </Link>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
          <nav className="flex gap-4 md:gap-6 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
          </nav>
          
          <p className="text-sm text-muted-foreground">
            © 2024 CityRoute. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}