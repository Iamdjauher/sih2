import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MobileShell } from '@/components/ui/mobile-shell';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';

export default function UserLogin() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Logged in successfully!");
      navigate("/user-app/home");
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
              <h1 className="text-2xl font-bold">Welcome to CityRoute</h1>
              <p className="text-muted-foreground">Your real-time bus companion</p>
            </div>

            <form onSubmit={handleSubmit} className="w-full space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input id="email" type="email" placeholder="Enter your email" />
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

            <div className="flex items-center w-full">
              <div className="h-px flex-1 bg-border"></div>
              <span className="px-3 text-sm text-muted-foreground">or continue with</span>
              <div className="h-px flex-1 bg-border"></div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
              <Button variant="outline">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 mr-2"
                >
                  <path
                    fill="currentColor"
                    d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"
                  />
                </svg>
                Google
              </Button>
              <Button variant="outline">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 mr-2"
                >
                  <path
                    fill="currentColor"
                    d="M16.6,2.4C15.3,2.4,14,3.1,13.1,4c-0.8,0.8-1.2,1.8-1.5,2.9c0,0,0,0.1,0,0.1c0,0,0,0.1,0.1,0.1h3.2c0,0,0.1,0,0.1-0.1c0.2-0.6,0.5-1,0.9-1.4c0.6-0.6,1.3-0.9,2.1-0.9c0.8,0,1.5,0.3,2.1,0.9c0.6,0.6,0.9,1.3,0.9,2.1c0,0.8-0.3,1.5-0.9,2.1c-0.6,0.6-1.3,0.9-2.1,0.9h-1.5c0,0-0.1,0-0.1,0.1v3.2c0,0,0,0.1,0.1,0.1h1.5c1.9,0,3.5-0.7,4.9-2c1.4-1.4,2-3,2-4.9c0-1.9-0.7-3.5-2-4.9C20.1,3,18.5,2.4,16.6,2.4z"
                  />
                  <path
                    fill="currentColor"
                    d="M14.4,11.5h-3.2c0,0-0.1,0-0.1,0.1c-0.2,0.6-0.5,1-0.9,1.4c-0.6,0.6-1.3,0.9-2.1,0.9c-0.8,0-1.5-0.3-2.1-0.9c-0.6-0.6-0.9-1.3-0.9-2.1c0-0.8,0.3-1.5,0.9-2.1c0.6-0.6,1.3-0.9,2.1-0.9c0.8,0,1.5,0.3,2.1,0.9c0.2,0.2,0.4,0.5,0.5,0.7c0,0,0,0.1,0.1,0.1h3.2c0,0,0.1,0,0.1-0.1c0-0.1,0-0.1,0-0.2C13.9,6.8,13.2,5,12,3.8c-1.4-1.4-3-2-4.9-2c-1.9,0-3.5,0.7-4.9,2C0.7,5.1,0,6.8,0,8.7c0,1.9,0.7,3.5,2,4.9c1.4,1.4,3,2,4.9,2c1.9,0,3.5-0.7,4.9-2c1-1,1.6-2.1,1.8-3.4c0-0.1,0-0.1,0-0.2C14.5,11.5,14.5,11.5,14.4,11.5z"
                  />
                </svg>
                Phone
              </Button>
            </div>

            <div className="flex flex-col items-center space-y-4">
              <div className="text-center text-sm">
                <span className="text-muted-foreground">Don't have an account? </span>
                <a href="#" className="text-primary hover:underline">
                  Sign up
                </a>
              </div>
              <Link to="/user-app/home">
                <Button variant="ghost" size="sm">
                  Skip for Demo
                </Button>
              </Link>
            </div>
          </div>
        </MobileShell>
      </div>
    </div>
  );
}