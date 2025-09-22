import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileShell } from '@/components/ui/mobile-shell';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ArrowLeft, Bell, MapPin, Bus, Clock } from 'lucide-react';

// Sample route data
const routeData = {
  id: 'B42',
  name: 'Downtown Express',
  status: 'on-time',
  stops: [
    { name: 'Oak Street', status: 'departed', time: 'Departed', isFavorite: true },
    { name: 'Main Library', status: 'arriving', time: '3 min', isFavorite: false },
    { name: 'City Hall', status: 'upcoming', time: '8 min', isFavorite: true },
    { name: 'Central Station', status: 'upcoming', time: '15 min', isFavorite: false },
    { name: 'Market Square', status: 'upcoming', time: '22 min', isFavorite: false },
    { name: 'Tech Park', status: 'upcoming', time: '28 min', isFavorite: false },
    { name: 'University', status: 'upcoming', time: '35 min', isFavorite: true },
  ]
};

export default function RouteDetails() {
  const navigate = useNavigate();
  const [subscribedStops, setSubscribedStops] = useState<string[]>([]);

  const getStopStatusColor = (status: string) => {
    switch (status) {
      case 'departed':
        return 'text-muted-foreground line-through';
      case 'arriving':
        return 'text-primary font-medium';
      default:
        return '';
    }
  };

  const toggleStopSubscription = (stopName: string) => {
    if (subscribedStops.includes(stopName)) {
      setSubscribedStops(subscribedStops.filter(name => name !== stopName));
      toast.info(`Notifications for ${stopName} stop disabled`);
    } else {
      setSubscribedStops([...subscribedStops, stopName]);
      toast.success(`You'll be notified when the bus arrives at ${stopName}`);
    }
  };

  const header = (
    <div className="px-4 py-3 flex items-center justify-between">
      <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
        <ArrowLeft className="h-5 w-5" />
      </Button>
      <h1 className="text-lg font-semibold flex items-center">
        Route #{routeData.id}
        <Badge className="ml-2 bg-secondary text-secondary-foreground">
          On Time
        </Badge>
      </h1>
      <Button variant="ghost" size="icon">
        <Bell className="h-5 w-5" />
      </Button>
    </div>
  );

  return (
    <MobileShell header={header} hasTabBar={false}>
      <div className="h-full">
        {/* Route map preview */}
        <div className="h-40 bg-muted/20 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-muted-foreground">Route map preview</p>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">{routeData.name}</h2>
            <Button variant="outline" size="sm" className="text-primary">
              <Bus className="h-4 w-4 mr-2" /> Live Map
            </Button>
          </div>

          {/* Stops timeline */}
          <div className="relative space-y-0">
            {routeData.stops.map((stop, index) => (
              <div key={index} className="flex items-start relative">
                {/* Timeline */}
                <div className="flex flex-col items-center mr-4">
                  <div className={`w-4 h-4 rounded-full ${
                    stop.status === 'departed' ? 'bg-muted-foreground/30' : 
                    stop.status === 'arriving' ? 'bg-primary' : 'bg-muted'
                  } z-10`}></div>
                  {index < routeData.stops.length - 1 && (
                    <div className="w-0.5 h-20 bg-muted"></div>
                  )}
                </div>

                {/* Stop info */}
                <div className="flex-1 pb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <MapPin className={`h-4 w-4 mr-1 ${
                        stop.status === 'departed' ? 'text-muted-foreground/50' : 
                        stop.status === 'arriving' ? 'text-primary' : 'text-foreground'
                      }`} />
                      <span className={getStopStatusColor(stop.status)}>
                        {stop.name}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className={`mr-3 text-sm ${getStopStatusColor(stop.status)}`}>
                        {stop.time}
                      </span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8"
                        onClick={() => toggleStopSubscription(stop.name)}
                      >
                        <Bell className={`h-4 w-4 ${
                          subscribedStops.includes(stop.name) 
                            ? 'text-primary fill-primary' 
                            : 'text-muted-foreground'
                        }`} />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MobileShell>
  );
}