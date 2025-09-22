import { cn } from '@/lib/utils';

interface MobileShellProps {
  children: React.ReactNode;
  header?: React.ReactNode;
  hasTabBar?: boolean;
  className?: string;
}

export function MobileShell({
  children,
  header,
  hasTabBar = true,
  className,
}: MobileShellProps) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-muted/20 p-4">
      <div className="relative w-full max-w-md h-[700px] bg-background border border-border rounded-3xl overflow-hidden shadow-xl">
        {header && (
          <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border">
            {header}
          </div>
        )}
        <div 
          className={cn(
            "h-full overflow-auto pb-4",
            hasTabBar && "pb-20",
            className
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}