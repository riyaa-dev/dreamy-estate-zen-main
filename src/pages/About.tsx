import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Shield, Lightbulb, Trophy, Users, TrendingUp, Award, ArrowRight, Star } from "lucide-react";
import BuildingImg from "@/assets/building.png";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import team3 from "@/assets/team-3.jpg";
import team4 from "@/assets/team-4.jpg";
import client1 from "@/assets/team-1.jpg";
import client2 from "@/assets/team-2.jpg";
import client3 from "@/assets/team-3.jpg";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Values data
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for perfection in every transaction, ensuring the highest standards of service.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "Honesty and transparency guide every interaction with our clients and partners.",
    },
    {
      icon: Shield,
      title: "Trust",
      description: "Building lasting relationships through reliability and consistent results.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Embracing technology and creative solutions to enhance the real estate experience.",
    },
  ];

  // Team data
  const team = [
    {
      name: "John Doe",
      role: "CEO & Founder",
      image: team1,
      social: { twitter: "#", linkedin: "#" }
    },
    {
      name: "Jane Smith",
      role: "Senior Agent",
      image: team2,
      social: { twitter: "#", linkedin: "#" }
    },
    {
      name: "Mike Johnson",
      role: "Property Manager",
      image: team3,
      social: { twitter: "#", linkedin: "#" }
    },
    {
      name: "Sarah Williams",
      role: "Interior Designer",
      image: team4,
      social: { twitter: "#", linkedin: "#" }
    }
  ];

  // Clients data
  const clients = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "Home Buyer",
      avatar: client1,
      testimonial: "The team made the entire process so smooth. Found my dream home within a week!",
      rating: 5
    },
    {
      id: 2,
      name: "Maria Garcia",
      role: "Property Investor",
      avatar: client2,
      testimonial: "Professional service with great attention to detail. Highly recommended!",
      rating: 5
    },
    {
      id: 3,
      name: "David Kim",
      role: "First-time Buyer",
      avatar: client3,
      testimonial: "Patient and knowledgeable agents who really understand the market.",
      rating: 4
    }
  ];

  // Achievements data
  const achievements = [
    { number: "500+", label: "Happy Clients" },
    { number: "$1B+", label: "Properties Sold" },
    { number: "50+", label: "Awards Won" },
    { number: "15+", label: "Years Experience" }
  ];

  const achievementCards = [
    {
      icon: Trophy,
      title: "Top Agency 2023",
      description: "Recognized as the leading real estate agency in the region",
    },
    {
      icon: Users,
      title: "10,000+ Happy Clients",
      description: "Successfully helped thousands find their dream properties",
    },
    {
      icon: TrendingUp,
      title: "$500M+ in Sales",
      description: "Facilitated over half a billion in property transactions",
    },
    {
      icon: Award,
      title: "Excellence Award",
      description: "Awarded for outstanding customer service and satisfaction",
    }
  ];

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-background via-background/95 to-background/90">
      {/* Hero Section */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dimension.png')] opacity-5" />
        </div>
        
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span 
              variants={fadeIn}
              className="inline-block text-sm font-medium text-primary mb-4"
            >
        
            </motion.span>
            <motion.h1 
              variants={fadeIn}
              className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
            >
              Building Dreams, One Home at a Time
            </motion.h1>
            <motion.p 
              variants={fadeIn}
              className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto"
            >
              Where innovation meets integrity in real estate. We're redefining property experiences with a human touch.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Our Journey */}
      <section className="py-20 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background/80" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dimension.png')] opacity-5" />
        </div>
        
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={fadeIn}>
              <motion.span 
                variants={fadeIn}
                className="inline-block text-sm font-medium text-primary mb-4"
              >
              
              </motion.span>
              <motion.h2 
                variants={fadeIn}
                className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
              >
                Our Journey
              </motion.h2>
              <motion.p 
                variants={fadeIn}
                className="text-lg text-muted-foreground mb-6 leading-relaxed"
              >
                Our story is one of continuous growth and meaningful impact. We started as a small team with big dreams, and over the years, we've expanded to become a trusted name in the industry. Our foundation is built on integrity, transparency, and a deep commitment to our clients.
              </motion.p>
              <motion.p 
                variants={fadeIn}
                className="text-lg text-muted-foreground mb-8 leading-relaxed"
              >
                Today, we continue to uphold these values while embracing innovation and excellence. Join us as we continue to create incredible experiences, one property at a time.
              </motion.p>
              
              <motion.div 
                variants={staggerContainer}
                className="grid grid-cols-2 gap-4 mt-12"
              >
                {achievements.map((stat, index) => (
                  <motion.div 
                    key={index}
                    variants={fadeIn}
                    className="group"
                  >
                    <div className="relative p-6 bg-gradient-to-br from-background to-background/80 border border-border/30 rounded-xl hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                      <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent mb-2">
                        {stat.number}
                      </div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                      <div className="absolute -bottom-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent group-hover:via-primary/50 transition-all duration-500" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div 
              variants={fadeIn}
              className="relative"
            >
              <div className="relative w-full h-[500px] rounded-2xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-background/30 z-10" />
                <img
                  src={BuildingImg}
                  alt="Our Journey"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 border-2 border-primary/20 rounded-2xl pointer-events-none z-20 group-hover:border-primary/40 transition-all duration-500" />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/5 rounded-full blur-3xl z-0" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dimension.png')] opacity-10" />
        </div>
        
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-16 max-w-4xl mx-auto"
          >
            <motion.span 
              variants={fadeIn}
              className="inline-block text-sm font-medium text-primary mb-4"
            >
              OUR VALUES
            </motion.span>
            <motion.h2 
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
            >
              What We Stand For
            </motion.h2>
            <motion.p 
              variants={fadeIn}
              className="text-lg text-muted-foreground"
            >
              Our core values guide every decision we make and every interaction we have.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div 
                  key={index}
                  variants={fadeIn}
                  className="group"
                >
                  <Card className="h-full bg-background/50 backdrop-blur-sm border-border/20 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-8">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-24 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-background to-background/90" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dimension.png')] opacity-5" />
        </div>
        
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-16 max-w-4xl mx-auto"
          >
            <motion.span 
              variants={fadeIn}
              className="inline-block text-sm font-medium text-primary mb-4"
            >
              OUR TEAM
            </motion.span>
            <motion.h2 
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
            >
              Meet the Experts
            </motion.h2>
            <motion.p 
              variants={fadeIn}
              className="text-lg text-muted-foreground"
            >
              Our team of dedicated professionals is here to guide you through every step of your real estate journey.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {team.map((member, index) => (
              <motion.div 
                key={index}
                variants={fadeIn}
                className="group"
              >
                <Card className="h-full bg-background/50 backdrop-blur-sm border-border/20 overflow-hidden hover:border-primary/30 transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-semibold text-foreground">{member.name}</h3>
                      <p className="text-primary">{member.role}</p>
                      <div className="flex gap-3 mt-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        <a href={member.social.twitter} className="w-8 h-8 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground/70 hover:text-primary transition-colors">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                          </svg>
                        </a>
                        <a href={member.social.linkedin} className="w-8 h-8 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm text-foreground/70 hover:text-primary transition-colors">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-background/50" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dimension.png')] opacity-10" />
        </div>
        
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-16 max-w-4xl mx-auto"
          >
            <motion.span 
              variants={fadeIn}
              className="inline-block text-sm font-medium text-primary mb-4"
            >
              TESTIMONIALS
            </motion.span>
            <motion.h2 
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
            >
              What Our Clients Say
            </motion.h2>
            <motion.p 
              variants={fadeIn}
              className="text-lg text-muted-foreground"
            >
              Don't just take our word for it. Here's what our clients have to say about their experience with us.
            </motion.p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            {clients.map((client) => (
              <motion.div 
                key={client.id}
                variants={fadeIn}
                className="group"
              >
                <Card className="h-full bg-background/50 backdrop-blur-sm border-border/20 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-full overflow-hidden">
                        <img 
                          src={client.avatar} 
                          alt={client.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-medium">{client.name}</h4>
                        <p className="text-sm text-muted-foreground">{client.role}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-6">"{client.testimonial}"</p>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < client.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-background/50" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dimension.png')] opacity-10" />
        </div>
        
        <div className="container mx-auto px-4">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span 
              variants={fadeIn}
              className="inline-block text-sm font-medium text-primary mb-4"
            >
              GET STARTED
            </motion.span>
            <motion.h2 
              variants={fadeIn}
              className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
            >
              Ready to Find Your Dream Home?
            </motion.h2>
            <motion.p 
              variants={fadeIn}
              className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              Let's make your real estate dreams a reality. Our team is here to help you every step of the way.
            </motion.p>
            <motion.div variants={fadeIn}>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full text-white bg-primary hover:bg-primary/90 transition-colors duration-300"
              >
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
