import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const Events = () => {
  const events = [
    {
      title: "Ethical Hacking Workshop",
      date: "March 15, 2025",
      time: "10:00 AM - 4:00 PM",
      location: "Online",
      attendees: 50,
      description: "Hands-on workshop covering the fundamentals of ethical hacking and penetration testing.",
      category: "Workshop",
    },
    {
      title: "Cybersecurity Career Fair",
      date: "March 22, 2025",
      time: "9:00 AM - 5:00 PM",
      location: "London, UK",
      attendees: 200,
      description: "Connect with top cybersecurity employers and explore career opportunities.",
      category: "Career",
    },
    {
      title: "Digital Forensics Masterclass",
      date: "April 5, 2025",
      time: "2:00 PM - 6:00 PM",
      location: "Online",
      attendees: 30,
      description: "Advanced techniques in digital forensics and incident response.",
      category: "Masterclass",
    },
    {
      title: "Threat Intelligence Summit",
      date: "April 18, 2025",
      time: "9:00 AM - 3:00 PM",
      location: "Manchester, UK",
      attendees: 150,
      description: "Latest trends in threat intelligence and cyber defense strategies.",
      category: "Summit",
    },
    {
      title: "Web Application Security Bootcamp",
      date: "May 3, 2025",
      time: "10:00 AM - 5:00 PM",
      location: "Online",
      attendees: 75,
      description: "Intensive training on securing web applications and APIs.",
      category: "Bootcamp",
    },
    {
      title: "Network Security Workshop",
      date: "May 20, 2025",
      time: "1:00 PM - 5:00 PM",
      location: "Birmingham, UK",
      attendees: 40,
      description: "Practical network security techniques and best practices.",
      category: "Workshop",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,hsl(var(--secondary)/0.1),transparent_50%)]" />
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Upcoming{" "}
              <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                Events
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Join our workshops, seminars, and training sessions to enhance your cybersecurity skills
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-card border border-border rounded-2xl p-6 h-full hover:border-secondary/50 transition-all duration-300 relative overflow-hidden">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    {/* Category Badge */}
                    <div className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium mb-4">
                      {event.category}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-3 group-hover:text-secondary transition-colors">
                      {event.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {event.description}
                    </p>

                    {/* Event Details */}
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 text-secondary" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 text-secondary" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-secondary" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4 text-secondary" />
                        <span>{event.attendees} spots available</span>
                      </div>
                    </div>

                    {/* Register Button */}
                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-accent" size="sm">
                      Register Now
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
