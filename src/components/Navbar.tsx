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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle body scroll when menu or form is open
  useEffect(() => {
    const handleBodyScroll = (isOpen: boolean) => {
      if (isOpen) {
        // Save the current scroll position
        const scrollY = window.scrollY;
        // Add styles to prevent scrolling and prevent layout shift
        document.body.style.position = 'fixed';
        document.body.style.top = `-${scrollY}px`;
        document.body.style.width = '100%';
        document.body.style.overflowY = 'hidden';
      } else {
        // Restore scroll position when menu/form closes
        const scrollY = document.body.style.top;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflowY = '';
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    };

    if (isMenuOpen || isFormOpen) {
      handleBodyScroll(true);
      return () => handleBodyScroll(false);
    }
    
    return () => {
      // Cleanup in case component unmounts with menu/form open
      if (isMenuOpen || isFormOpen) {
        handleBodyScroll(false);
      }
    };
  }, [isMenuOpen, isFormOpen]);

  const toggleForm = () => {
    setIsFormOpen(!isFormOpen);
  };

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get form data
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const formValues = Object.fromEntries(formData.entries());
    
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formValues);
    
    // Show success toast
    toast({
      title: "Visit Scheduled!",
      description: "We've received your request and will contact you shortly to confirm the details.",
      duration: 5000,
    });
    
    // Close the form
    toggleForm();
    
    // Reset the form
    form.reset();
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
                className="text-gray-400 hover:text-gray-500"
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
                    placeholder="Full Name"
                    className="pl-10"
                    required
                  />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="tel"
                    placeholder="Phone Number"
                    className="pl-10"
                    required
                  />
                </div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    className="pl-10"
                    required
                  />
                </div>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="date"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Textarea
                  placeholder="Property Address or Project Name"
                  className="pl-10 min-h-[100px]"
                  required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <Button type="button" variant="outline" onClick={toggleForm}>
                  Cancel
                </Button>
                <Button type="submit" className="bg-gradient-primary hover:opacity-90">
                  Schedule Visit
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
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
              className="text-foreground hover:bg-transparent focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 transition-transform duration-300" />
              ) : (
                <Menu className="w-6 h-6 transition-transform duration-300" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div 
          id="mobile-navigation"
          className={`lg:hidden fixed inset-0 top-16 bg-background/95 backdrop-blur-sm z-30 pt-6 pb-8 px-6 transition-all duration-300 ease-in-out overflow-y-auto h-[calc(100vh-4rem)] ${
            isMenuOpen 
              ? 'opacity-100 translate-y-0 pointer-events-auto' 
              : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
          style={{ 
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'thin',
            scrollbarColor: 'rgba(255, 255, 255, 0.2) transparent'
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
