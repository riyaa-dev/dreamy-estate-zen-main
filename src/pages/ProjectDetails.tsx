import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, BedDouble, Bath, Building2 } from "lucide-react";
import property1 from "@/assets/property1.jpg";
import property2 from "@/assets/property2.jpg";
import property3 from "@/assets/property3.jpg";

const Properties = () => {
  const [properties] = useState([
    {
      id: 1,
      image: property1,
      title: "2 BHK Flat for Sale in Thanisandra Main Road, Bangalore",
      project: "Goyal Orchid Salisbury",
      builder: "Goyal & Co and Hariyana Group",
      area: "1190 sqft",
      status: "Under Construction (Poss. by Dec '28)",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 2,
      price: "₹1.32 Cr",
      pricePerSqft: "₹11,092 per sqft",
      label: "ZERO BROKERAGE",
      desc: "Strategically located at Thanisandra Road, Orchid Salisbury is a home that brings all the luxuries and comforts to you. With every necessity accessible in the vicinity.",
    },
    {
      id: 2,
      image: property2,
      title: "2 BHK Flat for Sale in Mysore Road, Bangalore",
      project: "Gopalan Olympia",
      builder: "Gopalan Enterprises",
      area: "1020 sqft",
      status: "Ready to Move",
      transaction: "New Property",
      furnishing: "Unfurnished",
      bathroom: 2,
      price: "₹1.10 Cr",
      pricePerSqft: "₹10,793 per sqft",
      label: "ZERO BROKERAGE",
      desc: "Gopalan Olympia offers world-class flats with delightful amenities that meet every lifestyle need.",
    },
    {
      id: 3,
      image: property3,
      title: "3 BHK Flat for Sale in Sarjapura Attibele Road, Bangalore",
      project: "Inspira Winds of Life",
      builder: "Inspira Builders",
      area: "1560 sqft",
      status: "Newly Launched",
      transaction: "New Property",
      furnishing: "Semi Furnished",
      bathroom: 3,
      price: "₹1.69 Cr",
      pricePerSqft: "₹8,638 per sqft",
      label: "NEWLY LAUNCHED",
      desc: "Inspira Winds of Life offers a world-class living experience in a serene location. Thoughtfully designed with top-tier amenities.",
    },
  ]);

  return (
    <div className="bg-gray-50 py-12 min-h-screen">
      <div className="container mx-auto px-4 lg:px-12">
        <h1 className="text-3xl font-semibold text-gray-800 mb-8">
          Properties for Sale in Bangalore
        </h1>

        <div className="space-y-6">
          {properties.map((property) => (
            <Card
              key={property.id}
              className="flex flex-col md:flex-row bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Left: Image */}
              <div className="relative md:w-1/3">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-64 md:h-full object-cover rounded-t-xl md:rounded-l-xl md:rounded-tr-none"
                />
                <Badge className="absolute top-3 left-3 bg-red-600 text-white px-3 py-1 rounded-md text-xs font-semibold shadow">
                  {property.label}
                </Badge>
              </div>

              {/* Middle: Property Info */}
              <div className="flex-1 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-1">
                  {property.title}
                </h2>
                <p className="text-sm text-gray-600 mb-3">
                  {property.project} by{" "}
                  <span className="font-medium text-gray-800">
                    {property.builder}
                  </span>
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm text-gray-700 mb-3">
                  <div>
                    <p className="font-semibold text-gray-800">Super Area</p>
                    <p>{property.area}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Status</p>
                    <p>{property.status}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Transaction</p>
                    <p>{property.transaction}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Furnishing</p>
                    <p>{property.furnishing}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Bathroom</p>
                    <p>{property.bathroom}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-2">{property.desc}</p>

                <div className="flex items-center text-xs text-gray-500 mt-2">
                  <MapPin className="w-4 h-4 mr-1 text-gray-400" />
                  <span>{property.project} • {property.status}</span>
                </div>
              </div>

              {/* Right: Price & Actions */}
              <div className="flex flex-col justify-between md:w-1/4 border-t md:border-t-0 md:border-l border-gray-200 p-6">
                <div>
                  <p className="text-xl font-bold text-gray-900">
                    {property.price}
                  </p>
                  <p className="text-sm text-gray-600">
                    {property.pricePerSqft}
                  </p>
                </div>

                <div className="space-y-2 mt-4">
                  <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-medium">
                    Contact Builder
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-red-600 text-red-600 hover:bg-red-50"
                  >
                    Get Brochure
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Properties;
