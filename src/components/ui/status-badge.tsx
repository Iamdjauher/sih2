import { cn } from '@/lib/utils';
import { CheckCircle, AlertCircle, Users } from 'lucide-react';

type StatusType = 'on-time' | 'delayed' | 'many-seats' | 'few-seats' | 'full';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
  showIcon?: boolean;
}

export function StatusBadge({ status, className, showIcon = true }: StatusBadgeProps) {
  const getStatusConfig = (status: StatusType) => {
    switch (status) {
      case 'on-time':
        return {
          icon: CheckCircle,
          text: 'On Time',
          className: 'bg-secondary/20 text-secondary'
        };
      case 'delayed':
        return {
          icon: AlertCircle,
          text: 'Delayed',
          className: 'bg-accent/20 text-accent'
        };
      case 'many-seats':
        return {
          icon: Users,
          text: 'Many Seats',
          className: 'bg-secondary/20 text-secondary'
        };
      case 'few-seats':
        return {
          icon: Users,
          text: 'Few Seats',
          className: 'bg-accent/20 text-accent'
        };
      case 'full':
        return {
          icon: Users,
          text: 'Standing Room Only',
          className: 'bg-destructive/20 text-destructive'
        };
      default:
        return {
          icon: CheckCircle,
          text: 'Unknown',
          className: 'bg-muted text-muted-foreground'
        };
    }
  };

  const { icon: Icon, text, className: statusClassName } = getStatusConfig(status);

  return (
    <span className={cn(
      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
      statusClassName,
      className
    )}>
      {showIcon && <Icon className="h-3 w-3 mr-1" />}
      {text}
    </span>
  );
}