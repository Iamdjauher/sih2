import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileShell } from '@/components/ui/mobile-shell';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { UpdateStatusModal } from '@/components/driver-app/UpdateStatusModal';
import { toast } from 'sonner';
import {
  LogOut,
  Play,
  Square,
  Clock,
  AlertTriangle,
  MapPin,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function DriverDashboard() {
  const navigate = useNavigate();
  const [tripActive, setTripActive] = useState(false);
  const [tripStatus, setTripStatus] = useState<'on-time' | 'delayed'>('on-time');
  const [delayTime, setDelayTime] = useState('');
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);

  const handleStartTrip = () => {
    setTripActive(true);
    toast.success('Trip started. Live location sharing is now active.');
  };

  const handleStopTrip = () => {
    setTripActive(false);
    setTripStatus('on-time');
    setDelayTime('');
    toast.success('Trip ended. Location sharing stopped.');
  };

  const handleStatusUpdate = (delay: string) => {
    setTripStatus('delayed');
    setDelayTime(delay);
  };

  const handleLogout = () => {
    toast.success("You've been logged out");
    setShowLogoutDialog(false);
    navigate('/driver-login');
  };

  const header = (
    <div className="px-4 py-3 flex items-center justify-between">
      <div className="flex items-center">
        <img 
          src="https://storage.googleapis.com/fenado-ai-farm-public/generated/0ddc0332-14d7-404c-901a-f99cb8031522.png" 
          alt="CityRoute Logo" 
          className="h-8 w-8 mr-2"
        />
        <h1 className="text-lg font-semibold">Driver Portal</h1>
      </div>
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => setShowLogoutDialog(true)}
      >
        <LogOut className="h-5 w-5" />
      </Button>
    </div>
  );

  return (
    <>
      <MobileShell header={header} hasTabBar={false}>
        <div className="h-full p-4 flex flex-col">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">
              Welcome, Driver David R.
            </h2>
            <p className="text-muted-foreground">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Trip Info Card */}
          <div className="bg-card border border-border rounded-xl p-4 mb-6">
            <h3 className="text-lg font-medium mb-4">Trip Information</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Badge variant="outline" className="mr-2 bg-primary/10 text-primary border-primary/20">
                    Route
                  </Badge>
                  <span className="font-medium">#G12 - University Circle</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Badge variant="outline" className="mr-2 bg-muted text-muted-foreground border-border">
                    Status
                  </Badge>
                  <span>
                    {!tripActive ? (
                      'Trip not started'
                    ) : (
                      <>
                        Trip in Progress - Live
                        {tripStatus === 'delayed' && (
                          <Badge className="ml-2 bg-amber-500 text-white">
                            {delayTime} min late
                          </Badge>
                        )}
                      </>
                    )}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <Badge variant="outline" className="mr-2 bg-muted text-muted-foreground border-border">
                    Bus ID
                  </Badge>
                  <span>#9120</span>
                </div>
              </div>
            </div>
          </div>

          {/* Status Controls - Only shown when trip is active */}
          {tripActive && (
            <div className="bg-card border border-border rounded-xl p-4 mb-6">
              <h3 className="text-sm font-medium mb-3">Update Status</h3>
              <div className="flex gap-3">
                <Button
                  variant={tripStatus === 'on-time' ? 'default' : 'outline'}
                  className={tripStatus === 'on-time' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90' : ''}
                  onClick={() => {
                    setTripStatus('on-time');
                    setDelayTime('');
                    toast.success('Status updated: On Time');
                  }}
                >
                  <Clock className="mr-2 h-4 w-4" />
                  On Time
                </Button>
                <Button
                  variant={tripStatus === 'delayed' ? 'default' : 'outline'}
                  className={tripStatus === 'delayed' ? 'bg-amber-500 hover:bg-amber-600' : 'text-amber-500 border-amber-500'}
                  onClick={() => setShowStatusModal(true)}
                >
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Delayed
                </Button>
              </div>
            </div>
          )}

          {/* Map Preview - Only shown when trip is active */}
          {tripActive && (
            <div className="bg-muted/20 rounded-xl flex-1 flex items-center justify-center mb-6 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <MapPin className="h-8 w-8 text-primary animate-bounce" />
              </div>
              <p className="text-muted-foreground">Live location map</p>
            </div>
          )}

          {/* Start/Stop Trip Button */}
          <Button
            size="lg"
            className={`py-6 ${
              !tripActive 
                ? 'bg-secondary text-secondary-foreground hover:bg-secondary/90' 
                : 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
            }`}
            onClick={tripActive ? handleStopTrip : handleStartTrip}
          >
            {!tripActive ? (
              <>
                <Play className="mr-2 h-5 w-5" />
                Start Trip
              </>
            ) : (
              <>
                <Square className="mr-2 h-5 w-5" />
                Stop Trip
              </>
            )}
          </Button>
        </div>
      </MobileShell>

      {/* Logout confirmation dialog */}
      <Dialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Log out of Driver Portal?</DialogTitle>
            <DialogDescription>
              Your active trip will be ended if you log out now.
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

      {/* Update Status Modal */}
      <UpdateStatusModal 
        open={showStatusModal}
        onClose={() => setShowStatusModal(false)}
        onUpdateStatus={handleStatusUpdate}
      />
    </>
  );
}