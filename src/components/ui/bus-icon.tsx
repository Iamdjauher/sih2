import { Bus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BusIconProps {
  className?: string;
  pulsing?: boolean;
  size?: 'sm' | 'md' | 'lg';
  busNumber?: string;
}

export function BusIcon({ className, pulsing = true, size = 'md', busNumber }: BusIconProps) {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12'
  };
  
  const iconSizes = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6'
  };
  
  return (
    <div className={cn('bus-icon', sizeClasses[size], className)}>
      {pulsing && <span className="bus-icon-pulse"></span>}
      <div className="bus-icon-inner">
        <Bus className={iconSizes[size]} />
      </div>
      {busNumber && (
        <div className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-xs font-medium rounded-full w-5 h-5 flex items-center justify-center">
          {busNumber}
        </div>
      )}
    </div>
  );
}