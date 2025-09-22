import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BellPlus, MapPin, User, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "sonner";

interface BusDetailsModalProps {
  open: boolean;
  onClose: () => void;
  busId: string;
  driverName: string;
  status: "on-time" | "delayed" | "early";
  occupancy: "low" | "medium" | "high";
  nextStop: string;
  eta: string;
}

export function BusDetailsModal({
  open,
  onClose,
  busId,
  driverName,
  status,
  occupancy,
  nextStop,
  eta,
}: BusDetailsModalProps) {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNotifyClick = () => {
    setIsSubscribed(!isSubscribed);
    if (!isSubscribed) {
      toast.success(`You'll be notified when Bus ${busId} arrives at ${nextStop}`);
    } else {
      toast.info(`Notifications for Bus ${busId} have been disabled`);
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "on-time":
        return "bg-secondary text-secondary-foreground";
      case "delayed":
        return "bg-amber-500 text-white";
      case "early":
        return "bg-blue-500 text-white";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getOccupancyInfo = () => {
    switch (occupancy) {
      case "low":
        return {
          color: "text-secondary",
          icon: "🟢",
          label: "Low"
        };
      case "medium":
        return {
          color: "text-amber-500",
          icon: "🟠",
          label: "Medium"
        };
      case "high":
        return {
          color: "text-destructive",
          icon: "🔴",
          label: "High"
        };
      default:
        return {
          color: "text-muted-foreground",
          icon: "⚪",
          label: "Unknown"
        };
    }
  };

  const occupancyInfo = getOccupancyInfo();
  const statusLabel = status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ");

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl flex items-center gap-2">
            Bus #{busId}
            <Badge className={getStatusColor()}>
              {statusLabel}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            Current bus information and status
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {/* Map preview placeholder */}
          <div className="h-40 bg-muted/60 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="mx-auto h-8 w-8 text-muted-foreground mb-1" />
              <p className="text-sm text-muted-foreground">Live location map</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Driver</p>
                <p className="font-medium">{driverName}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center h-5 w-5">
                <span className="text-lg">{occupancyInfo.icon}</span>
              </span>
              <div>
                <p className="text-sm text-muted-foreground">Occupancy</p>
                <p className={`font-medium ${occupancyInfo.color}`}>
                  {occupancyInfo.label}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Next Stop</p>
                <p className="font-medium">{nextStop} <span className="text-sm text-muted-foreground">({eta})</span></p>
              </div>
            </div>
          </div>
        </div>
        
        <DialogFooter className="sm:justify-center">
          <Button 
            onClick={handleNotifyClick}
            variant={isSubscribed ? "outline" : "default"}
            className={isSubscribed ? "bg-muted/50 hover:bg-muted" : ""}
          >
            <BellPlus className="mr-2 h-4 w-4" />
            {isSubscribed ? "Cancel Notification" : "Notify on Arrival"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}