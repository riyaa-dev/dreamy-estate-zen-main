import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import gallery images individually
import gallery1 from "@/assets/gallary1.png";
import gallery2 from "@/assets/gallary2.png";
import gallery3 from "@/assets/gallary3.png";
import gallery4 from "@/assets/gallary4.png";
import gallery5 from "@/assets/gallary5.png";
import gallery6 from "@/assets/gallary6.png";
import gallery7 from "@/assets/gallary7.png";
import gallery8 from "@/assets/gallary8.png";
import gallery9 from "@/assets/gallary9.png";
import gallery10 from "@/assets/gallary10.png";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

// Array of all gallery images
const galleryImages = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
  gallery9,
  gallery10,
  property1,
  property2,
  property3,
];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const nextImage = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! + 1) % galleryImages.length);
  };

  const prevImage = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      (prev) => (prev! - 1 + galleryImages.length) % galleryImages.length
    );
  };

  const closeModal = () => setSelectedIndex(null);

  // Filter images based on active filter
  const filteredImages = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter((_, index) => {
        if (activeFilter === 'properties') return index >= 10; // property1, property2, property3
        return index < 10; // gallery images
      });

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-16 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Gallery
          </h1>
          <p className="text-muted-foreground max-w-3xl">
            Explore our collection of beautiful properties through stunning visuals and find inspiration for your dream home.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="bg-white py-6 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              variant={activeFilter === 'all' ? 'default' : 'outline'} 
              onClick={() => setActiveFilter('all')}
            >
              All Photos
            </Button>
            <Button 
              variant={activeFilter === 'gallery' ? 'default' : 'outline'} 
              onClick={() => setActiveFilter('gallery')}
            >
              Gallery
            </Button>
            <Button 
              variant={activeFilter === 'properties' ? 'default' : 'outline'} 
              onClick={() => setActiveFilter('properties')}
            >
              Properties
            </Button>
          </div>
        </div>
      </div>

      {/* Image Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((src, index) => (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300"
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedIndex(galleryImages.indexOf(src))}
              >
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button variant="outline" className="bg-white/90 text-black hover:bg-white hover:text-black">
                    View Full Size
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <div
              className="relative w-full max-w-5xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={closeModal}
                className="absolute -top-12 right-0 text-white hover:bg-white/10"
                aria-label="Close gallery"
              >
                <X size={24} />
              </Button>

              <motion.img
                key={selectedIndex}
                src={galleryImages[selectedIndex]}
                alt={`Property ${selectedIndex + 1}`}
                className="max-w-full max-h-[80vh] mx-auto object-contain"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              />

              <Button
                variant="outline"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 border-none text-white"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </Button>

              <Button
                variant="outline"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 border-none text-white"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </Button>

              <div className="absolute bottom-4 left-0 right-0 text-center text-white/80 text-sm">
                {selectedIndex + 1} / {galleryImages.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
