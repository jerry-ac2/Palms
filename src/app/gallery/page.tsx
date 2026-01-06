"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { X } from "lucide-react";

const images = [
  { src: "/images/hero-exterior.png", category: "Exterior" },
  { src: "/images/pool-area.png", category: "Pool" },
  { src: "/images/room-suite.png", category: "Rooms" },
  // Since I have limited generated images, I'm duplicating slightly to fill the gallery
  // In a real app, these would be unique.
  { src: "/images/hero-exterior.png", category: "Garden" },
  { src: "/images/room-suite.png", category: "Dining" },
  { src: "/images/pool-area.png", category: "Events" },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-background min-h-screen">
      <section className="bg-secondary py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <motion.h1
            className="font-serif text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Gallery
          </motion.h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            Take a visual tour of Palm Hotel & Recreation.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, index) => (
              <motion.div
                key={index}
                className="relative h-72 cursor-pointer overflow-hidden rounded-lg group"
                onClick={() => setSelectedImage(img.src)}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <Image
                  src={img.src}
                  alt={`Gallery image ${index + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="text-white font-bold border border-white px-4 py-2 rounded-md">
                    View
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white p-2 hover:bg-white/10 rounded-full"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <div
            className="relative w-full max-w-5xl h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Gallery View"
              fill
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
