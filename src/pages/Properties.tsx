import { useState, useRef, useEffect } from "react";
import { X, Phone as PhoneIcon } from "lucide-react";

import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Bath, Bed, MapPin, Building2, Phone, ArrowRight } from "lucide-react";
import property1 from "@/assets/gallary1.png";
import property2 from "@/assets/gallary2.png";
import property3 from "@/assets/gallary3.png";
import property4 from "@/assets/gallary4.png";
import property5 from "@/assets/gallary5.png";
import property6 from "@/assets/gallary6.png";
import property7 from "@/assets/gallary7.png";
import property8 from "@/assets/gallary8.png";
import property9 from "@/assets/gallary9.png";
import property10 from "@/assets/gallary10.png";
import property11 from "@/assets/propertydetails1.png";
import property12 from "@/assets/propertydetails2.png";
import property13 from "@/assets/propertydetails3.png";
import property14 from "@/assets/propertydetails4.png";
import property15 from "@/assets/propertydetails5.png";
import property16 from "@/assets/propertydetails6.png";
import property17 from "@/assets/propertydetails7.png";

// Import Swiper React components and styles
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Callback Request Component
const CallbackRequest = ({ onClose }) => {
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Callback requested for:', phone);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4 pt-36">
        <div className="bg-white rounded-xl p-8 w-full max-w-md relative text-center shadow-xl">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="mb-6">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-50 mb-4">
              <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank You!</h3>
            <p className="text-gray-600">We'll call you back shortly.</p>
          </div>
          <Button
            onClick={onClose}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Close
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X className="h-6 w-6" />
        </button>
        
        <div className="text-center mb-6">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-50 mb-4">
            <PhoneIcon className="h-6 w-6 text-red-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-1">Request a Callback</h3>
          <p className="text-gray-600 text-sm">
            We'll give you a call as soon as possible.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500">+91</span>
              </div>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="w-full pl-12 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent focus:outline-none"
                placeholder="Enter your mobile number"
                required
                pattern="[0-9]{10}"
                inputMode="numeric"
              />
            </div>
            <p className="mt-1 text-xs text-gray-500">We'll call you in the next 30 seconds</p>
          </div>
          
          <Button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
          >
            Request Callback Now
          </Button>
        </form>
      </div>
    </div>
  );
};

// Popup Form Component
const GetInfoForm = ({ property, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: `I'm interested in ${property?.title}`,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl p-8 w-full max-w-md relative text-center shadow-xl">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="mb-6">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-50 mb-4">
              <svg className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank You!</h3>
            <p className="text-gray-600">Your request has been submitted successfully.</p>
            <p className="text-gray-500 text-sm mt-2">We'll contact you shortly.</p>
          </div>
          <Button
            onClick={onClose}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
          >
            Close
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md relative shadow-xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          aria-label="Close"
        >
          <X className="h-6 w-6" />
        </button>
        
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-1">Request More Information</h3>
          <p className="text-gray-600 text-sm">
            Please fill out the form below and our team will get back to you shortly about
          </p>
          <p className="text-red-600 font-medium">{property?.title}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:outline-none"
              placeholder="Your name"
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:outline-none"
              placeholder="your.email@example.com"
            />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:outline-none"
              placeholder="+91 1234567890"
            />
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-red-500 focus:border-transparent focus:outline-none"
              placeholder="Your message..."
            ></textarea>
          </div>
          
          <div className="pt-2">
            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Submit Request
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Properties = () => {
  const navigate = useNavigate();
  const [properties] = useState([
    {
      id: 1,
      images: [property1, property2, property3, property4, property5],
      title: "2 BHK Flat for Sale in Thanisandra Main Road, Bangalore",
      project: "Goyal Orchid Salisbury",
      location: "Thanisandra Main Road, Bangalore",
      area: "1190 sqft",
      status: "Under Construction (Poss. by Dec '28)",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 2,
      price: "₹1.32 Cr",
      pricePerSqft: "₹11,092 per sqft",
      builder: "Goyal & Co and Hariyana Group",
      since: "Operating Since: 2022",
      label: "ZERO BROKERAGE",
      desc: "Strategically located at Thanisandra Road, Orchid Salisbury is a home that brings all the luxuries and comforts to you. With every necessity accessible in the vicinity...",
    },
    {
      id: 2,
      images: [property6, property7, property8, property9, property10],
      title: "2 BHK Flat for Sale in Mysore Road, Bangalore",
      project: "Gopalan Olympia",
      location: "Mysore Road, Bangalore",
      area: "1020 sqft",
      status: "Ready to Move",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 2,
      price: "₹1.10 Cr",
      pricePerSqft: "₹10,793 per sqft",
      builder: "Gopalan Enterprises",
      since: "Operating Since: 1984",
      label: "ZERO BROKERAGE",
      desc: "Gopalan Olympia has all flats amenities & delightful extras that meet the needs of your residential apartment's lifestyle...",
    },
    {
      id: 3,
      images: [property11, property12, property13, property14, property15],
      title: "3 BHK Flat for Sale in Sarjapura Attibele Road, Bangalore",
      project: "Inspira Winds of Life",
      location: "Sarjapura Attibele Road, Bangalore",
      area: "1560 sqft",
      status: "Newly Launched",
      transaction: "New Property",
      furnishing: "Semi Furnished",
      bathroom: 3,
      price: "₹1.69 Cr",
      pricePerSqft: "₹8,638 per sqft",
      builder: "Inspira Builders",
      since: "Operating Since: 2019",
      label: "NEWLY LAUNCHED",
      desc: "Inspira Winds of Life offers a world-class living experience in a serene location. Thoughtfully designed with top-tier amenities...",
    },
    {
      id: 4,
      images: [property1, property2, property3, property4, property5],
      title: "3 BHK Flat for Sale in Whitefield, Bangalore",
      project: "Prestige Lakeside Habitat",
      location: "Whitefield, Bangalore",
      area: "1450 sqft",
      status: "Ready to Move",
      transaction: "Resale",
      furnishing: "Semi Furnished",
      bathroom: 3,
      price: "₹1.85 Cr",
      pricePerSqft: "₹12,758 per sqft",
      builder: "Prestige Group",
      since: "Operating Since: 1986",
      label: "PREMIUM",
      desc: "Prestige Lakeside Habitat offers premium 3 BHK apartments with modern amenities and scenic views, located in the heart of Whitefield...",
    },
    {
      id: 5,
      images: [property6, property7, property8, property9, property10],
      title: "4 BHK Villa for Sale in Yelahanka, Bangalore",
      project: "Godrej Woodscape Estate",
      location: "Yelahanka, Bangalore",
      area: "3200 sqft",
      status: "Under Construction (Poss. by Mar '25)",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 4,
      price: "₹4.25 Cr",
      pricePerSqft: "₹13,281 per sqft",
      builder: "Godrej Properties",
      since: "Operating Since: 1990",
      label: "LUXURY",
      desc: "Experience luxury living in these spacious 4 BHK villas with private gardens and premium amenities, located in the peaceful environs of Yelahanka...",
    },
    {
      id: 6,
      images: [property11, property12, property13, property14, property15],
      title: "2 BHK Flat for Sale in Electronic City, Bangalore",
      project: "Sobha Dream Acres",
      location: "Electronic City, Bangalore",
      area: "1080 sqft",
      status: "Ready to Move",
      transaction: "New Property",
      furnishing: "Semi Furnished",
      bathroom: 2,
      price: "₹98.50 L",
      pricePerSqft: "₹9,120 per sqft",
      builder: "Sobha Limited",
      since: "Operating Since: 1995",
      label: "VALUE HOMES",
      desc: "Sobha Dream Acres offers well-designed 2 BHK apartments with modern amenities, located close to major IT hubs in Electronic City...",
    },
    {
      id: 7,
      images: [property1, property2, property3, property4, property5],
      title: "3 BHK Flat for Sale in Hebbal, Bangalore",
      project: "Brigade Exotica",
      location: "Hebbal, Bangalore",
      area: "1650 sqft",
      status: "Under Construction (Poss. by Jun '25)",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 3,
      price: "₹2.15 Cr",
      pricePerSqft: "₹13,030 per sqft",
      builder: "Brigade Group",
      since: "Operating Since: 1986",
      label: "LUXURY",
      desc: "Brigade Exotica offers premium 3 BHK apartments with world-class amenities and excellent connectivity in the upscale Hebbal locality...",
    },
    {
      id: 8,
      images: [property6, property7, property8, property9, property10],
      title: "3 BHK Flat for Sale in Bellandur, Bangalore",
      project: "Prestige Lakeside Habitat",
      location: "Bellandur, Bangalore",
      area: "1580 sqft",
      status: "Ready to Move",
      transaction: "Resale",
      furnishing: "Fully Furnished",
      bathroom: 3,
      price: "₹2.45 Cr",
      pricePerSqft: "₹15,506 per sqft",
      builder: "Prestige Group",
      since: "Operating Since: 1986",
      label: "PREMIUM",
      desc: "Luxurious 3 BHK apartment in the heart of Bellandur, offering premium amenities and excellent connectivity to major IT hubs...",
    },
    {
      id: 9,
      images: [property11, property12, property13, property14, property15],
      title: "4 BHK Duplex for Sale in Sarjapur Road, Bangalore",
      project: "Godrej Palm Retreat",
      location: "Sarjapur Road, Bangalore",
      area: "2850 sqft",
      status: "New Launch",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 4,
      price: "₹3.75 Cr",
      pricePerSqft: "₹13,158 per sqft",
      builder: "Godrej Properties",
      since: "Operating Since: 1990",
      label: "LUXURY VILLAS",
      desc: "Exclusive 4 BHK duplex villas with private terraces and premium amenities in the prime location of Sarjapur Road...",
    },
    {
      id: 10,
      images: [property1, property2, property3, property4, property5],
      title: "2 BHK Flat for Sale in HSR Layout, Bangalore",
      project: "Sobha City",
      location: "HSR Layout, Bangalore",
      area: "1120 sqft",
      status: "Ready to Move",
      transaction: "Resale",
      furnishing: "Semi Furnished",
      bathroom: 2,
      price: "₹1.65 Cr",
      pricePerSqft: "₹14,732 per sqft",
      builder: "Sobha Limited",
      since: "Operating Since: 1995",
      label: "PRIME LOCATION",
      desc: "Well-maintained 2 BHK apartment in the heart of HSR Layout, close to tech parks, schools, and entertainment zones...",
    },
    {
      id: 11,
      images: [property6, property7, property8, property9, property10],
      title: "3 BHK Flat for Sale in Whitefield, Bangalore",
      project: "Brigade Metropolis",
      location: "Whitefield, Bangalore",
      area: "1750 sqft",
      status: "Ready to Move",
      transaction: "New Property",
      furnishing: "Semi Furnished",
      bathroom: 3,
      price: "₹2.35 Cr",
      pricePerSqft: "₹13,429 per sqft",
      builder: "Brigade Group",
      since: "Operating Since: 1986",
      label: "LUXURY",
      desc: "Brigade Metropolis offers premium 3 BHK apartments with panoramic city views and world-class amenities in the heart of Whitefield...",
    },
    {
      id: 12,
      images: [property11, property12, property13, property14, property15],
      title: "4 BHK Villa for Sale in Yelahanka, Bangalore",
      project: "Prestige Lakeside Habitat",
      location: "Yelahanka, Bangalore",
      area: "3400 sqft",
      status: "Under Construction (Poss. by Dec '24)",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 4,
      price: "₹4.75 Cr",
      pricePerSqft: "₹13,971 per sqft",
      builder: "Prestige Group",
      since: "Operating Since: 1986",
      label: "LUXURY VILLAS",
      desc: "Exclusive 4 BHK villas with private pools and landscaped gardens, offering a perfect blend of luxury and tranquility...",
    },
    {
      id: 13,
      images: [property1, property2, property3, property4, property5],
      title: "2 BHK Flat for Sale in Koramangala, Bangalore",
      project: "Sobha Royal Pavilion",
      location: "Koramangala, Bangalore",
      area: "1250 sqft",
      status: "Ready to Move",
      transaction: "Resale",
      furnishing: "Fully Furnished",
      bathroom: 2,
      price: "₹2.10 Cr",
      pricePerSqft: "₹16,800 per sqft",
      builder: "Sobha Limited",
      since: "Operating Since: 1995",
      label: "PRIME LOCATION",
      desc: "Premium 2 BHK apartment in the heart of Koramangala, Bangalore's most sought-after residential and commercial hub...",
    },
    {
      id: 14,
      images: [property6, property7, property8, property9, property10],
      title: "3 BHK Flat for Sale in Sarjapur Road, Bangalore",
      project: "Godrej Air",
      location: "Sarjapur Road, Bangalore",
      area: "1820 sqft",
      status: "Under Construction (Poss. by Sep '25)",
      transaction: "New Property",
      furnishing: "Semi Furnished",
      bathroom: 3,
      price: "₹2.55 Cr",
      pricePerSqft: "₹14,011 per sqft",
      builder: "Godrej Properties",
      since: "Operating Since: 1990",
      label: "LUXURY",
      desc: "Godrej Air offers thoughtfully designed 3 BHK apartments with smart home features and sustainable living solutions...",
    },
    {
      id: 15,
      images: [property11, property12, property13, property14, property15],
      title: "5 BHK Villa for Sale in Devanahalli, Bangalore",
      project: "Puravankara Plush",
      location: "Devanahalli, Bangalore",
      area: "4200 sqft",
      status: "New Launch",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 5,
      price: "₹3.25 Cr",
      pricePerSqft: "₹7,738 per sqft",
      builder: "Puravankara Limited",
      since: "Operating Since: 1975",
      label: "LUXURY VILLAS",
      desc: "Sprawling 5 BHK villas with private gardens, modern amenities, and premium finishes in the rapidly developing Devanahalli area...",
    },
    {
      id: 16,
      images: [property1, property2, property3, property4, property5],
      title: "3 BHK Flat for Sale in Indiranagar, Bangalore",
      project: "Prestige Tranquility",
      location: "Indiranagar, Bangalore",
      area: "1950 sqft",
      status: "Ready to Move",
      transaction: "Resale",
      furnishing: "Fully Furnished",
      bathroom: 3,
      price: "₹3.75 Cr",
      pricePerSqft: "₹19,231 per sqft",
      builder: "Prestige Group",
      since: "Operating Since: 1986",
      label: "PREMIUM",
      desc: "Luxurious 3 BHK apartment in upscale Indiranagar, featuring premium interiors and exclusive amenities...",
    },
    {
      id: 17,
      images: [property6, property7, property8, property9, property10],
      title: "4 BHK Flat for Sale in Whitefield, Bangalore",
      project: "Brigade Cornerstone Utopia",
      location: "Whitefield, Bangalore",
      area: "2350 sqft",
      status: "Ready to Move",
      transaction: "New Property",
      furnishing: "Semi Furnished",
      bathroom: 4,
      price: "₹3.15 Cr",
      pricePerSqft: "₹13,404 per sqft",
      builder: "Brigade Group",
      since: "Operating Since: 1986",
      label: "LUXURY",
      desc: "Spacious 4 BHK apartments in a prime Whitefield location, offering a perfect blend of luxury and convenience...",
    },
    {
      id: 18,
      images: [property11, property12, property13, property14, property15],
      title: "3 BHK Flat for Sale in Jayanagar, Bangalore",
      project: "Sobha Royal Crest",
      location: "Jayanagar, Bangalore",
      area: "1680 sqft",
      status: "Ready to Move",
      transaction: "Resale",
      furnishing: "Semi Furnished",
      bathroom: 3,
      price: "₹2.85 Cr",
      pricePerSqft: "₹16,964 per sqft",
      builder: "Sobha Limited",
      since: "Operating Since: 1995",
      label: "PRIME LOCATION",
      desc: "Elegant 3 BHK apartment in the heart of Jayanagar, one of Bangalore's most established and sought-after neighborhoods...",
    },
    {
      id: 19,
      images: [property1, property2, property3, property4, property5],
      title: "5 BHK Villa for Sale in Sarjapur, Bangalore",
      project: "Godrej Palm Meadows",
      location: "Sarjapur, Bangalore",
      area: "4800 sqft",
      status: "Under Construction (Poss. by Mar '25)",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 5,
      price: "₹5.75 Cr",
      pricePerSqft: "₹11,979 per sqft",
      builder: "Godrej Properties",
      since: "Operating Since: 1990",
      label: "LUXURY VILLAS",
      desc: "Luxurious 5 BHK villas with private pools, landscaped gardens, and premium amenities in the upscale Sarjapur locality...",
    },
    {
      id: 20,
      images: [property6, property7, property8, property9, property10],
      title: "2 BHK Flat for Sale in Electronic City, Bangalore",
      project: "Prestige Sunrise Park",
      location: "Electronic City, Bangalore",
      area: "1180 sqft",
      status: "Ready to Move",
      transaction: "Resale",
      furnishing: "Semi Furnished",
      bathroom: 2,
      price: "₹1.15 Cr",
      pricePerSqft: "₹9,746 per sqft",
      builder: "Prestige Group",
      since: "Operating Since: 1986",
      label: "VALUE HOMES",
      desc: "Well-designed 2 BHK apartments in a prime location of Electronic City, perfect for IT professionals and young families...",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 10]);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [showCallback, setShowCallback] = useState(false);
  
  // Filter properties based on search and filter criteria
  const filteredProperties = properties.filter(property => {
    // Search term filter (matches title, project, or description)
    const matchesSearch = searchTerm === '' || 
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.desc.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Status filter
    const matchesStatus = selectedStatus === 'all' || 
      (selectedStatus === 'ready' && property.status.includes('Ready to Move')) ||
      (selectedStatus === 'under-construction' && property.status.includes('Under Construction')) ||
      (selectedStatus === 'new-launch' && (property.status.includes('New Launch') || property.status.includes('Newly Launched')));
    
    // Property type filter
    const propertyTitle = property.title.toLowerCase();
    const matchesType = selectedType === 'all' ||
      (selectedType === 'apartment' && (propertyTitle.includes('flat') || propertyTitle.includes('apartment'))) ||
      (selectedType === 'villa' && propertyTitle.includes('villa')) ||
      (selectedType === 'plot' && propertyTitle.includes('plot')) ||
      (selectedType === 'commercial' && propertyTitle.includes('commercial'));
    
    // Price range filter
    const priceInCr = parseFloat(property.price.replace(/[^0-9.]/g, '')) / 100; // Convert to crores
    const matchesPrice = 
      priceRange[1] === 10 ? true : // "All Prices" selected
      (priceRange[1] === 1 && priceInCr < 0.5) || // Under 50 Lakhs
      (priceRange[1] === 2 && priceInCr >= 0.5 && priceInCr <= 1) || // 50L - 1Cr
      (priceRange[1] === 3 && priceInCr > 1 && priceInCr <= 1.5) || // 1Cr - 1.5Cr
      (priceRange[1] === 5 && priceInCr > 1.5 && priceInCr <= 2.5) || // 1.5Cr - 2.5Cr
      (priceRange[1] === 10 && priceInCr > 2.5); // Above 2.5Cr
    
    return matchesSearch && matchesStatus && matchesType && matchesPrice;
  });
  
  // Close all modals when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showCallback || selectedProperty) {
        setShowCallback(false);
        setSelectedProperty(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showCallback, selectedProperty]);

  return (
    <div className="bg-gray-100 pt-20 pb-8 md:pt-24 md:pb-12 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-semibold mb-6 sm:mb-8 text-gray-900">
          Properties for Sale
        </h1>

        {/* Search and Filter Section */}
        <div className="bg-white p-4 md:p-6 rounded-xl mb-6 md:mb-8 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search location, project..."
                className="w-full px-4 py-2.5 text-sm sm:text-[15px] rounded-lg bg-white text-gray-900 border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <svg
                className="absolute right-3 top-3 h-4 w-4 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Status Filter */}
            <div>
              <select
                className="w-full px-4 py-2.5 text-sm sm:text-[15px] rounded-lg bg-white text-gray-900 border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="ready">Ready to Move</option>
                <option value="under-construction">Under Construction</option>
                <option value="new-launch">New Launch</option>
              </select>
            </div>

            {/* Property Type */}
            <div>
              <select
                className="w-full px-4 py-2.5 text-sm sm:text-[15px] rounded-lg bg-white text-gray-900 border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="plot">Plot</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>

            {/* Price Range */}
            <div>
              <select
                className="w-full px-4 py-2.5 text-sm sm:text-[15px] rounded-lg bg-white text-gray-900 border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, Number(e.target.value)])}
              >
                <option value="10">All Prices</option>
                <option value="1">Under ₹50 Lakhs</option>
                <option value="2">₹50 Lakhs - ₹1 Cr</option>
                <option value="3">₹1 Cr - ₹1.5 Cr</option>
                <option value="5">₹1.5 Cr - ₹2.5 Cr</option>
                <option value="10">Above ₹2.5 Cr</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-xs sm:text-sm text-gray-600 whitespace-nowrap">Popular Tags:</span>
            {['Luxury', 'Premium', 'Affordable', 'Gated', 'Waterfront', 'Golf'].map((tag) => (
              <button
                key={tag}
                className="px-3 py-1 text-xs sm:text-[13px] rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors whitespace-nowrap border border-gray-200"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        
        <div className="space-y-6">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <Card
                key={property.id}
                onClick={() => navigate(`/project-details/${property.id}`)}
                className="flex flex-col lg:flex-row bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-all hover:border-red-500 cursor-pointer overflow-hidden h-full"
              >
              {/* Left: Image Slider */}
              <div className="relative lg:w-2/5 xl:w-2/5 w-full h-48 sm:h-56 md:h-60 lg:h-64 xl:h-72 flex items-center justify-center bg-gray-100 overflow-hidden">
                <Swiper
                  modules={[Pagination, Autoplay]}
                  spaceBetween={0}
                  slidesPerView={1}
                  pagination={{ clickable: true, dynamicBullets: true }}
                  loop={true}
                  autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                  }}
                  className="w-full h-full rounded-t-xl lg:rounded-l-xl lg:rounded-tr-none"
                >
                  {property.images.map((img, index) => (
                    <SwiperSlide key={index} className="w-full h-full">
                      <img
                        src={img}
                        alt={`${property.title} - ${index + 1}`}
                        className="w-full h-full object-cover"
                        style={{
                          objectFit: 'cover',
                          width: '100%',
                          height: '100%',
                          aspectRatio: '16/9'
                        }}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="absolute top-4 left-4 z-10">
                  <Badge className="bg-red-600 text-white hover:bg-red-700">
                    {property.label}
                  </Badge>
                </div>
              </div>

              {/* Middle: Details */}
              <div className="flex-1 p-4 sm:p-5 md:p-6 flex flex-col h-full min-h-[200px] lg:min-h-[288px]">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 line-clamp-1">
                  {property.title}
                </h3>
                <p className="text-sm text-gray-600 mb-1">{property.project}</p>
                {property.location && (
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <MapPin className="h-3.5 w-3.5 mr-1.5 text-red-500 flex-shrink-0" />
                    <span className="truncate">{property.location}</span>
                  </div>
                )}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-4">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Bed className="h-4 w-4 text-red-500" />
                    <span>{property.area}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <MapPin className="h-4 w-4 text-red-500" />
                    <span>{property.status}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Building2 className="h-4 w-4 text-red-500" />
                    <span>{property.transaction}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <Bath className="h-4 w-4 text-red-500" />
                    <span>{property.furnishing}</span>
                  </div>
                </div>

                <div className="flex-1 flex flex-col justify-end">
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {property.desc}
                  </p>
                  <div className="text-xs text-gray-500 mt-2 line-clamp-1">
                    Builder: {property.builder} • {property.since}
                  </div>
                </div>
              </div>

              {/* Right: Price & Actions */}
              <div className="flex flex-col justify-between lg:w-1/3 xl:w-1/4 border-t lg:border-t-0 lg:border-l border-gray-200 p-4 sm:p-5 md:p-6 lg:px-4 xl:px-6 bg-gray-50 h-full min-h-[150px] lg:min-h-[288px]">
                <div>
                  <p className="text-lg sm:text-xl font-bold text-red-600">{property.price}</p>
                  <p className="text-xs sm:text-sm text-gray-600">{property.pricePerSqft}</p>
                </div>

                <div className="mt-4 flex flex-col sm:flex-row gap-2 w-full">
                  <Button 
                    variant="outline" 
                    className="w-full sm:w-auto text-xs sm:text-sm text-gray-700 border-gray-300 hover:bg-gray-100 hover:text-gray-700 hover:border-gray-400 h-10 sm:h-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowCallback(true);
                    }}
                  >
                    <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1.5 text-red-600" />
                    Callback
                  </Button>
                  <Button 
                    className="w-full sm:w-auto text-xs sm:text-sm bg-red-600 hover:bg-red-700 text-white h-10 sm:h-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProperty(property);
                    }}
                  >
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 ml-1.5" />
                  </Button>
                </div>
              </div>
            </Card>
          ))) : (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm">
              <div className="max-w-md mx-auto">
                <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="mt-4 text-lg font-medium text-gray-900">No properties found</h3>
                <p className="mt-2 text-gray-500">We couldn't find any properties matching your criteria.</p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedStatus('all');
                      setSelectedType('all');
                      setPriceRange([0, 10]);
                    }}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                  >
                    Clear all filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Get Info Popup */}
      {selectedProperty && (
        <GetInfoForm 
          property={selectedProperty} 
          onClose={() => setSelectedProperty(null)} 
        />
      )}
      
      {/* Callback Request Popup */}
      {showCallback && (
        <CallbackRequest onClose={() => setShowCallback(false)} />
      )}
    </div>
  );
};

export default Properties; 