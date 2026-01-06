"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/images/hero-exterior.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            Experience Comfort & Warmth <br /> at Palm Hotel
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-gray-200">
            A sanctuary of luxury in the heart of Ejigbo. Whether for business
            or leisure, discover a place where hospitality meets elegance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="text-lg font-semibold bg-primary hover:bg-primary/90 border-none"
            >
              <Link href="/rooms">Book Your Stay</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg font-semibold bg-transparent border-white text-white hover:bg-white hover:text-primary"
            >
              <Link href="/amenities">Explore Amenities</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
