import { motion } from "framer-motion";
import { FileText, Download, BookOpen, Video, Code, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Resources = () => {
  const resources = [
    {
      icon: FileText,
      title: "Cybersecurity Best Practices Guide",
      description: "Comprehensive guide covering essential security practices for individuals and organizations.",
      type: "PDF",
      size: "2.5 MB",
    },
    {
      icon: BookOpen,
      title: "Introduction to Ethical Hacking",
      description: "Beginner-friendly ebook on ethical hacking fundamentals and methodologies.",
      type: "EBOOK",
      size: "5.1 MB",
    },
    {
      icon: Video,
      title: "Network Security Tutorial Series",
      description: "Video tutorials covering network security concepts and hands-on demonstrations.",
      type: "VIDEO",
      size: "1.2 GB",
    },
    {
      icon: Code,
      title: "Secure Coding Cheat Sheet",
      description: "Quick reference guide for writing secure code across multiple programming languages.",
      type: "PDF",
      size: "1.8 MB",
    },
    {
      icon: Shield,
      title: "Incident Response Playbook",
      description: "Step-by-step guide for handling security incidents and data breaches.",
      type: "PDF",
      size: "3.2 MB",
    },
    {
      icon: BookOpen,
      title: "OSINT Investigation Toolkit",
      description: "Collection of tools and techniques for open-source intelligence gathering.",
      type: "GUIDE",
      size: "2.0 MB",
    },
  ];

  const categories = ["All", "Guides", "Ebooks", "Videos", "Tools"];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,hsl(var(--accent)/0.1),transparent_50%)]" />
        
        <div className="relative container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Learning{" "}
              <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                Resources
              </span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Free resources, guides, and tools to accelerate your cybersecurity learning journey
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                size="sm"
                className={index === 0 ? "bg-secondary text-secondary-foreground hover:bg-accent" : ""}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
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
                    {/* Icon */}
                    <div className="mb-4 inline-flex p-3 rounded-xl bg-secondary/10 text-secondary group-hover:scale-110 transition-transform duration-300">
                      <resource.icon className="w-6 h-6" />
                    </div>

                    {/* Type Badge */}
                    <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-3">
                      {resource.type}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold mb-2 group-hover:text-secondary transition-colors">
                      {resource.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {resource.description}
                    </p>

                    {/* Size */}
                    <p className="text-xs text-muted-foreground mb-4">Size: {resource.size}</p>

                    {/* Download Button */}
                    <Button className="w-full bg-secondary text-secondary-foreground hover:bg-accent" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Download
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

export default Resources;
