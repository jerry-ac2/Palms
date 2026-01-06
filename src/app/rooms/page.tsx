"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Wifi, Tv, Wind, Coffee, Maximize } from "lucide-react";

const roomTypes = [
  {
    id: 1,
    title: "Standard Room",
    description:
      "Our Standard Room offers a cozy retreat with all essential modern amenities. Perfect for solo travelers or couples looking for a comfortable short stay.",
    price: "₦25,000",
    size: "25 m²",
    occupancy: "2 Adults",
    bed: "Queen Bed",
    image: "/images/room-suite.png",
    amenities: [
      { icon: <Wifi size={16} />, label: "Free Wi-Fi" },
      { icon: <Tv size={16} />, label: "Flat Screen TV" },
      { icon: <Wind size={16} />, label: "AC" },
    ],
  },
  {
    id: 2,
    title: "Business Suite",
    description:
      "Designed for the modern professional, this suite features a dedicated workspace, faster internet, and extra lounge space for meetings or relaxation.",
    price: "₦35,000",
    size: "35 m²",
    occupancy: "2 Adults",
    bed: "King Bed",
    image: "/images/room-suite.png", // Ideally different image
    amenities: [
      { icon: <Wifi size={16} />, label: "High-Speed Wi-Fi" },
      { icon: <Maximize size={16} />, label: "Work Desk" },
      { icon: <Coffee size={16} />, label: "Coffee Maker" },
    ],
  },
  {
    id: 3,
    title: "Executive Queen Suite",
    description:
      "Indulge in luxury with our Executive Queen Suite. Spacious, elegantly furnished, and featuring premium bath amenities for a truly relaxing experience.",
    price: "₦45,000",
    size: "45 m²",
    occupancy: "2 Adults, 1 Child",
    bed: "Queen Bed",
    image: "/images/room-suite.png",
    amenities: [
      { icon: <Wind size={16} />, label: "Climate Control" },
      { icon: <Tv size={16} />, label: "Smart TV" },
      { icon: <Coffee size={16} />, label: "Mini Bar" },
    ],
  },
  {
    id: 4,
    title: "Presidential Suite",
    description:
      "The pinnacle of luxury at Palm Hotel. This expansive suite offers panoramic views, a separate living area, and VIP services.",
    price: "₦75,000",
    size: "65 m²",
    occupancy: "4 Adults",
    bed: "2 King Beds",
    image: "/images/room-suite.png",
    amenities: [
      { icon: <Maximize size={16} />, label: "Living Room" },
      { icon: <Coffee size={16} />, label: "Kitchenette" },
      { icon: <Tv size={16} />, label: "Premium Entertainment" },
    ],
  },
];

export default function RoomsPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <section className="bg-secondary py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <motion.h1
            className="font-serif text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Rooms & Rates
          </motion.h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Find the perfect space for your stay. From cozy rooms to luxurious
            suites, we have something for everyone.
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {roomTypes.map((room, index) => (
              <motion.div
                key={room.id}
                className={`flex flex-col ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                } gap-8 lg:gap-12 items-stretch`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2 relative min-h-[300px] lg:min-h-[400px] rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src={room.image}
                    alt={room.title}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Details */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-serif text-3xl font-bold text-foreground">
                      {room.title}
                    </h3>
                    <div className="text-right">
                      <span className="block text-2xl font-bold text-primary">
                        {room.price}
                      </span>
                      <span className="text-sm text-gray-500">per night</span>
                    </div>
                  </div>

                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {room.description}
                  </p>

                  <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-8 text-sm text-gray-700">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                      <span className="font-semibold">Size:</span>
                      <span>{room.size}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                      <span className="font-semibold">Occupancy:</span>
                      <span>{room.occupancy}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                      <span className="font-semibold">Bed:</span>
                      <span>{room.bed}</span>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h5 className="font-semibold text-sm uppercase tracking-wide text-gray-400 mb-3">
                      Room Amenities
                    </h5>
                    <div className="flex gap-4 flex-wrap">
                      {room.amenities.map((amenity, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 bg-muted px-3 py-2 rounded-md text-sm font-medium text-secondary-foreground"
                        >
                          {amenity.icon}
                          {amenity.label}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button size="lg" className="flex-1">
                      Book Now
                    </Button>
                    <Link href="/contact" className="flex-1">
                      <Button size="lg" variant="outline" className="w-full">
                        Inquire
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
