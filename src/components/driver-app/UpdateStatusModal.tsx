import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";

interface UpdateStatusModalProps {
  open: boolean;
  onClose: () => void;
  onUpdateStatus: (status: string) => void;
}

export function UpdateStatusModal({
  open,
  onClose,
  onUpdateStatus,
}: UpdateStatusModalProps) {
  const [selectedDelay, setSelectedDelay] = useState<string>("5");

  const handleSubmit = () => {
    onUpdateStatus(selectedDelay);
    toast.success(`Trip status updated: ${selectedDelay} minutes late`);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl">Update Trip Status</DialogTitle>
        </DialogHeader>
        
        <div className="py-4">
          <RadioGroup 
            defaultValue="5" 
            value={selectedDelay}
            onValueChange={setSelectedDelay}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="5" id="delay-5" />
              <Label htmlFor="delay-5" className="cursor-pointer flex-1">5 minutes late</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="10" id="delay-10" />
              <Label htmlFor="delay-10" className="cursor-pointer flex-1">10 minutes late</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="15+" id="delay-15" />
              <Label htmlFor="delay-15" className="cursor-pointer flex-1">15+ minutes late</Label>
            </div>
          </RadioGroup>
        </div>
        
        <DialogFooter className="sm:justify-start">
          <Button onClick={handleSubmit} className="bg-primary text-primary-foreground hover:bg-primary/90">
            Confirm Update
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}