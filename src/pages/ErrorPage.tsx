import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Home, AlertCircle } from 'lucide-react';
import { RootLayout } from '@/components/layout/RootLayout';

export default function ErrorPage() {
  return (
    <RootLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
        <div className="mb-6 relative inline-block">
          <div className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-accent/30 rounded-full opacity-20 blur-lg animate-pulse"></div>
          <div className="relative w-16 h-16 bg-gradient-to-br from-muted to-accent rounded-full flex items-center justify-center shadow-lg">
            <AlertCircle className="w-8 h-8 text-primary" />
          </div>
        </div>

        <h1 className="text-6xl font-bold mb-2 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
          404
        </h1>
        
        <div className="w-16 h-1 bg-gradient-to-r from-primary/30 via-primary to-primary/30 mx-auto my-6 rounded-full"></div>
        
        <h2 className="text-xl font-semibold text-foreground mb-3">
          Page Not Found
        </h2>
        <p className="text-muted-foreground mb-8 leading-relaxed max-w-md">
          Sorry, the page you're looking for doesn't exist or has been moved. 
          Let's get you back on track.
        </p>
        
        <div className="flex gap-4">
          <Button 
            asChild 
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
          >
            <Link to="/">
              <Home className="w-4 h-4" />
              Return Home
            </Link>
          </Button>
          <Button 
            asChild 
            variant="outline"
          >
            <Link to="/user-login">
              Try User Demo
            </Link>
          </Button>
        </div>
      </div>
    </RootLayout>
  );
}