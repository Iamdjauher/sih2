import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MobileShell } from '@/components/ui/mobile-shell';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

export default function DriverLogin() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Driver logged in successfully!");
      navigate("/driver-app/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <div className="container flex flex-row items-center h-16">
        <Link to="/" className="flex items-center text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-4">
        <MobileShell hasTabBar={false} className="p-4">
          <div className="flex flex-col items-center justify-center h-full p-6 space-y-6">
            <div className="flex flex-col items-center space-y-2 text-center">
              <img 
                src="https://storage.googleapis.com/fenado-ai-farm-public/generated/0ddc0332-14d7-404c-901a-f99cb8031522.png" 
                alt="CityRoute Logo" 
                className="h-16 w-16 mb-2"
              />
              <h1 className="text-2xl font-bold">Driver Portal</h1>
              <p className="text-muted-foreground">Access your CityRoute driver dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <div className="space-y-2">
                <label htmlFor="driverId" className="text-sm font-medium">
                  Driver ID
                </label>
                <Input id="driverId" placeholder="Enter your Driver ID" />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="text-sm font-medium">
                    Password
                  </label>
                  <a href="#" className="text-sm text-primary hover:underline">
                    Forgot password?
                  </a>
                </div>
                <Input id="password" type="password" placeholder="••••••••" />
              </div>
              <Button 
                type="submit" 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="flex flex-col items-center space-y-4 mt-6">
              <Link to="/driver-app/dashboard">
                <Button variant="ghost" size="sm">
                  Skip for Driver Demo
                </Button>
              </Link>
              
              <div className="text-center text-sm text-muted-foreground mt-4">
                <p>Need help accessing your account?</p>
                <p>Contact your transit authority administrator</p>
              </div>
            </div>
          </div>
        </MobileShell>
      </div>
    </div>
  );
}