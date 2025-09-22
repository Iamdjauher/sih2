import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] rounded-full bg-primary/10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] rounded-full bg-secondary/10 blur-3xl"></div>
      </div>
      
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div 
            className="flex flex-col justify-center space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
                Navigate Your City with Confidence
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Get live bus locations, accurate ETAs, and seamless route tracking. Never miss your bus again with CityRoute.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/user-login">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90" size="lg">
                  View User App Demo
                </Button>
              </Link>
              <Link to="/driver-login">
                <Button variant="outline" size="lg">
                  View Driver App Demo
                </Button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            className="mx-auto lg:ml-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img
              alt="Person using CityRoute app at a bus stop"
              className="aspect-video rounded-xl object-cover shadow-xl"
              src="https://storage.googleapis.com/fenado-ai-farm-public/generated/7d4da9a7-b954-47d7-b3d8-4c609ffa74ed.png"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}