import { motion } from "framer-motion";
import { Target, Eye, Lightbulb, Users, Award, TrendingUp } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuously evolving our curriculum to stay ahead of emerging cyber threats and technologies.",
    },
    {
      icon: Award,
      title: "Integrity",
      description: "Promoting ethical responsibilities and integrity in every cyber action we teach.",
    },
    {
      icon: TrendingUp,
      title: "Impact",
      description: "Creating tangible contributions to the global cybersecurity landscape.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building a supportive network of cybersecurity enthusiasts and professionals.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--secondary)/0.1),transparent_50%)]" />
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About{" "}
              <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                CSDF UK
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Pioneering the future of cybersecurity education and professional development in the United Kingdom
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6 text-secondary">Who We Are</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                At Cyber Security and Digital Forensics UK (United Kingdom), we believe that a robust digital infrastructure starts with knowledgeable and skilled individuals. Our platform provides accessible, practical, and up-to-date cybersecurity education for students, professionals, and organizations.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Join us in our mission to secure the digital landscape and empower the next generation of cyber defenders.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission & Vision</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Driving innovation and excellence in cybersecurity training to empower individuals and organizations
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden group hover:border-secondary/50 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-colors" />
              <Target className="w-12 h-12 text-secondary mb-4 relative z-10" />
              <h3 className="text-2xl font-bold mb-4 relative z-10">Our Mission</h3>
              <ul className="space-y-3 text-muted-foreground relative z-10">
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">•</span>
                  <span>Deliver high-quality practical cybersecurity education and resources that equip the next generation of professionals</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">•</span>
                  <span>Empower individuals with critical cyber defense skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-secondary mt-1">•</span>
                  <span>Foster a community of cybersecurity enthusiasts and experts</span>
                </li>
              </ul>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden group hover:border-secondary/50 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-colors" />
              <Eye className="w-12 h-12 text-accent mb-4 relative z-10" />
              <h3 className="text-2xl font-bold mb-4 relative z-10">Our Vision</h3>
              <ul className="space-y-3 text-muted-foreground relative z-10">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>To be the leading platform for cybersecurity education in the U.K.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Cultivate a safer digital ecosystem worldwide</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Bridge the cybersecurity skills gap</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>Drive continuous innovation in learning methodologies</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Philosophy</h2>
            <p className="text-xl font-semibold text-secondary mb-4">
              Innovation, Integrity, and Impact
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded on the principle of proactive defense, CSDF UK promotes an understanding of ethical responsibilities, integrity in every cyber action, and creating a tangible impact on the security landscape. Our comprehensive programs are designed not just to teach tools and techniques, but to cultivate critical thinking, problem-solving abilities, and a lifelong learning mindset.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <FeatureCard
                key={index}
                icon={value.icon}
                title={value.title}
                description={value.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
