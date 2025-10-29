import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Bath, 
  BedDouble, 
  Building2, 
  Ruler, 
  Star, 
  TrendingUp, 
  Phone, 
  Download, 
  Maximize2, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2, 
  User, 
  MessageSquare, 
  Calendar, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Link2,
  Layers,
  ParkingSquare,
  Home,
  Users,
  Map,
  Video,
  PhoneCall,
  Mail,
  Clock
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from 'react';

const ProjectDetailsPage2 = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '' });
    }, 3000);
  };
  return (
    <div className="min-h-screen bg-background pt-24">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* LEFT SECTION */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Summary Card */}
          <Card className="p-6 border rounded-lg shadow-sm">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-bold leading-tight md:text-3xl text-foreground">
                    Goyal Orchid Salisbury
                  </h1>
                  <div className="flex items-center text-amber-500">
                    <Star className="h-5 w-5 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-700">4.8</span>
                  </div>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                  <span>Thanisandra Main Road, Bangalore</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  2 BHK Apartment · 1190 Sq-ft · Ready to Move
                </p>
              </div>

              <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                <Badge variant="secondary" className="text-xs">
                  ZERO BROKERAGE
                </Badge>
                <Badge variant="destructive" className="text-xs">
                  UNDER CONSTRUCTION
                </Badge>
              </div>
            </div>

            {/* Price Section */}
            <div className="flex flex-col pt-5 border-t sm:flex-row justify-between items-start sm:items-center border-border">
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">₹1.32 Crore</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="text-muted-foreground">₹11,092/sq.ft</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">EMI: ₹46,000/month</span>
                  <span className="text-green-600 font-medium flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    Good Deal
                  </span>
                </div>
              </div>
              <div className="flex flex-col w-full gap-3 mt-4 sm:flex-row sm:w-auto sm:mt-0">
                <Button 
                  size="lg" 
                  className="text-base font-medium"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Contact Builder
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base font-medium"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Brochure
                </Button>
              </div>
            </div>
          </Card>

          {/* Image + Overview */}
          <Card className="overflow-hidden border rounded-lg shadow-sm">
            <div className="relative group">
              <img
                src="https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg"
                alt="Goyal Orchid Salisbury"
                className="w-full h-[400px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <div className="flex space-x-2">
                  {[1, 2, 3, 4].map((item) => (
                    <div 
                      key={item} 
                      className={`h-2 rounded-full ${item === 1 ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
                    ></div>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="bg-white/90 hover:bg-black text-gray-800 border-0 shadow-sm backdrop-blur-sm"
                >
                  <Maximize2 className="h-4 w-4 mr-1" />
                  View All Photos (24)
                </Button>
              </div>
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-gray-700 text-sm">
                <div className="flex items-center gap-2">
                  <BedDouble className="w-4 h-4 text-gray-400" />
                  <span>2 Beds</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bath className="w-4 h-4 text-gray-400" />
                  <span>2 Baths</span>
                </div>
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-gray-400" />
                  <span>1190 sqft</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  <span>Unfurnished</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>Thanisandra Main Road</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gray-400" />
                  <span>2 Lifts</span>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <p className="text-gray-700 text-sm leading-relaxed">
                  Developed by{" "}
                  <span className="font-semibold text-blue-700">
                    Goyal & Co and Hariyana Group
                  </span>
                  , this project offers elegant 2 & 3 BHK homes designed with
                  comfort and functionality in mind. Strategically located in
                  North Bangalore, it provides easy access to educational,
                  healthcare, and IT hubs.
                </p>
                <div className="mt-3 flex items-center text-sm text-blue-600">
                  <ShieldCheck className="h-4 w-4 mr-1.5" />
                  <span>RERA Approved: PRM/KA/RERA/1251/309/PR/271123/006440</span>
                </div>
              </div>
            </div>
          </Card>

          {/* More Details Section */}
          <Card className="p-6 rounded-2xl border border-gray-200 shadow-sm bg-white">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Property Details
              </h2>
              <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
                View More Details <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500">Price Breakup</h3>
                  <p className="text-gray-900">₹1.32 Cr | ₹5 per sq. unit monthly</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500">Booking Amount</h3>
                  <p className="text-gray-900">₹2.0 Lac</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500">Status</h3>
                  <div className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-yellow-500 mr-2"></div>
                    <span className="text-gray-900">Under Construction</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-gray-500">Furnishing</h3>
                  <p className="text-gray-900">Unfurnished</p>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-2">Address</h3>
                <div className="flex items-start">
                  <MapPin className="h-5 w-5 text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-900">
                    Thanisandra Main Road, Near Manyata Tech Park, 
                    Bangalore - 560064, North Bangalore, Karnataka
                  </p>
                </div>
                <Button variant="outline" size="sm" className="mt-3 text-blue-600 border-blue-200 hover:bg-blue-50 hover:text-black">
                  <MapPin className="h-4 w-4 mr-2" />
                  View on Map
                </Button>
              </div>
              
              <div className="border-t border-gray-100 pt-4">
                <h3 className="text-sm font-medium text-gray-500 mb-3">Developer</h3>
                <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Goyal & Co and Hariyana Group</p>
                    <p className="text-sm text-gray-500">RERA Registered: PR/123456789</p>
                  </div>
                 
                </div>
              </div>
            </div>
          </Card>

          {/* Highlights Section */}
          <Card className="p-6 rounded-2xl border border-gray-200 shadow-sm bg-white">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Project Highlights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Close to Manyata Tech Park and Reputed Schools',
                'Modern Clubhouse with Swimming Pool and Gym',
                '24x7 Security with CCTV Monitoring',
                'Ample Car Parking and Green Landscaping',
                'Jogging Track and Children\'s Play Area',
                'Rainwater Harvesting System',
                'Power Backup and Water Supply',
                'Lift in Each Tower'
              ].map((highlight, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100">
              <h4 className="text-sm font-medium text-gray-500 mb-3">Additional Features</h4>
              <div className="flex flex-wrap gap-2">
                {['Power Backup', 'Water Storage', 'Lift', 'Parking', 'Security', 'Park', 'Rainwater Harvesting', 'Swimming Pool'].map((feature, index) => (
                  <Badge key={index} variant="outline" className="text-gray-700 bg-gray-50 border-gray-200">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="space-y-6">
          <Card className="rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
              <h3 className="text-lg font-semibold">Enquire Now</h3>
              <p className="text-sm text-blue-100 opacity-90">Get the best deal on this property</p>
            </div>
            <div className="p-5">
              <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-gray-100">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-white">Sahil Mehta</p>
                  <p className="text-sm text-gray-500">Property Advisor</p>
                </div>
                <div className="ml-auto flex space-x-2">
                  <Button variant="outline" size="icon" className="group h-9 w-9 rounded-full border-gray-300 hover:bg-blue-600">
                    <Phone className="h-4 w-4 text-blue-600 group-hover:text-white" />
                  </Button>
                  <Button variant="outline" size="icon" className="group h-9 w-9 rounded-full border-gray-300 hover:bg-blue-600">
                    <MessageSquare className="h-4 w-4 text-blue-600 group-hover:text-white" />
                  </Button>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Name</label>
                  <Input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name" 
                    className="h-11"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Email</label>
                  <Input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email" 
                    className="h-11"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Phone</label>
                  <Input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number" 
                    className="h-11"
                    required
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 h-11 text-base font-medium"
                >
                  {isSubmitted ? 'Submitted!' : 'Request Callback'}
                </Button>
                {isSubmitted && (
                  <div className="flex items-center justify-center space-x-2 text-green-600 text-sm mt-2">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Thank you! We'll call you back soon.</span>
                  </div>
                )}
                <p className="text-xs text-center text-gray-500">
                  By submitting, you agree to our Terms & Conditions and Privacy Policy
                </p>
              </form>
            </div>
          </Card>

          <Card className="rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Download Brochure</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get detailed information about this property including floor plans, amenities, and pricing.
              </p>
              <Button
                variant="outline"
                className="w-full h-11 border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-White flex items-center justify-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Download Brochure (PDF 2.4MB)</span>
              </Button>
              
              <div className="mt-4 pt-4 border-t border-gray-100">
                <h4 className="text-sm font-medium text-gray-700 mb-2">Share this property</h4>
                <div className="flex space-x-2">
                  {[
                    { name: 'WhatsApp', icon: <MessageSquare className="h-4 w-4" />, color: 'bg-green-500' },
                    { name: 'Facebook', icon: <Facebook className="h-4 w-4" />, color: 'bg-blue-600' },
                    { name: 'Twitter', icon: <Twitter className="h-4 w-4" />, color: 'bg-sky-500' },
                    { name: 'LinkedIn', icon: <Linkedin className="h-4 w-4" />, color: 'bg-blue-700' },
                    { name: 'Copy Link', icon: <Link2 className="h-4 w-4" />, color: 'bg-gray-600' },
                  ].map((social, index) => (
                    <Button 
                      key={index} 
                      size="icon" 
                      className={`h-9 w-9 rounded-full ${social.color} hover:opacity-90`}
                    >
                      {social.icon}
                      <span className="sr-only">{social.name}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
          
          <Card className="rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-5">
              <h3 className="text-lg font-semibold text-white mb-3">Schedule a Site Visit</h3>
              <p className="text-sm text-gray-600 mb-4">
                Book a free site visit to experience the property in person.
              </p>
              <Button className="w-full h-11 bg-green-600 hover:bg-green-700">
                <Calendar className="h-4 w-4 mr-2" />
                Book Site Visit
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
    </div>
  );
};

export default ProjectDetailsPage2;
