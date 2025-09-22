import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface MobileTabBarProps {
  tabs: {
    icon: React.ReactNode;
    label: string;
    href: string;
    active?: boolean;
  }[];
}

export function MobileTabBar({ tabs }: MobileTabBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-lg border-t border-border">
      <nav className="flex justify-around items-center h-16">
        {tabs.map((tab, index) => (
          <Link
            key={index}
            to={tab.href}
            className="flex-1 flex flex-col items-center justify-center h-full"
          >
            <div
              className={cn(
                "flex flex-col items-center justify-center py-1 px-3 rounded-full transition-colors",
                tab.active
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div className="h-5 w-5">{tab.icon}</div>
              <span className="text-xs mt-1">{tab.label}</span>
            </div>
          </Link>
        ))}
      </nav>
    </div>
  );
}