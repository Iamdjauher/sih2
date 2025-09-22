import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BellPlus, MapPin, Bus } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { useState } from "react";

interface StopDetailsModalProps {
  open: boolean;
  onClose: () => void;
  stopName: string;
  location: string;
  upcomingBuses: Array<{
    id: string;
    route: string;
    eta: string;
    destination: string;
  }>;
}

export function StopDetailsModal({
  open,
  onClose,
  stopName,
  location,
  upcomingBuses,
}: StopDetailsModalProps) {
  const [subscribedBuses, setSubscribedBuses] = useState<string[]>([]);

  const handleNotifyClick = (busId: string, route: string) => {
    if (subscribedBuses.includes(busId)) {
      setSubscribedBuses(subscribedBuses.filter(id => id !== busId));
      toast.info(`Notifications for bus ${route} have been disabled`);
    } else {
      setSubscribedBuses([...subscribedBuses, busId]);
      toast.success(`You'll be notified when bus ${route} arrives at ${stopName}`);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">{stopName}</DialogTitle>
          <DialogDescription className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {location}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-2">
          {/* Map preview placeholder */}
          <div className="h-32 bg-muted/60 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="mx-auto h-6 w-6 text-muted-foreground mb-1" />
              <p className="text-sm text-muted-foreground">Stop location</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium mb-2 flex items-center">
              <Bus className="h-4 w-4 mr-1" />
              Upcoming Buses
            </h4>
            <div className="space-y-3">
              {upcomingBuses.map((bus, index) => (
                <div key={bus.id} className="space-y-3">
                  {index > 0 && <Separator />}
                  <div className="flex justify-between items-center pt-2">
                    <div>
                      <p className="font-medium">
                        Route {bus.route}
                        <span className="text-muted-foreground ml-2 text-sm">
                          to {bus.destination}
                        </span>
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Arriving in {bus.eta}
                      </p>
                    </div>
                    <Button 
                      size="sm"
                      variant={subscribedBuses.includes(bus.id) ? "outline" : "default"}
                      className={subscribedBuses.includes(bus.id) ? "bg-muted/50 hover:bg-muted" : ""}
                      onClick={() => handleNotifyClick(bus.id, bus.route)}
                    >
                      <BellPlus className="mr-1 h-3 w-3" />
                      {subscribedBuses.includes(bus.id) ? "Cancel" : "Notify"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}