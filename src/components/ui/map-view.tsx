import { useState } from 'react';
import { MapPin, Navigation, Map as MapIcon, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BusIcon } from '@/components/ui/bus-icon';
import { BusStopIcon } from '@/components/ui/bus-stop-icon';
import { BusDetailsModal } from '@/components/user-app/BusDetailsModal';
import { StopDetailsModal } from '@/components/user-app/StopDetailsModal';
import { cn } from '@/lib/utils';

interface MapViewProps {
  className?: string;
  selectedRoute?: string;
  showRoute?: boolean;
}

export function MapView({ className, selectedRoute, showRoute = false }: MapViewProps) {
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [selectedStop, setSelectedStop] = useState<string | null>(null);
  
  const buses = [
    { id: '101', number: '1', position: { top: '30%', left: '45%' } },
    { id: '102', number: '2', position: { top: '50%', left: '25%' } },
    { id: '103', number: '3', position: { top: '70%', left: '60%' } },
  ];
  
  const stops = [
    { id: 'stop1', name: 'Main Street Central', position: { top: '40%', left: '40%' } },
    { id: 'stop2', name: 'City Hall', position: { top: '55%', left: '30%' } },
    { id: 'stop3', name: 'University Campus', position: { top: '65%', left: '55%' } },
  ];

  return (
    <div className={cn('map-container h-[500px] md:h-full rounded-lg relative overflow-hidden', className)}>
      {/* Map background - using a placeholder gradient for the prototype */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
        {/* Grid lines to simulate map */}
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-6">
          {Array.from({ length: 36 }).map((_, i) => (
            <div key={i} className="border border-gray-300/20 dark:border-gray-700/20"></div>
          ))}
        </div>
        
        {/* Main roads */}
        <div className="absolute top-1/2 left-0 right-0 h-4 bg-gray-300/30 dark:bg-gray-700/30 transform -translate-y-1/2"></div>
        <div className="absolute top-0 bottom-0 left-1/2 w-4 bg-gray-300/30 dark:bg-gray-700/30 transform -translate-x-1/2"></div>
        
        {/* Secondary roads */}
        <div className="absolute top-1/4 left-0 right-0 h-2 bg-gray-300/20 dark:bg-gray-700/20 transform -translate-y-1/2"></div>
        <div className="absolute top-3/4 left-0 right-0 h-2 bg-gray-300/20 dark:bg-gray-700/20 transform -translate-y-1/2"></div>
        <div className="absolute top-0 bottom-0 left-1/4 w-2 bg-gray-300/20 dark:bg-gray-700/20 transform -translate-x-1/2"></div>
        <div className="absolute top-0 bottom-0 left-3/4 w-2 bg-gray-300/20 dark:bg-gray-700/20 transform -translate-x-1/2"></div>
      </div>
      
      {/* Route line (conditionally shown) */}
      {showRoute && (
        <div className="absolute top-[40%] left-[25%] w-[50%] h-[30%] border-dashed border-secondary border-2 rounded-full"></div>
      )}
      
      {/* Bus stops */}
      {stops.map((stop) => (
        <div
          key={stop.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20"
          style={{ top: stop.position.top, left: stop.position.left }}
          onClick={() => setSelectedStop(stop.id)}
        >
          <BusStopIcon size="md" active={selectedRoute !== undefined} />
        </div>
      ))}
      
      {/* Buses */}
      {buses.map((bus) => (
        <div
          key={bus.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30"
          style={{ top: bus.position.top, left: bus.position.left }}
          onClick={() => setSelectedBus(bus.id)}
        >
          <BusIcon size="md" busNumber={bus.number} />
        </div>
      ))}
      
      {/* Map controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button size="icon" variant="secondary" className="bg-card/90 backdrop-blur-sm shadow-md">
          <Target className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="secondary" className="bg-card/90 backdrop-blur-sm shadow-md">
          <Navigation className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="secondary" className="bg-card/90 backdrop-blur-sm shadow-md">
          <MapIcon className="h-4 w-4" />
        </Button>
      </div>
      
      {/* User location */}
      <div className="absolute bottom-1/3 right-1/3 transform -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping"></div>
          <div className="relative bg-primary text-primary-foreground rounded-full p-1">
            <MapPin className="h-4 w-4" />
          </div>
        </div>
      </div>
      
      {/* Bus Details Modal */}
      {selectedBus && (
        <BusDetailsModal 
          open={!!selectedBus} 
          onClose={() => setSelectedBus(null)}
          busId={selectedBus || ''}
          driverName="John Doe"
          status="on-time"
          occupancy="low"
          nextStop="Main Library"
          eta="2 min"
        />
      )}
      
      {/* Stop Details Modal */}
      {selectedStop && (
        <StopDetailsModal
          open={!!selectedStop}
          onClose={() => setSelectedStop(null)}
          stopName={stops.find(stop => stop.id === selectedStop)?.name || "Bus Stop"}
          location="Downtown, Main St"
          upcomingBuses={[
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
            }
          ]}
        />
      )}
    </div>
  );
}