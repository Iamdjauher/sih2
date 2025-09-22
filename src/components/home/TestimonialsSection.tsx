import { motion } from 'framer-motion';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "CityRoute has completely changed my daily commute! I save so much time by knowing exactly when my bus will arrive.",
    author: "Sarah J.",
    role: "Daily Commuter"
  },
  {
    quote: "As a student, getting to my classes on time is crucial. This app is an absolute lifesaver. The real-time tracking is incredibly accurate.",
    author: "Mike P.",
    role: "University Student"
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-20">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
            What Our Riders Are Saying
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            Don't take our word for it — hear from the people who use CityRoute every day.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full">
                <CardContent className="p-6">
                  <div className="flex flex-col h-full">
                    <Quote className="h-8 w-8 text-primary mb-4 opacity-70" />
                    <p className="flex-1 text-lg mb-6">"{testimonial.quote}"</p>
                    <div className="flex items-center">
                      <Avatar className="h-10 w-10 mr-3 border-2 border-primary/20">
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                          {testimonial.author.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}