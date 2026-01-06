"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const rooms = [
  {
    title: "Standard Room",
    description:
      "Cozy and comfortable, perfect for solo travelers or short stays.",
    price: "₦25,000",
    image: "/images/room-suite.png", // Reusing for demo, ideally different images
  },
  {
    title: "Executive Suite",
    description: "Spacious with extra amenities for business and leisure.",
    price: "₦40,000",
    image: "/images/room-suite.png",
  },
  {
    title: "Presidential Suite",
    description:
      "The ultimate luxury experience with premium views and lounge area.",
    price: "₦75,000",
    image: "/images/room-suite.png",
  },
];

export function RoomsPreview() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-secondary font-bold tracking-wider text-sm uppercase mb-2">
            Accommodation
          </h4>
          <h2 className="font-serif text-4xl font-bold mb-4">
            Stay in Comfort
          </h2>
          <p className="text-gray-600">
            Choose from our range of elegantly furnished rooms, designed to
            provide a restful retreat after a busy day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-serif text-xl font-bold">{room.title}</h3>
                  <span className="text-primary font-bold text-lg">
                    {room.price}
                    <span className="text-sm text-gray-400 font-normal">
                      /night
                    </span>
                  </span>
                </div>
                <p className="text-gray-600 mb-6 text-sm">{room.description}</p>
                <Link href="/rooms">
                  <Button
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-white"
                  >
                    View Details
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/rooms">
            <Button size="lg" className="px-8">
              View All Rooms
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
