import { useState } from 'react';
import { MobileShell } from '@/components/ui/mobile-shell';
import { MobileTabBar } from '@/components/ui/mobile-tab-bar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, ArrowRight, Clock, MapPin, Bus, Home, Bell, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';

// Sample data
const recentSearches = [
  { type: 'route', id: '#B42', name: 'Downtown Express' },
  { type: 'stop', id: 'Central Station', name: 'Main St & 5th Ave' },
  { type: 'route', id: '#G12', name: 'University Circle' },
];

const popularRoutes = [
  { id: '#B42', name: 'Downtown Express', status: 'on-time' },
  { id: '#G12', name: 'University Circle', status: 'delayed' },
  { id: '#R7', name: 'Harbor View', status: 'on-time' },
  { id: '#A19', name: 'Airport Express', status: 'on-time' },
];

const allStops = [
  { id: 'central-station', name: 'Central Station', area: 'Downtown', busCount: 5 },
  { id: 'city-hall', name: 'City Hall', area: 'Civic Center', busCount: 3 },
  { id: 'main-library', name: 'Main Library', area: 'Downtown', busCount: 4 },
  { id: 'university', name: 'University', area: 'Campus Area', busCount: 6 },
  { id: 'market-square', name: 'Market Square', area: 'Shopping District', busCount: 2 },
];

export default function UserSearch() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('recent');
  
  const filteredRoutes = popularRoutes.filter(route => 
    route.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    route.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredStops = allStops.filter(stop => 
    stop.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    stop.area.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (e.target.value) {
      setActiveTab('all');
    } else {
      setActiveTab('recent');
    }
  };

  const handleSelectRoute = (routeId: string) => {
    navigate(`/user-app/route-details?id=${routeId.replace('#', '')}`);
  };

  const header = (
    <div className="px-4 py-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          value={searchQuery}
          onChange={handleSearch}
          placeholder="Search for route or stop..." 
          className="pl-9 pr-4 py-2 h-10" 
          autoFocus
        />
        {searchQuery && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0" 
            onClick={() => setSearchQuery('')}
          >
            ✕
          </Button>
        )}
      </div>
    </div>
  );

  const tabBarItems = [
    {
      icon: <Home className="h-full w-full" />,
      label: "Home",
      href: "/user-app/home",
      active: false
    },
    {
      icon: <Search className="h-full w-full" />,
      label: "Search",
      href: "/user-app/search",
      active: true
    },
    {
      icon: <Bell className="h-full w-full" />,
      label: "Alerts",
      href: "/user-app/notifications",
      active: false
    },
    {
      icon: <User className="h-full w-full" />,
      label: "Profile",
      href: "/user-app/profile",
      active: false
    }
  ];

  return (
    <MobileShell header={header}>
      <div className="h-full pb-16">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="px-4 pt-2">
            <TabsList className="w-full">
              <TabsTrigger value="recent" className="flex-1">Recent</TabsTrigger>
              <TabsTrigger value="routes" className="flex-1">Routes</TabsTrigger>
              <TabsTrigger value="stops" className="flex-1">Stops</TabsTrigger>
              {searchQuery && <TabsTrigger value="all" className="flex-1">All</TabsTrigger>}
            </TabsList>
          </div>
          
          <TabsContent value="recent" className="m-0 p-4 space-y-4">
            {recentSearches.length > 0 ? (
              <div className="space-y-2">
                <h3 className="text-sm font-medium flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  Recent Searches
                </h3>
                <div className="space-y-2">
                  {recentSearches.map((item, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer"
                      onClick={() => item.type === 'route' ? handleSelectRoute(item.id) : null}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          {item.type === 'route' ? <Bus className="h-4 w-4" /> : <MapPin className="h-4 w-4" />}
                        </div>
                        <div>
                          <p className="font-medium">{item.id}</p>
                          <p className="text-xs text-muted-foreground">{item.name}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <p>No recent searches</p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="routes" className="m-0 p-4 space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium flex items-center">
                <Bus className="h-4 w-4 mr-2" />
                {searchQuery ? 'Matching Routes' : 'Popular Routes'}
              </h3>
              <div className="space-y-2">
                {filteredRoutes.length > 0 ? filteredRoutes.map((route, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer"
                    onClick={() => handleSelectRoute(route.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Bus className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium">{route.id}</p>
                        <p className="text-xs text-muted-foreground">{route.name}</p>
                      </div>
                    </div>
                    <Badge variant={route.status === 'on-time' ? 'default' : 'outline'} className={route.status === 'on-time' ? 'bg-secondary' : 'text-amber-500 border-amber-500'}>
                      {route.status === 'on-time' ? 'On Time' : 'Delayed'}
                    </Badge>
                  </div>
                )) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No routes found</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="stops" className="m-0 p-4 space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                {searchQuery ? 'Matching Stops' : 'All Stops'}
              </h3>
              <div className="space-y-2">
                {filteredStops.length > 0 ? filteredStops.map((stop, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium">{stop.name}</p>
                        <p className="text-xs text-muted-foreground">{stop.area}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-muted-foreground">
                      {stop.busCount} routes
                    </Badge>
                  </div>
                )) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No stops found</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="all" className="m-0 p-4 space-y-6">
            {filteredRoutes.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium flex items-center">
                  <Bus className="h-4 w-4 mr-2" />
                  Routes
                </h3>
                <div className="space-y-2">
                  {filteredRoutes.slice(0, 2).map((route, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer"
                      onClick={() => handleSelectRoute(route.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Bus className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium">{route.id}</p>
                          <p className="text-xs text-muted-foreground">{route.name}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                  {filteredRoutes.length > 2 && (
                    <Button variant="ghost" className="w-full justify-center text-primary" onClick={() => setActiveTab('routes')}>
                      View all {filteredRoutes.length} routes
                    </Button>
                  )}
                </div>
              </div>
            )}
            
            {filteredStops.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  Stops
                </h3>
                <div className="space-y-2">
                  {filteredStops.slice(0, 2).map((stop, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <MapPin className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium">{stop.name}</p>
                          <p className="text-xs text-muted-foreground">{stop.area}</p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                  {filteredStops.length > 2 && (
                    <Button variant="ghost" className="w-full justify-center text-primary" onClick={() => setActiveTab('stops')}>
                      View all {filteredStops.length} stops
                    </Button>
                  )}
                </div>
              </div>
            )}
            
            {filteredRoutes.length === 0 && filteredStops.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <p>No results found for "{searchQuery}"</p>
                <p className="text-sm mt-2">Try a different search term</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <MobileTabBar tabs={tabBarItems} />
    </MobileShell>
  );
}