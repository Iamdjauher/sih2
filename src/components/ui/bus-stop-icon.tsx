import { cn } from '@/lib/utils';

interface BusStopIconProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
}

export function BusStopIcon({ className, size = 'md', active = false }: BusStopIconProps) {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };
  
  return (
    <div className="relative">
      <div className={cn(
        'rounded-full',
        active 
          ? 'bg-primary border-2 border-primary-foreground' 
          : 'bg-muted-foreground border border-background',
        sizeClasses[size],
        className
      )}>
        {active && (
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/50"></span>
        )}
      </div>
    </div>
  );
}