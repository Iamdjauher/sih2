import { MobileShell } from '@/components/ui/mobile-shell';
import { MobileTabBar } from '@/components/ui/mobile-tab-bar';
import { Button } from '@/components/ui/button';
import { Home, Search, Bell, User, Clock, Bus, Info, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

// Sample notification data
const notifications = [
  {
    id: 1,
    type: 'alert',
    title: 'Alert: Bus #B42 is now running 5 minutes late.',
    time: '2m ago',
    isNew: true,
  },
  {
    id: 2,
    type: 'reminder',
    title: 'Reminder: Your bus #G12 will arrive at Oak Street in 2 minutes.',
    time: '1h ago',
    isNew: false,
  },
  {
    id: 3,
    type: 'info',
    title: 'Service Change: Route #A19 will be detoured due to construction on Main Street starting tomorrow.',
    time: '3h ago',
    isNew: false,
  },
  {
    id: 4,
    type: 'alert',
    title: 'Weather Alert: Expect delays on all downtown routes due to heavy rain.',
    time: '5h ago',
    isNew: false,
  },
  {
    id: 5,
    type: 'info',
    title: 'Welcome to CityRoute!',
    time: '1d ago',
    isNew: false,
  },
];

export default function UserNotifications() {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <AlertCircle className="h-full w-full text-amber-500" />;
      case 'reminder':
        return <Clock className="h-full w-full text-primary" />;
      case 'info':
        return <Info className="h-full w-full text-accent" />;
      default:
        return <Bell className="h-full w-full text-muted-foreground" />;
    }
  };

  const header = (
    <div className="px-4 py-3 flex items-center justify-between">
      <h1 className="text-xl font-semibold">Notifications</h1>
      <Button variant="ghost" size="sm" className="text-primary">
        Mark all read
      </Button>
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
      active: true
    },
    {
      icon: <User className="h-full w-full" />,
      label: "Profile",
      href: "/user-app/profile",
      active: false
    }
  ];

  return (
    <MobileShell header={header}>
      <div className="h-full p-4 space-y-4">
        {notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div 
                key={notification.id}
                className={cn(
                  "flex gap-3 p-4 rounded-lg border",
                  notification.isNew 
                    ? "bg-muted/50 border-primary/20" 
                    : "bg-card border-border"
                )}
              >
                <div className="h-8 w-8 rounded-full flex items-center justify-center bg-muted">
                  {getNotificationIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm">
                      {notification.isNew && (
                        <span className="inline-flex items-center justify-center h-4 w-8 bg-primary/10 text-primary text-xs font-medium rounded-full mr-1">
                          New
                        </span>
                      )}
                      {notification.title}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-xs text-muted-foreground">
                      {notification.time}
                    </p>
                    <Button variant="ghost" size="sm" className="h-6 px-2 text-xs text-primary">
                      View
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-4">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground mb-4">
              <Bell className="h-8 w-8" />
            </div>
            <h3 className="text-lg font-medium mb-2">No Notifications</h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              You don't have any notifications yet. We'll notify you about bus arrivals, delays, and service updates.
            </p>
          </div>
        )}
      </div>

      <MobileTabBar tabs={tabBarItems} />
    </MobileShell>
  );
}