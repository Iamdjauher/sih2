import { RootLayout } from '@/components/layout/RootLayout';

export default function About() {
  return (
    <RootLayout>
      <div className="container py-12 px-4 md:px-6 max-w-4xl">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About CityRoute</h1>
            <p className="text-xl text-muted-foreground">
              Transforming urban transit with real-time tracking and smart notifications.
            </p>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Our Mission</h2>
            <p className="text-muted-foreground">
              At CityRoute, we believe that public transportation should be predictable, reliable, and stress-free. 
              Our mission is to empower commuters with real-time information that helps them navigate their city with confidence.
            </p>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">The Problem We're Solving</h2>
            <p className="text-muted-foreground">
              Urban commuters waste countless hours every year waiting for buses that are running behind schedule or dealing with 
              unexpected delays. Traditional bus schedules are static and don't account for traffic conditions, weather events, or other 
              real-world factors that affect transit times.
            </p>
            <p className="text-muted-foreground">
              Meanwhile, transit authorities lack efficient ways to communicate real-time updates to their riders, creating frustration and 
              reducing trust in public transportation systems.
            </p>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Our Solution</h2>
            <p className="text-muted-foreground">
              CityRoute bridges this gap with a two-sided platform that connects riders with transit information in real-time:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li><strong>For Riders:</strong> Our user-friendly app provides live bus tracking, accurate arrival predictions, and smart notifications.</li>
              <li><strong>For Drivers:</strong> Our simple driver portal allows bus operators to easily update their status and communicate delays.</li>
              <li><strong>For Transit Authorities:</strong> Our analytics dashboard offers insights into route performance and rider patterns.</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Our Team</h2>
            <p className="text-muted-foreground">
              CityRoute was founded by a team of urban planning experts and technology innovators who are passionate about improving city living. 
              With backgrounds spanning public transportation management, software engineering, and user experience design, our team brings a 
              unique perspective to solving urban mobility challenges.
            </p>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">Join Us</h2>
            <p className="text-muted-foreground">
              We're always looking for passionate people to join our mission of transforming urban transit. Whether you're a developer, 
              designer, transit expert, or simply someone who believes in better city transportation, we'd love to hear from you.
            </p>
          </div>
        </div>
      </div>
    </RootLayout>
  );
}