import { useState } from 'react';
import { MobileShell } from '@/components/ui/mobile-shell';
import { MobileTabBar } from '@/components/ui/mobile-tab-bar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BusDetailsModal } from '@/components/user-app/BusDetailsModal';
import { StopDetailsModal } from '@/components/user-app/StopDetailsModal';
import { MapPin, Search, Home, Bell, User, Bus } from 'lucide-react';

// Sample data for modals
const busDetails = {
  busId: "B42",
  driverName: "John Doe",
  status: "on-time" as const,
  occupancy: "low" as const,
  nextStop: "Main Library",
  eta: "2 min"
};

const stopDetails = {
  stopName: "Central Station",
  location: "Downtown, Main St & 5th Ave",
  upcomingBuses: [
    {
      id: "bus-1",
      route: "B42",
      eta: "5 minutes",
      destination: "Downtown Express"
    },
    {
      id: "bus-2",
      route: "G12",
      eta: "12 minutes",
      destination: "University Circle"
    },
    {
      id: "bus-3",
      route: "R7",
      eta: "18 minutes",
      destination: "Harbor View"
    }
  ]
};

export default function UserHome() {
  const [showBusDetails, setShowBusDetails] = useState(false);
  const [showStopDetails, setShowStopDetails] = useState(false);

  const handleMapBusClick = () => {
    setShowBusDetails(true);
  };

  const handleMapStopClick = () => {
    setShowStopDetails(true);
  };

  const header = (
    <div className="px-4 py-3 flex items-center space-x-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search for route or stop..." 
          className="pl-9 pr-4 py-2 h-10 bg-muted/50" 
        />
      </div>
    </div>
  );

  const tabBarItems = [
    {
      icon: <Home className="h-full w-full" />,
      label: "Home",
      href: "/user-app/home",
      active: true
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
      active: false
    }
  ];

  return (
    <>
      <MobileShell header={header}>
        <div className="h-full flex flex-col">
          {/* Map Container */}
          <div className="relative flex-1 bg-muted/20 flex items-center justify-center">
            <img 
              src="https://storage.googleapis.com/fenado-ai-farm-public/generated/5dbe9bd8-36f9-4915-a7ca-2bfd2c1427bf.png"
              alt="Map View"
              className="w-full h-full object-cover"
            />
            
            {/* Interactive elements overlaid on the map */}
            <div 
              className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              onClick={handleMapBusClick}
            >
              <div className="relative">
                <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg">
                  <Bus className="h-5 w-5" />
                </div>
                <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-secondary text-xs rounded-full flex items-center justify-center text-secondary-foreground font-bold border border-background">
                  42
                </div>
                {/* Pulsing animation */}
                <div className="absolute inset-0 bg-primary/40 rounded-full animate-ping"></div>
              </div>
            </div>

            <div 
              className="absolute bottom-1/3 right-1/3 cursor-pointer"
              onClick={handleMapStopClick}
            >
              <div className="relative">
                <div className="h-8 w-8 bg-background/90 rounded-full flex items-center justify-center text-primary shadow-lg border-2 border-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-accent text-xs rounded-full flex items-center justify-center text-accent-foreground font-bold border border-background">
                  S
                </div>
              </div>
            </div>
          </div>

          {/* Nearby Stops Bottom Sheet */}
          <div className="bg-card border-t border-border shadow-lg rounded-t-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">Nearby Stops</h3>
              <Button variant="ghost" size="sm" className="text-primary h-auto py-1">
                See All
              </Button>
            </div>
            
            <div className="space-y-3">
              {[
                { name: "Central Station", distance: "50m", bus: "B42", time: "5 min" },
                { name: "City Hall", distance: "200m", bus: "G12", time: "12 min" },
                { name: "Main Library", distance: "350m", bus: "R7", time: "18 min" }
              ].map((stop, index) => (
                <div 
                  key={index} 
                  className="flex items-center justify-between p-2 rounded-lg bg-muted/50 hover:bg-muted cursor-pointer"
                  onClick={handleMapStopClick}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{stop.name}</p>
                      <p className="text-xs text-muted-foreground">{stop.distance} away</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm">#{stop.bus}</p>
                    <p className="text-xs text-muted-foreground">{stop.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <MobileTabBar tabs={tabBarItems} />
      </MobileShell>

      {/* Modals */}
      <BusDetailsModal 
        open={showBusDetails}
        onClose={() => setShowBusDetails(false)}
        {...busDetails}
      />

      <StopDetailsModal
        open={showStopDetails}
        onClose={() => setShowStopDetails(false)}
        {...stopDetails}
      />
    </>
  );
}