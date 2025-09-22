import { RootLayout } from '@/components/layout/RootLayout';
import { Check, MapPin, Bell, Search, Compass, Clock, Shield, BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function Features() {
  const features = [
    {
      icon: <MapPin className="h-10 w-10" />,
      title: "Live Bus Tracking",
      description: "See the exact location of your bus on an interactive map. Watch as it moves in real-time along its route, giving you a precise estimate of when it will arrive at your stop."
    },
    {
      icon: <Bell className="h-10 w-10" />,
      title: "Smart Notifications",
      description: "Subscribe to alerts for your regular routes and receive timely updates about delays, detours, or service changes. Get notified when your bus is approaching your stop."
    },
    {
      icon: <Search className="h-10 w-10" />,
      title: "Intelligent Search",
      description: "Quickly find routes, stops, and destinations with our powerful search feature. Save your frequent searches and access them with one tap."
    },
    {
      icon: <Clock className="h-10 w-10" />,
      title: "Accurate ETAs",
      description: "Our advanced algorithm considers traffic conditions, historical data, and real-time driver updates to provide the most accurate arrival time estimates possible."
    },
    {
      icon: <Compass className="h-10 w-10" />,
      title: "Simple Driver Interface",
      description: "Bus drivers can easily update their status, report delays, and communicate with the system through a streamlined, distraction-free interface designed for on-the-go use."
    },
    {
      icon: <Shield className="h-10 w-10" />,
      title: "Privacy-Focused",
      description: "Your location data is only used to provide you with relevant transit information and is never shared with third parties or used for advertising."
    },
    {
      icon: <BarChart3 className="h-10 w-10" />,
      title: "Ridership Analytics",
      description: "Transit authorities gain valuable insights into passenger patterns, peak usage times, and route efficiency to optimize service planning."
    }
  ];

  return (
    <RootLayout>
      <div className="container py-12 px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Powerful Features for Better Transit
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground text-lg">
            CityRoute combines cutting-edge technology with thoughtful design to transform the public transit experience.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border border-border">
              <CardHeader>
                <div className="p-2 w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-3">
                  {feature.icon}
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-20 bg-muted/50 border border-border rounded-xl p-8 md:p-10">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-center mb-8">Why Choose CityRoute?</h2>
            
            <div className="space-y-4">
              {[
                "Never miss your bus or waste time waiting at stops",
                "Reduce commute stress with reliable arrival predictions",
                "Stay informed about service changes and disruptions",
                "Plan your day more efficiently with accurate transit times",
                "Enjoy a more predictable and pleasant commuting experience"
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="min-w-[20px] min-h-[20px] rounded-full bg-primary/20 text-primary flex items-center justify-center mt-0.5">
                    <Check className="h-3 w-3" />
                  </div>
                  <p className="text-foreground">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RootLayout>
  );
}