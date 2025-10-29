import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useParallax } from "@/hooks/useParallax";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Search, MapPin, Bed, Bath, Ruler, Heart, Star, Home as HomeIcon, Building2, Users, Award, 
  ArrowRight, ChevronLeft, ChevronRight, Wifi, Tv, Coffee, Snowflake, Dumbbell, GlassWater, 
  Utensils, Car, Bell, ShoppingBag, Waves, Droplets, Fan, Droplet, Sofa, 
  WashingMachine, Microwave, Refrigerator, Coffee as CoffeeMaker, Blend as Blender, 
  Lock, Key, Phone, Wind, Sun, Umbrella, Shield, Thermometer, ChevronDown
} from "lucide-react";
import { ComponentType, useEffect } from "react";

// Create aliases for better readability
const Internet = Wifi;
const Television = Tv;
const CoffeeMachine = Coffee;
const AirConditioner = Snowflake;
const Gym = Dumbbell;
const Pool = Waves;
const HotWater = Droplets;
const CeilingFan = Fan;
const RainShower = Droplet;
const LivingArea = Sofa;
const Oven = Microwave;
const Fridge = Refrigerator;
const Reception = Bell;
const Shopping = ShoppingBag;
const Beach = Waves;
const Dryer = Wind;
const Toaster = Oven; // Using Oven as Toaster for now
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import heroImage from "@/assets/hero.png";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
// Define types for the carousel props
interface ArrowProps {
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

// Custom arrow components for the carousel
const NextArrow: ComponentType<ArrowProps> = (props) => {
  const { className, style, onClick } = props;
  return (
    <button
      className={`${className} !right-0 !w-10 !h-10 flex items-center justify-center bg-background/80 backdrop-blur-sm  border border-border rounded-full shadow-lg hover:bg-accent transition-colors`}
      style={{ ...style, zIndex: 1 }}
      onClick={onClick}
      aria-label="Next testimonial"
    >
      <ChevronRight className="w-5 h-5 text-foreground" />
    </button>
  );
};

const PrevArrow: ComponentType<ArrowProps> = (props) => {
  const { className, style, onClick } = props;
  return (
    <button
      className={`${className} !left-0 !w-10 !h-10 flex items-center justify-center bg-background/80 backdrop-blur-sm border border-border rounded-full shadow-lg hover:bg-accent transition-colors`}
      style={{ ...style, zIndex: 1 }}
      onClick={onClick}
      aria-label="Previous testimonial"
    >
      <ChevronLeft className="w-5 h-5 text-foreground" />
    </button>
  );
};

const testimonials = [
  {
    name: "Sarah Johnson",
    rating: 5,
    text: "Estatin helped me find my dream home. Their team was professional, knowledgeable, and made the entire process seamless. Highly recommended!"
  },
  {
    name: "Michael Chen",
    rating: 5,
    text: "As a first-time homebuyer, I was nervous about the process, but the team at Estatin guided me through every step. Couldn't be happier with my new home!"
  },
  {
    name: "Emily Rodriguez",
    rating: 5,
    text: "The level of service I received was exceptional. They really listened to what I was looking for and found properties that matched my criteria perfectly."
  },
  {
    name: "David Kim",
    rating: 5,
    text: "I've worked with many real estate agents over the years, but none as dedicated and responsive as the team at Estatin. They went above and beyond!"
  },
  {
    name: "Jessica Williams",
    rating: 5,
    text: "Selling my home with Estatin was a breeze. They handled everything professionally and got me a great price in record time."
  }
];

const Home = () => {
  const stats = [
    { value: "200+", label: "Properties for Buy & Sell" },
    { value: "10K+", label: "Daily Completed Transactions" },
    { value: "16+", label: "Regular Clients" },
  ];

  const properties = [
    {
      id: 1,
      image: property1,
      title: "Luxury Villa",
      location: "Beverly Hills, CA",
      price: "$2,500,000",
      beds: 5,
      baths: 4,
    },
    {
      id: 2,
      image: property2,
      title: "Modern Penthouse",
      location: "Manhattan, NY",
      price: "$1,800,000",
      beds: 3,
      baths: 3,
    },
    {
      id: 3,
      image: property3,
      title: "Family Home",
      location: "Austin, TX",
      price: "$750,000",
      beds: 4,
      baths: 3,
    },
    {
      id: 4,
      image: property1,
      title: "Beachfront Villa",
      location: "Miami, FL",
      price: "$3,200,000",
      beds: 6,
      baths: 5,
    },
    {
      id: 5,
      image: property2,
      title: "Mountain Retreat",
      location: "Aspen, CO",
      price: "$2,100,000",
      beds: 4,
      baths: 3,
    },
    {
      id: 6,
      image: property3,
      title: "Urban Loft",
      location: "Chicago, IL",
      price: "$950,000",
      beds: 2,
      baths: 2,
    },
    {
      id: 7,
      image: property1,
      title: "Lakeside Cottage",
      location: "Lake Tahoe, CA",
      price: "$1,250,000",
      beds: 3,
      baths: 2,
    },
    {
      id: 8,
      image: property2,
      title: "Historic Townhouse",
      location: "Boston, MA",
      price: "$1,750,000",
      beds: 4,
      baths: 3,
    },
    {
      id: 9,
      image: property3,
      title: "Desert Oasis",
      location: "Scottsdale, AZ",
      price: "$2,300,000",
      beds: 5,
      baths: 4,
    },
    {
      id: 10,
      image: property1,
      title: "Waterfront Condo",
      location: "Seattle, WA",
      price: "$1,100,000",
      beds: 2,
      baths: 2,
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      text: "Estatin helped me find my dream home. Their team was professional, knowledgeable, and made the entire process seamless. Highly recommended!",
    },
    {
      name: "Michael Chen",
      rating: 5,
      text: "Outstanding service! The agents were incredibly patient and understood exactly what I was looking for. Found the perfect investment property within weeks.",
    },
    {
      name: "Emily Rodriguez",
      rating: 5,
      text: "From start to finish, Estatin exceeded my expectations. Their expertise in the market and attention to detail made buying my first home a joy.",
    },
  ];

  const faqs = [
    {
      question: "How do I start the home buying process?",
      answer: "Begin by contacting our team for a consultation. We'll discuss your needs, budget, and preferences, then guide you through property viewings, financing options, and closing procedures.",
    },
    {
      question: "What areas do you serve?",
      answer: "We serve major metropolitan areas across the United States, including California, New York, Texas, and Florida. Contact us to confirm availability in your desired location.",
    },
    {
      question: "Do you offer property management services?",
      answer: "Yes! We provide comprehensive property management services including tenant screening, maintenance coordination, rent collection, and financial reporting.",
    },
    {
      question: "What makes Estatin different from other agencies?",
      answer: "Our commitment to personalized service, market expertise, and transparent communication sets us apart. We prioritize your goals and work tirelessly to achieve them.",
    },
    {
      question: "Can you help with commercial properties?",
      answer: "Absolutely! We handle both residential and commercial real estate transactions, offering specialized expertise for investors and business owners.",
    },
  ];

  const parallaxStyle = useParallax(5);

  // Animation styles moved to a style tag in the head
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideInLeft {
        from {
          opacity: 0;
          transform: translateX(-20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      @keyframes slideInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      .animate-slide-in-left {
        animation: slideInLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        opacity: 0;
        animation-delay: var(--delay, 0s);
      }
      .animate-slide-in-up {
        animation: slideInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        opacity: 0;
        animation-delay: var(--delay, 0s);
      }
      .animate-fade-in-up {
        animation: slideInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        opacity: 0;
        animation-delay: var(--delay, 0s);
      }
      .animate-slide-in-left {
        animation: slideInLeft 1.0s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .animate-fill-forwards {
        animation-fill-mode: forwards;
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div className="min-h-screen pt-20 scroll-smooth">
      {/* Hero Section */}
      <section className="relative h-[85vh] sm:h-[75vh] flex items-center overflow-hidden pb-12 sm:pb-0">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Luxury Home" 
            className="w-full h-full object-cover blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/80 to-background/70" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 ">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="animate-fade-in text-white">
              <div className="inline-flex items-center gap-2 mb-4 sm:mb-6 text-xs sm:text-sm text-white/80 overflow-hidden">
                <Building2 className="w-4 h-4 animate-slide-in-left" style={{"--delay": "0.2s"} as React.CSSProperties} />
                <span className="inline-block animate-slide-in-left" style={{"--delay": "0.3s"} as React.CSSProperties}>
                  Real Estate Agency
                </span>
              </div>
              <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 xs:mb-4 sm:mb-6 leading-tight overflow-hidden">
  <span className="block overflow-hidden">
    <span className="inline-block animate-slide-in-left [animation-delay:0.3s] opacity-0 translate-x-[-20px] animate-fill-forwards">
      Discover Your Dream
    </span>
  </span>
  <span className="block overflow-hidden">
    <span className="inline-block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent animate-slide-in-left [animation-delay:0.5s] opacity-0 translate-x-[-20px] animate-fill-forwards">
      Property with Estatin
    </span>
  </span>
</h1>
              <p className="text-sm xs:text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 md:mb-8 max-w-xl leading-relaxed overflow-hidden">
                <span className="inline-block animate-fade-in-up" style={{"--delay": "0.7s"} as React.CSSProperties}>
                  Your gateway to finding the perfect property. We turn dreams into addresses by helping you navigate the real estate market with ease.
                </span>
              </p>
              <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 animate-fade-in-up animation-delay-200">
                <Button 
                  asChild 
                  size="lg" 
                  className="relative overflow-hidden w-full xs:w-auto bg-primary hover:bg-primary/90 text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 transition-all duration-200 hover:shadow-lg"
                >
                  <Link to="/properties">
                    <span className="relative">Learn More</span>
                  </Link>
                </Button>
                <Button 
                  asChild 
                  variant="outline" 
                  size="lg" 
                  className="relative w-full xs:w-auto text-base sm:text-lg px-6 sm:px-8 py-4 sm:py-6 border-primary/50 bg-background/80 hover:bg-background/90 hover:border-primary transition-all duration-200 hover:shadow-lg"
                >
                  <Link to="/properties">
                    <span className="relative">Browse Properties</span>
                  </Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12">
                {stats.map((stat, index) => (
                  <div key={index}>
                    <div className="text-3xl md:text-4xl font-bold text-foreground mb-1">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden lg:block absolute inset-0 left-1/2 w-[80%] h-full -top-14">
              <img
                src={heroImage}
                alt="Modern Building"
                className="w-full h-full object-cover"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  objectFit: 'cover',
                  objectPosition: 'left center',
                  width: '100%',
                  height: '100%',
                  minHeight: '100vh'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-14 relative">
  {/* Background gradient */}
  <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/50 to-background" />

  <div className=" mx-auto px-4">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
      {[
        { icon: Building2, title: "Find Your Dream Home", desc: "Explore curated properties that match your lifestyle and budget." },
        { icon: Award, title: "Unlock Property Value", desc: "Get expert market insights to maximize your investment." },
        { icon: Users, title: "Effortless Property Management", desc: "Stress-free management solutions for property owners." },
        { icon: Star, title: "Smart Investments, Informed Choices", desc: "Make confident decisions backed by data and expertise." },
      ].map((service, index) => (
        <Card
          key={index}
          className="bg-card/60 backdrop-blur-xl border border-border/30 hover:border-primary/40 transition-all group hover:shadow-2xl hover:-translate-y-2 rounded-2xl"
        >
          <CardContent className="p-6 flex flex-col items-start">
            {/* Icon with hover animation */}
            <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-primary/20 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110">
              <service.icon className="w-7 h-7 text-primary" />
            </div>

            {/* Title with gradient text */}
            <h3 className="text-xl md:text-2xl font-extrabold mb-3 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              {service.desc}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>




      {/* Featured Properties */}
      <section className="relative overflow-hidden py-16">
        {/* Enhanced Background with more visible pattern and gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95" />
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'80\' height=\'80\' viewBox=\'0 0 80 80\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C92AC\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M50 50c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10zM10 10c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10c0 5.523-4.477 10-10 10S0 25.523 0 20s4.477-10 10-10zm10 8c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8zm40 40c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z\' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            backgroundSize: '100px 100px',
            backgroundBlendMode: 'overlay'
          }} />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 to-background/70" />
        </div>
        <div className=" mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-3 py-1 text-xs font-medium text-primary bg-primary/10 rounded-full mb-4">
              Premium Listings
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              Discover Your Next Home
            </h2>
            <p className="text-lg text-muted-foreground">
              Handpicked selection of premium properties designed to match your lifestyle
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {properties.map((property) => (
              <div 
                key={property.id}
                className="group relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-sm border border-border/30 hover:border-primary/40 transition-all duration-300 hover:shadow-lg"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden aspect-[4/3] w-full">
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Image */}
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 left-4 z-20 transform transition-transform duration-300 group-hover:scale-100">
                    <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-primary/90 text-white backdrop-blur-sm">
                      {property.price}
                    </span>
                  </div>
                  
                  {/* Hover Action Buttons */}
                  <div className="absolute inset-0 flex items-end p-6 z-20 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <Link to={`/properties/${property.id}`} className="w-full">
                      <Button className="w-full bg-white/90 hover:bg-white text-black">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
                
                {/* Card Content */}
                <div className="p-6">
                  {/* Title and Location */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">
                      {property.title}
                    </h3>
                    <div className="flex items-center text-muted-foreground text-sm">
                      <MapPin className="w-4 h-4 mr-1.5 text-primary" />
                      <span>{property.location}</span>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-2">
                    Beautiful property with modern amenities in a prime location, featuring spacious rooms and stunning views.
                  </p>
                  
                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 bg-secondary/20 px-3 py-1.5 rounded-full text-sm text-foreground/80 transition-colors duration-300">
                      <Bed className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{property.beds} Beds</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-secondary/20 px-3 py-1.5 rounded-full text-sm text-foreground/80 transition-colors duration-300">
                      <Bath className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{property.baths} Baths</span>
                    </span>
                  </div>
                  
                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-border/30">
                    <div className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                      {property.price}
                    </div>
                    <Link to={`/properties/${property.id}`}>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="border-primary/20 hover:border-primary/50 hover:bg-primary/5 transition-colors"
                      >
                        View More
                      </Button>
                    </Link>
                  </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/10 pointer-events-none transition-all duration-500" />
              </div>
            ))}
          </div>
          
          {/* CTA Button */}
          <div className="mt-16 text-center">
            <Link to="/properties">
              <Button 
                size="lg" 
                className="relative group overflow-hidden px-8 py-6 text-base font-medium"
              >
                <span className="relative z-10">Explore All Properties</span>
                <span className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0" />
                <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 relative overflow-hidden">
      {/* 🎨 Background Pattern + Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      {/* 🏗️ Header */}
      <div className="mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 sm:mb-8 md:mb-10 ">
          <div className="w-full md:max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3 leading-tight ">
              What Our Clients Say
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-lg">
              Read the success stories and heartfelt testimonials from our valued
              clients.
            </p>
          </div>

          <Link to="/about" className="mt-4 sm:mt-5 md:mt-0 w-full md:w-auto">
            <Button variant="ghost" className="w-full md:w-auto text-primary hover:text-white text-sm sm:text-base">
              View All Testimonials
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* 🧩 Continuous Slider */}
        <div className="relative w-full px-0 sm:px-2 md:px-4 lg:px-6">
          {/* Gradient edges - hidden on mobile */}
          <div className="hidden md:block absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="hidden md:block absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <Slider
            dots={true}
            infinite={true}
            slidesToShow={3}
            slidesToScroll={1}
            autoplay={true}
            autoplaySpeed={4000}
            speed={800}
            cssEase="cubic-bezier(0.4, 0, 0.2, 1)"
            arrows={false}
            pauseOnHover={true}
            draggable={true}
            touchMove={true}
            swipeToSlide={true}
            centerMode={false}
            className="pb-6 sm:pb-8"
            responsive={[
              {
                breakpoint: 1280,
                settings: { 
                  slidesToShow: 3,
                  dots: true,
                  draggable: true,
                  touchMove: true
                },
              },
              {
                breakpoint: 1024,
                settings: { 
                  slidesToShow: 2,
                  centerMode: false,
                  dots: true,
                  draggable: true,
                  touchMove: true,
                  centerPadding: '0',
                  slidesToScroll: 1
                },
              },
              {
                breakpoint: 768,
                settings: {
                  slidesToShow: 1.2,
                  centerMode: true,
                  centerPadding: '16px',
                  dots: true,
                  draggable: true,
                  touchMove: true,
                  swipeToSlide: true,
                  slidesToScroll: 1
                },
              },
              {
                breakpoint: 480,
                settings: {
                  slidesToShow: 1.1,
                  centerMode: true,
                  centerPadding: '16px',
                  dots: true,
                  draggable: true,
                  touchMove: true,
                  swipeToSlide: true,
                  slidesToScroll: 1
                },
              },
              {
                breakpoint: 375,
                settings: {
                  slidesToShow: 1,
                  centerMode: true,
                  centerPadding: '16px',
                  dots: true,
                  draggable: true,
                  touchMove: true,
                  swipeToSlide: true,
                  slidesToScroll: 1
                },
              }
            ]}
          >
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div key={index} className="px-1 sm:px-2 w-full h-full">
                <div className="group relative h-full">
                  {/* Glow Hover Background - Only on hover for non-touch devices */}
                  <div className="hidden sm:block absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-300 group-hover:duration-200" />

                  {/* Testimonial Card */}
                  <Card className="bg-card/60 backdrop-blur-xl border border-border/40 group-hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 h-full rounded-2xl shadow-md hover:shadow-lg mx-auto w-[calc(100%-16px)] sm:w-full">
                    <CardContent className="p-4 sm:p-5 md:p-6">
                      {/* ⭐ Rating */}
                      <div className="flex gap-1 mb-2 sm:mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                              i < testimonial.rating
                                ? "fill-primary text-primary"
                                : "text-muted-foreground/20"
                            }`}
                          />
                        ))}
                      </div>

                      {/* 📝 Testimonial */}
                      <h3 className="font-bold text-[15px] sm:text-base md:text-lg mb-1.5 sm:mb-2.5 text-foreground line-clamp-2">
                        {testimonial.title || 'Exceptional Service!'}
                      </h3>
                      <p className="text-muted-foreground text-[13px] sm:text-sm md:text-base mb-3 sm:mb-4 leading-relaxed line-clamp-3 sm:line-clamp-4">
                        "{testimonial.text}"
                      </p>

                      {/* 👤 Client Info */}
                      <div className="flex items-center gap-3 pt-3 sm:pt-4 border-t border-border/30">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex-shrink-0 flex items-center justify-center">
                          <Users className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-[13px] sm:text-sm text-foreground truncate">
                            {testimonial.name}
                          </p>
                          <p className="text-[11px] sm:text-xs text-muted-foreground">
                            Satisfied Customer
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>

      {/* Amenities Section */}
      <section className="py-16 bg-primary/10">
        <div className="container mx-auto px-4 ">
          <div className="text-center mb-12 ">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Amenities</h2>
            <p className="text-white/80 max-w-2xl mx-auto">Experience comfort and convenience with our premium amenities</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 max-w-6xl mx-auto ">
            {[
              { icon: Internet, name: 'WiFi' },
            
        
              { icon: AirConditioner, name: 'Air Conditioning' },
              { icon: Gym, name: 'Gym' },
              { icon: Pool, name: 'Swimming Pool' },
              { icon: Utensils, name: 'Kitchen' },
              { icon: Car, name: 'Free Parking' },
              { icon: Reception, name: '24/7 Reception' },
            
              { icon: Beach, name: 'Beach Access' },
              { icon: HotWater, name: 'Hot Water' },
              { icon: CeilingFan, name: 'Ceiling Fan' },
            
              { icon: LivingArea, name: 'Living Area' },
    
            
           
            
             
              { icon: Lock, name: 'Safe' },
              { icon: Shield, name: 'Security' },
        ,
              { icon: Sun, name: 'Heating' },
              { icon: Umbrella, name: 'Balcony' },
             
              
          
            ].map((amenity, index) => {
              const IconComponent = amenity.icon;
              return (
                <div 
                  key={index}
                  className="flex flex-col items-center justify-center p-6 bg-primary/10 rounded-xl border border-primary/20 shadow-sm hover:bg-white hover:border-white hover:shadow-lg transition-all duration-300 hover:scale-[1.02] group"
                >
                  <div className="w-16 h-16 rounded-full bg-white/20 group-hover:bg-black flex items-center justify-center mb-3 text-white group-hover:text-white">
                    <IconComponent className="w-8 h-8 group-hover:text-white" />
                  </div>
                  <span className="text-base font-medium text-white group-hover:text-black text-center">{amenity.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-b from-background via-background/80 to-background">
  {/* Background Design */}
  <div className="absolute inset-0 -z-10 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/40 via-background to-background" />
  <div className="absolute inset-0 -z-10 bg-[url('/noise.svg')] opacity-5"></div>

  <div className="container mx-auto px-6 max-w-4xl text-center">
    {/* Header */}
    <div className="mb-16">
      <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent animate-fade-in">
        Frequently Asked Questions
      </h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        Get clear answers about our property services, booking process, and support.  
        We’re here to make your real estate journey smooth and transparent.
      </p>
    </div>

    {/* Accordion */}
    <Accordion type="single" collapsible className="space-y-5">
      {[
        {
          question: "How do I start finding a property on Estatin?",
          answer:
            "Simply browse through our listings, apply smart filters like location, price range, and amenities. You can also schedule virtual or in-person tours directly from our website.",
        },
        {
          question: "Is there a service fee for property buyers or renters?",
          answer:
            "No hidden charges! Our platform is free for property seekers. We only charge sellers or agents a minimal service fee for listing and verification.",
        },
        {
          question: "Can I list my own property for sale or rent?",
          answer:
            "Absolutely! You can create an account and list your property in just a few steps. Our team reviews every listing to ensure authenticity and safety.",
        },
        {
          question: "Do you offer legal or loan assistance?",
          answer:
            "Yes, we collaborate with verified legal and financial experts who can help with documentation, home loans, and ownership transfers.",
        },
        {
          question: "How can I contact customer support?",
          answer:
            "Our support team is available 24/7 through live chat, email, or WhatsApp. You can also visit the ‘Contact Us’ page for more details.",
        },
      ].map((faq, index) => (
        <AccordionItem
          key={index}
          value={`item-${index}`}
          className="group bg-card/60 backdrop-blur-md border border-border/40 hover:border-primary/40 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
        >
          {/* Accordion Trigger - only one arrow now */}
          <AccordionTrigger className="flex justify-between items-center px-6 py-5 text-left hover:no-underline [&>svg]:hidden">
            <span className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
              <svg
                className="w-5 h-5 text-primary/80"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 10h.01M12 10h.01M16 10h.01M21 16.5A2.5 2.5 0 0118.5 19h-13A2.5 2.5 0 013 16.5v-9A2.5 2.5 0 015.5 5h13A2.5 2.5 0 0121 7.5v9z"
                />
              </svg>
              {faq.question}
            </span>
            {/* Custom ChevronDown icon */}
            <svg 
              className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 9l-7 7-7-7" 
              />
            </svg>
          </AccordionTrigger>

          <AccordionContent className="px-6 pb-5 pt-0 text-muted-foreground leading-relaxed animate-slide-up">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>

    {/* Footer CTA */}
    <div className="mt-16 text-center">
      <p className="text-muted-foreground mb-4">
        Still have questions? We’d love to help.
      </p>
      <Link to="/properties">
        <Button size="lg" className="rounded-full">
          Contact Support
        </Button>
      </Link>
    </div>
  </div>
</section>


    </div>
  );
};

export default Home;
