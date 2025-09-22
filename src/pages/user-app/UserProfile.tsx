import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileShell } from '@/components/ui/mobile-shell';
import { MobileTabBar } from '@/components/ui/mobile-tab-bar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import {
  Home,
  Search,
  Bell,
  User,
  Settings,
  HelpCircle,
  Heart,
  MapPin,
  LogOut,
  ChevronRight,
  Bus,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function UserProfile() {
  const navigate = useNavigate();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  
  const handleLogout = () => {
    toast.success("You've been logged out");
    setShowLogoutDialog(false);
    navigate('/user-login');
  };

  const header = (
    <div className="px-4 py-3 flex items-center justify-between">
      <h1 className="text-xl font-semibold">Profile</h1>
    </div>
  );

  const tabBarItems = [
    {
      icon: <Home className="h-full w-full" />,
      label: "Home",
      href: "/user-app/home",
      active: false
    },
    {
      icon: <Search className="h-full w-full" />,
      label: "Search",
      href: "/user-app/search",
      active: false
    },
    {
      icon: <Bell className="h-full w-full" />,
      label: "Alerts",
      href: "/user-app/notifications",
      active: false
    },
    {
      icon: <User className="h-full w-full" />,
      label: "Profile",
      href: "/user-app/profile",
      active: true
    }
  ];

  const menuItems = [
    { 
      icon: <User className="h-5 w-5" />, 
      label: 'Edit Profile', 
      action: () => toast.info("Edit Profile feature coming soon") 
    },
    { 
      icon: <MapPin className="h-5 w-5" />, 
      label: 'Saved Locations', 
      action: () => toast.info("Saved Locations feature coming soon") 
    },
    { 
      icon: <Bus className="h-5 w-5" />, 
      label: 'Favorite Routes', 
      action: () => toast.info("Favorite Routes feature coming soon") 
    },
    { 
      icon: <Bell className="h-5 w-5" />, 
      label: 'Notification Preferences', 
      action: () => toast.info("Notification Preferences feature coming soon") 
    },
    { 
      icon: <Settings className="h-5 w-5" />, 
      label: 'App Settings', 
      action: () => toast.info("App Settings feature coming soon") 
    },
    { 
      icon: <HelpCircle className="h-5 w-5" />, 
      label: 'Help & Support', 
      action: () => toast.info("Help & Support feature coming soon") 
    },
    { 
      icon: <LogOut className="h-5 w-5 text-destructive" />, 
      label: 'Logout', 
      textColor: 'text-destructive',
      action: () => setShowLogoutDialog(true)
    },
  ];

  return (
    <>
      <MobileShell header={header}>
        <div className="h-full p-4 space-y-6">
          {/* User info */}
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16 border-2 border-primary/20">
              <AvatarFallback className="bg-primary/10 text-primary text-xl">SJ</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-semibold">Sarah J.</h2>
              <p className="text-muted-foreground">sarah.j@example.com</p>
              <Button variant="link" size="sm" className="p-0 h-auto text-primary">
                View account details
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 py-2">
            <div className="flex flex-col items-center justify-center p-3 bg-muted/30 rounded-lg">
              <p className="text-2xl font-semibold">12</p>
              <p className="text-xs text-muted-foreground">Trips taken</p>
            </div>
            <div className="flex flex-col items-center justify-center p-3 bg-muted/30 rounded-lg">
              <p className="text-2xl font-semibold">3</p>
              <p className="text-xs text-muted-foreground">Saved routes</p>
            </div>
            <div className="flex flex-col items-center justify-center p-3 bg-muted/30 rounded-lg">
              <p className="text-2xl font-semibold">5</p>
              <p className="text-xs text-muted-foreground">Notifications</p>
            </div>
          </div>

          <Separator />

          {/* Menu items */}
          <div className="space-y-1">
            {menuItems.map((item, index) => (
              <Button
                key={index}
                variant="ghost"
                onClick={item.action}
                className="w-full justify-start py-6 px-2"
              >
                <div className={`mr-3 text-muted-foreground ${item.textColor || ''}`}>
                  {item.icon}
                </div>
                <span className={item.textColor || ''}>{item.label}</span>
                <ChevronRight className={`ml-auto h-5 w-5 text-muted-foreground ${item.textColor || ''}`} />
              </Button>
            ))}
          </div>

          <div className="text-center pt-6">
            <p className="text-xs text-muted-foreground">App version 1.0.0</p>
          </div>
        </div>

        <MobileTabBar tabs={tabBarItems} />
      </MobileShell>

      {/* Logout confirmation dialog */}
      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Log out of CityRoute?</DialogTitle>
            <DialogDescription>
              You'll need to log back in to access your saved routes and notifications.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-start">
            <Button
              type="button"
              variant="destructive"
              onClick={handleLogout}
            >
              Log Out
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowLogoutDialog(false)}
            >
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}