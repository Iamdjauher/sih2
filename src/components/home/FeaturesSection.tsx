import { motion } from 'framer-motion';
import { MapPin, Search, Bell, Compass } from 'lucide-react';

const features = [
  {
    icon: <MapPin className="h-10 w-10" />,
    title: "Live Tracking",
    description: "See your bus move in real-time on a dynamic, easy-to-read map."
  },
  {
    icon: <Search className="h-10 w-10" />,
    title: "Smart Search",
    description: "Instantly find any bus route or stop with our powerful search."
  },
  {
    icon: <Bell className="h-10 w-10" />,
    title: "Instant Alerts",
    description: "Receive notifications for bus arrivals, delays, and important service updates."
  },
  {
    icon: <Compass className="h-10 w-10" />,
    title: "Driver Portal",
    description: "A simple interface for drivers to manage trips and communicate their status effortlessly."
  }
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/40">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            The Easiest Way to Travel
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            CityRoute makes your daily commute smooth and predictable with our innovative features.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center p-6 bg-card rounded-lg border border-border shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="p-3 rounded-full bg-primary/10 text-primary mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}