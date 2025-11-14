import { Link, useLocation } from "react-router-dom";
import { Building2, Menu, X, Calendar, User, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "./ui/use-toast";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle body scroll when form is open
  useEffect(() => {
    if (isFormOpen) {
      // Save the current scroll position
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflowY = 'hidden';
      
      return () => {
        // Restore scroll position when form closes
        const scrollY = document.body.style.top;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflowY = '';
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      };
    }
  }, [isFormOpen]);
  
  // Handle body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      // Prevent body scroll but maintain position
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      
      return () => {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.width = '';
      };
    }
  }, [isMenuOpen]);

  const toggleForm = () => {
    setIsFormOpen(!isFormOpen);
    if (!isFormOpen) {
      // Reset form state when opening
      setSubmitSuccess(false);
      setIsSubmitting(false);
    }
  };

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    
    try {
      setIsSubmitting(true);
      
      // Get form data
      const form = e.target as HTMLFormElement;
      const formData = new FormData(form);
      const formValues = Object.fromEntries(formData.entries());
      
      // Here you would typically send the data to your backend
      console.log('Form submitted:', formValues);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success state
      setSubmitSuccess(true);
      
      // Show success toast with red theme
      toast({
        title: "Visit Scheduled Successfully!",
        description: `Thank you, ${formValues.fullName}. We've received your request to visit ${formValues.propertyAddress || 'the property'} on ${new Date(formValues.visitDate as string).toLocaleDateString()}.`,
        variant: "success",
        duration: 5000,
      });
      
      // Close the form after a delay
      setTimeout(() => {
        toggleForm();
        form.reset();
      }, 2000);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "There was an error submitting your request. Please try again.",
        variant: "destructive",
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/properties", label: "Properties" },
    { path: "/gallery", label: "Gallery" },
    { path: "/services", label: "Services" },
    { path: "/contact", label: "Contact Us" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Schedule Visit Form Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 overflow-y-auto ${
          isFormOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={toggleForm}
      >
        <div 
          className={`bg-white max-w-2xl mx-auto my-8 rounded-lg shadow-xl transform transition-all duration-300 ease-out ${
            isFormOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'
          }`}
          onClick={(e) => e.stopPropagation()}
          style={{
            transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease-out',
            willChange: 'transform, opacity'
          }}
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Schedule a Site Visit</h3>
              <button 
                onClick={toggleForm}
                aria-label="Close form"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    className="pl-10"
                    required
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="tel"
                    name="phoneNumber"
                    placeholder="Phone Number"
                    className="pl-10"
                    required
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    className="pl-10"
                    required
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="date"
                    name="visitDate"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Textarea
                  name="propertyAddress"
                  placeholder="Property Address or Project Name"
                  className="pl-10 min-h-[100px]"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <Button type="button" variant="outline" onClick={toggleForm}>
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className={`transition-all ${submitSuccess ? 'bg-green-600 hover:bg-green-700' : 'bg-gradient-primary hover:opacity-90'}`}
                  disabled={isSubmitting || submitSuccess}
                >
                  {submitSuccess ? (
                    <div className="flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      Scheduled!
                    </div>
                  ) : isSubmitting ? (
                    'Scheduling...'
                  ) : (
                    'Schedule Visit'
                  )}
                </Button>
                {submitSuccess && (
                  <div className="mt-4">
                    <p className="text-sm text-foreground/60">
                      Your request has been received. We will contact you shortly.
                    </p>
                    <Button 
                      type="button" 
                      className="mt-2 bg-transparent hover:bg-transparent focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                      onClick={toggleForm}
                    >
                      Close
                    </Button>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      <nav 
        className={`fixed w-full z-40 transition-all duration-300 ease-in-out ${
          isScrolled 
            ? 'bg-background/95 backdrop-blur-sm border-b border-border' 
            : 'bg-background/95 md:bg-background/80 backdrop-blur-sm xl:bg-transparent xl:backdrop-blur-none'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
      <div className="container mx-auto px-4 sm:px-5 md:px-6 lg:px-8 xl:px-10">
        <div className="flex items-center justify-between h-14 sm:h-16 md:h-[70px] lg:h-20 xl:h-24">
          {/* Logo */}
            <Link 
              to="/" 
              className="flex items-center gap-1.5 sm:gap-2 text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
              aria-label="Home"
            >
              <Building2 className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12 text-primary" />
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Estatin
              </span>
            </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 md:gap-2 lg:gap-3 xl:gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs sm:text-sm md:text-[13px] lg:text-[14px] xl:text-base transition-colors relative group px-1.5 sm:px-2 py-1 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isActive(link.path)
                    ? "text-primary font-semibold"
                    : "text-foreground/90 hover:text-foreground"
                }`}
                aria-current={isActive(link.path) ? 'page' : undefined}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-primary transition-all duration-300 origin-center ${
                    isActive(link.path) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                  aria-hidden="true"
                />
              </Link>
              ))}
              <Link
                to="/login"
                className="ml-2 px-4 py-2 text-sm font-medium text-primary border border-primary rounded-md hover:bg-primary/10 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Login
              </Link>
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden md:block">
              <Button 
                onClick={toggleForm}
                className={`transition-all text-xs sm:text-sm md:text-sm px-3 md:px-4 h-9 md:h-10 ${
                  isFormOpen ? 'bg-primary' : 'bg-gradient-primary hover:opacity-90'
                } whitespace-nowrap`}
                aria-expanded={isFormOpen}
                aria-controls="schedule-form"
              >
                {isFormOpen ? 'Close' : 'Schedule Visit'}
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center ml-2">
            <Button 
              variant="ghost" 
              size="icon"
              className="text-black hover:bg-transparent focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 transition-transform duration-300 text-black" />
              ) : (
                <Menu className="w-6 h-6 transition-transform duration-300 text-black" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          id="mobile-navigation"
          className={`lg:hidden fixed inset-0 top-16 bg-background/95 backdrop-blur-sm z-30 pt-6 pb-8 px-6 transition-all duration-300 ease-in-out overflow-y-auto overscroll-contain ${
            isMenuOpen 
              ? 'opacity-100 translate-y-0 pointer-events-auto' 
              : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
          style={{ 
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(255, 255, 255, 0.2) transparent',
            height: 'calc(100vh - 4rem)'
          }}
          onTouchMove={(e) => {
            // Prevent scrolling the background when menu is open
            if (isMenuOpen) {
              e.stopPropagation();
            }
          }}
          aria-hidden={!isMenuOpen}
        >
          <div className="flex flex-col gap-6 max-w-md mx-auto">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`text-lg py-3 px-4 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                  isActive(link.path)
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-foreground/90 hover:bg-accent/50"
                }`}
                tabIndex={isMenuOpen ? 0 : -1}
                aria-current={isActive(link.path) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Button 
              onClick={() => {
                toggleForm();
                setIsMenuOpen(false);
              }}
              className={`w-full py-6 text-base transition-all ${
                isFormOpen ? 'bg-primary' : 'bg-gradient-primary hover:opacity-90'
              }`}
              tabIndex={isMenuOpen ? 0 : -1}
            >
              {isFormOpen ? 'Close Form' : 'Schedule a site visit'}
            </Button>
          </div>
        </div>
      </div>
    </nav>
    </>
  );
};

export default Navbar;
