import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

export function Header() {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/features' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link to="/" className="flex items-center space-x-2">
            <img src="https://storage.googleapis.com/fenado-ai-farm-public/generated/0ddc0332-14d7-404c-901a-f99cb8031522.png" alt="CityRoute" className="h-8 w-8" />
            <span className="hidden font-bold sm:inline-block text-lg">CityRoute</span>
          </Link>
        </div>
        
        <div className="flex flex-1 items-center justify-end space-x-2">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/user-login">
              <Button variant="outline" size="sm">
                User Login
              </Button>
            </Link>
            <Link to="/driver-login">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Driver Login
              </Button>
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item, index) => (
                  <SheetClose asChild key={index}>
                    <Link
                      to={item.href}
                      className="flex py-2 text-foreground hover:text-foreground/80"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
                  <SheetClose asChild>
                    <Link to="/user-login" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full justify-start">
                        User Login
                      </Button>
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/driver-login" onClick={() => setIsOpen(false)}>
                      <Button className="w-full justify-start bg-primary text-primary-foreground hover:bg-primary/90">
                        Driver Login
                      </Button>
                    </Link>
                  </SheetClose>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}