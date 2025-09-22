import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-full h-1/2 bg-gradient-to-b from-transparent to-muted/30"></div>
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/4 translate-y-1/4"></div>
        <div className="absolute left-0 top-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl translate-x-1/4 -translate-y-1/4"></div>
      </div>
      
      <div className="container px-4 md:px-6">
        <motion.div 
          className="max-w-3xl mx-auto text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Ready to Simplify Your Commute?
          </h2>
          <p className="text-muted-foreground md:text-xl">
            Get started with the CityRoute demo to experience the future of city travel.
          </p>
          <div className="flex justify-center pt-4">
            <Link to="/user-login">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Try the User Demo Now
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}