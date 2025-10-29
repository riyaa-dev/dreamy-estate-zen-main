import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Key, Scale, Building, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Property Buying",
      description: "Expert guidance through every step of purchasing your dream property. From initial search to final closing, we ensure a smooth and stress-free experience.",
      features: [
        "Personalized property search",
        "Market analysis and valuation",
        "Negotiation support",
        "Closing assistance",
      ],
    },
    {
      icon: Key,
      title: "Property Renting",
      description: "Find the perfect rental property or manage your investment properties with our comprehensive rental services.",
      features: [
        "Tenant screening",
        "Lease agreements",
        "Rent collection",
        "Property maintenance coordination",
      ],
    },
    {
      icon: Scale,
      title: "Legal Consultation",
      description: "Navigate complex real estate laws with confidence. Our legal experts provide comprehensive consultation for all your property needs.",
      features: [
        "Contract review",
        "Title verification",
        "Legal documentation",
        "Dispute resolution",
      ],
    },
    {
      icon: Building,
      title: "Property Management",
      description: "Full-service property management to maximize your investment returns while minimizing your stress.",
      features: [
        "24/7 tenant support",
        "Regular maintenance",
        "Financial reporting",
        "Marketing and leasing",
      ],
    },
  ];

  const benefits = [
    "Expert market knowledge",
    "Transparent pricing",
    "Personalized service",
    "Proven track record",
    "24/7 customer support",
    "Comprehensive market analysis",
  ];

  const process = [
    {
      number: "01",
      title: "Discover",
      description: "Share your requirements and budget with our team",
    },
    {
      number: "02",
      title: "Visit",
      description: "Tour handpicked properties that match your criteria",
    },
    {
      number: "03",
      title: "Negotiate",
      description: "We handle negotiations to get you the best deal",
    },
    {
      number: "04",
      title: "Close",
      description: "Complete paperwork and move into your new property",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Services
            </span>
          </h1>
          <p className="text-muted-foreground max-w-3xl">
            Comprehensive real estate solutions tailored to your needs. From buying and selling to property management, we've got you covered.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary/50 transition-all group"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <ul className="space-y-3">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Estatin?</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              What sets us apart from the competition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-card border-border">
                <CardContent className="p-5 flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{benefit}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              A simple, streamlined approach to finding your property
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((step, index) => (
                <div key={index} className="relative">
                  <Card className="bg-card border-border hover:border-primary/50 transition-colors h-full">
                    <CardContent className="p-6">
                      <div className="text-5xl font-bold text-primary/20 mb-4">
                        {step.number}
                      </div>
                      <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                  {index < process.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 w-5 h-5 text-primary/50" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/20 to-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's find your dream property together. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 px-8">
              <Link to="/contact">
                Schedule Consultation
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/50 hover:border-primary px-8">
              <Link to="/properties">
                Browse Properties
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
