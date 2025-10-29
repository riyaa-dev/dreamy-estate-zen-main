import { useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Bed, Bath, Ruler, Heart, Star, Home as HomeIcon, Building2, Users, Award, 
  ArrowRight, ChevronLeft, ChevronRight, Share2, Mail, Phone, ArrowLeft, Sparkles } from "lucide-react";
import PropertyDetails1Img from "@/assets/propertydetails1.png";
import PropertyDetails2Img from "@/assets/propertydetails2.png";
import PropertyDetails3Img from "@/assets/propertydetails3.png";
import PropertyDetails4Img from "@/assets/propertydetails4.png";
import PropertyDetails5Img from "@/assets/propertydetails5.png";
import PropertyDetails6Img from "@/assets/propertydetails6.png";
import PropertyDetails7Img from "@/assets/propertydetails7.png";
import PropertyVideo from "@/assets/3773486-hd_1920_1080_30fps.mp4";

const PropertyDetails = () => {
  const { id } = useParams();
  const [isFavorite, setIsFavorite] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    if (isVideoPlaying) {
      videoRef.current?.pause();
    } else {
      videoRef.current?.play();
    }
    setIsVideoPlaying(!isVideoPlaying);
  };

  const property = {
    id,
    title: "Seaside Serenity Villa",
    location: "Malibu, California",
    price: "$1,250,000",
    bedrooms: 4,
    bathrooms: 3,
    area: "2,500 Square Feet",
    description:
      "Discover your own piece of paradise with the Seaside Serenity Villa. With an open floor plan, breathtaking ocean views from every room, and direct access to a pristine sandy beach, this property is the epitome of coastal luxury living.",
    features: [
      "Expansive oceanfront terrace for outdoor entertaining",
      "Gourmet kitchen with top-of-the-line appliances",
      "Private infinity pool overlooking the sea",
      "Smart home automation system",
      "Walk-in closets in every bedroom",
      "Luxury marble and wood finishes throughout",
    ],
    images: [
      PropertyDetails1Img,
      PropertyDetails2Img,
      PropertyDetails3Img,
      PropertyDetails4Img,
      PropertyDetails5Img,
      PropertyDetails6Img,
      PropertyDetails7Img,
    ],
  };

  const nextSlide = () =>
    setCurrentIndex((prev) =>
      prev + 2 >= property.images.length ? 0 : prev + 2
    );

  const prevSlide = () =>
    setCurrentIndex((prev) =>
      prev - 2 < 0 ? property.images.length - 2 : prev - 2
    );

  return (
    <div className="min-h-screen py-10  bg-[#0a0a0a] text-gray-100">
      {/* ======= HEADER ======= */}
      <div className="max-w-7xl mx-auto px-8 pt-16 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold text-white">
            {property.title}
          </h1>
          <div className="flex items-center gap-2 mt-2 text-gray-400">
            <MapPin className="w-4 h-4 text-blue-400" />
            <span>{property.location}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Price</p>
          <h2 className="text-2xl font-semibold text-white">
            {property.price}
          </h2>
        </div>
      </div>

      {/* ======= GALLERY ======= */}
      <div className="max-w-7xl mx-auto mt-8  bg-[#111] rounded-2xl p-6 shadow-xl">
        {/* Thumbnails */}
        <div className="flex gap-3 overflow-x-auto mb-6 scrollbar-hide">
          {property.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Thumbnail ${i}`}
              className={`h-20 w-32 object-cover rounded-lg cursor-pointer transition-all duration-300 ${
                i === currentIndex || i === currentIndex + 1
                  ? "ring-2 ring-blue-500"
                  : "opacity-60 hover:opacity-100"
              }`}
              onClick={() => setCurrentIndex(i)}
            />
          ))}
        </div>

        {/* Two Main Images */}
        <div className="grid grid-cols-2 gap-4">
          <img
            src={property.images[currentIndex]}
            alt="Main"
            className="w-full h-[420px] object-cover rounded-2xl transition-transform duration-700 hover:scale-105"
          />
          <img
            src={
              property.images[currentIndex + 1] ||
              property.images[0]
            }
            alt="Secondary"
            className="w-full h-[420px] object-cover rounded-2xl transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-4 mt-6">
          <button
            onClick={prevSlide}
            className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-full transition"
          >
            <ArrowLeft className="text-white" />
          </button>
          <div className="flex gap-2">
            {Array.from({
              length: Math.ceil(property.images.length / 2),
            }).map((_, i) => (
              <div
                key={i}
                className={`w-2.5 h-2.5 rounded-full ${
                  i === Math.floor(currentIndex / 2)
                    ? "bg-blue-500"
                    : "bg-zinc-700"
                }`}
              ></div>
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-full transition"
          >
            <ArrowRight className="text-white" />
          </button>
        </div>
      </div>

      {/* ======= DETAILS SECTION ======= */}
      <div className="max-w-6xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12">
        {/* Description Card */}
        <div className="bg-gradient-to-br from-zinc-900/80 to-zinc-950/80 border border-zinc-800 p-8 rounded-3xl backdrop-blur-md shadow-lg hover:border-zinc-700 transition h-fit">
          <h2 className="text-3xl font-semibold mb-6 text-white">
            Description
          </h2>
          <p className="text-gray-400 leading-relaxed mb-8">
            {property.description}
          </p>

          <div className="grid grid-cols-3 gap-4 text-gray-300 mb-8">
            <div className="flex items-center gap-2">
              <Bed className="text-blue-400" /> {property.bedrooms} Beds
            </div>
            <div className="flex items-center gap-2">
              <Bath className="text-blue-400" /> {property.bathrooms} Baths
            </div>
            <div className="flex items-center gap-2">
              <Ruler className="text-blue-400" /> {property.area}
            </div>
          </div>

          {/* Additional Property Details */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-3">Property Overview</h3>
              <p className="text-gray-400 leading-relaxed">
                This stunning property was built in 2018 and has been meticulously maintained. The open floor plan creates a seamless flow between living spaces, perfect for both entertaining and everyday living. The home features energy-efficient windows, smart home technology, and premium finishes throughout.
              </p>
            </div>

            <div className="border-t border-zinc-800 pt-6">
              <h3 className="text-xl font-semibold text-white mb-3">Neighborhood</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Located in one of the most sought-after neighborhoods, this home is just minutes away from top-rated schools, shopping centers, and fine dining. Enjoy easy access to major highways while being tucked away in a quiet, tree-lined street.
              </p>
              <div className="grid grid-cols-2 gap-4 text-gray-300">
                <div className="flex items-center gap-2">
                  <Building2 className="text-blue-400 w-5 h-5" />
                  <span>5 min to downtown</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="text-blue-400 w-5 h-5" />
                  <span>Family-friendly</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="text-blue-400 w-5 h-5" />
                  <span>Rated 4.9/5</span>
                </div>
                <div className="flex items-center gap-2">
                  <HomeIcon className="text-blue-400 w-5 h-5" />
                  <span>Low HOA fees</span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
              <h4 className="font-medium text-white mb-2">Additional Information</h4>
              <ul className="text-gray-400 space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">•</span>
                  <span>Annual Property Tax: $12,500</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">•</span>
                  <span>Year Built: 2018</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">•</span>
                  <span>Garage: 2 cars, attached</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-400 mr-2">•</span>
                  <span>Lot Size: 0.5 acres</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Features Card */}
        <div className="bg-[#0d0d0d] border border-zinc-800 p-8 rounded-3xl shadow-lg">
  <h2 className="text-2xl font-semibold mb-6 text-white">
    Key Features and Amenities
  </h2>
  <div className="space-y-4">
    {property.features.map((feature, i) => (
      <div
        key={i}
        className="flex items-center gap-3 bg-zinc-900/60 border border-zinc-800 rounded-xl p-4 group transition-all hover:border-blue-500/50"
      >
        {/* Left Gradient Bar */}
        <div className="w-1 h-10 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>

        {/* Icon + Text */}
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-blue-400 group-hover:text-blue-500 transition-colors" />
          <span className="text-gray-300 group-hover:text-white transition">
            {feature}
          </span>
        </div>
      </div>
    ))}
  </div>
</div>

      </div>

      {/* ======= PROPERTY VIDEO ======= */}
      <div className="max-w-6xl mx-auto px-8 pb-16">
        <div className="bg-[#0d0d0d] border border-zinc-800 p-8 rounded-3xl">
          <h2 className="text-2xl font-semibold mb-6 text-white">
            Property Video
          </h2>
          <div className="relative aspect-video bg-black rounded-2xl overflow-hidden border border-zinc-800">
            {/* Video Player */}
            <video
              ref={videoRef}
              src={PropertyVideo}
              className={`w-full h-full object-cover transition-opacity duration-300 ${isVideoPlaying ? 'opacity-100' : 'opacity-0 absolute'}`}
              loop
              onClick={toggleVideo}
            />
            
            {/* Thumbnail Overlay */}
            <div 
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isVideoPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              onClick={toggleVideo}
            >
              <img 
                src={property.images[0]} 
                alt="Property Thumbnail"
                className="w-full h-full object-cover"
              />
              
              {/* Play Button */}
              <button 
                className="absolute z-10 w-16 h-16 md:w-20 md:h-20 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition-all transform hover:scale-110 focus:outline-none"
                aria-label="Play video"
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
              
              {/* Video Duration */}
              <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-2 py-1 rounded">
                2:45
              </div>
            </div>
            
            {/* Video Controls Overlay when playing */}
            {isVideoPlaying && (
              <div 
                className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                onClick={toggleVideo}
              >
                <div className="absolute inset-0 bg-black/20"></div>
                <button 
                  className="relative z-10 w-16 h-16 md:w-20 md:h-20 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center transition-all transform hover:scale-110"
                  aria-label="Pause video"
                >
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>
              </div>
            )}
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-gray-400">Take a virtual tour of this stunning property</p>
          </div>
        </div>
      </div>

      {/* ======= ACTION BAR ======= */}
      <div className="border-t border-zinc-800 py-6 px-8 flex justify-between items-center max-w-6xl mx-auto">
        <h3 className="text-lg font-medium text-white">
          {property.title} —{" "}
          <span className="text-gray-400">{property.location}</span>
        </h3>
        <div className="flex gap-3">
          <Button
            onClick={() => setIsFavorite(!isFavorite)}
            className="bg-zinc-900 hover:bg-zinc-800 text-gray-200 border border-zinc-700"
          >
            <Heart
              className={`w-5 h-5 mr-2 ${
                isFavorite ? "fill-red-500 text-red-500" : ""
              }`}
            />
            Favorite
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white border-none">
            <Share2 className="w-5 h-5 mr-2" /> Share
          </Button>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="max-w-7xl mx-auto mt-16 px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Property Details */}
          <div>
            <h2 className="text-3xl font-semibold text-white mb-6">Property Details</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <HomeIcon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">Property Type</h3>
                  <p className="text-gray-400">Luxury Villa</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Ruler className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">Property Size</h3>
                  <p className="text-gray-400">2,500 sq.ft</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Bed className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">Bedrooms</h3>
                  <p className="text-gray-400">4</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Bath className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">Bathrooms</h3>
                  <p className="text-gray-400">3</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white">Guests</h3>
                  <p className="text-gray-400">8</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <h3 className="text-xl font-semibold text-white mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="text-gray-300">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="text-gray-300">info@estatin.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="text-gray-300">123 Luxury Lane, Beverly Hills, CA 90210</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Contact Form */}
          <div className="bg-[#111] rounded-2xl p-8 shadow-xl">
            <h2 className="text-3xl font-semibold text-white mb-2">Contact Us</h2>
            <p className="text-gray-400 mb-8">Fill in the form below and we'll get back to you as soon as possible.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-[#1f1f1f] border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-[#1f1f1f] border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-500"
                    placeholder="Your email"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 bg-[#1f1f1f] border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-500"
                  placeholder="Your phone number"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-[#1f1f1f] border border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-white placeholder-gray-500"
                  placeholder="Your message..."
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
