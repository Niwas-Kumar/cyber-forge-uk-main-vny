import { motion } from "framer-motion";
import { Shield, Search, BookOpen, Users, Award, Target, Code, Lock } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: Shield,
      title: "Cybersecurity Training",
      description: "Comprehensive courses covering ethical hacking, penetration testing, network security, and defensive techniques.",
    },
    {
      icon: Search,
      title: "Digital Forensics",
      description: "Learn forensic investigation techniques, evidence collection, and incident response methodologies.",
    },
    {
      icon: Code,
      title: "Secure Coding Practices",
      description: "Master secure software development principles and learn to identify and fix vulnerabilities.",
    },
    {
      icon: Lock,
      title: "Threat Intelligence",
      description: "Understand threat actors, attack patterns, and proactive defense strategies.",
    },
    {
      icon: Users,
      title: "Corporate Training",
      description: "Customized training programs designed for organizations to upskill their security teams.",
    },
    {
      icon: Award,
      title: "Certification Prep",
      description: "Preparation courses for industry-recognized certifications like CEH, OSCP, and more.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--accent)/0.1),transparent_50%)]" />
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our{" "}
              <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Comprehensive cybersecurity and digital forensics solutions tailored to your learning needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <FeatureCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center bg-card border border-border rounded-2xl p-12 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 via-accent/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Target className="w-16 h-16 text-secondary mx-auto mb-6 relative z-10" />
            <h2 className="text-3xl font-bold mb-4 relative z-10">Ready to Level Up Your Skills?</h2>
            <p className="text-lg text-muted-foreground mb-8 relative z-10">
              Join our training programs and become a cybersecurity professional
            </p>
            <Link to="/auth">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-accent relative z-10">
                Enroll Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
