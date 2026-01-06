"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Wifi, Car, Coffee } from "lucide-react";

export function AboutPreview() {
  const features = [
    { icon: <Wifi size={24} />, label: "Free High-Speed Wi-Fi" },
    { icon: <Car size={24} />, label: "Ample Secure Parking" },
    { icon: <Coffee size={24} />, label: "On-site Restaurant" },
  ];

  return (
    <section className="py-20 bg-background text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Grid */}
          <motion.div
            className="w-full lg:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative h-[500px] w-full rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/images/pool-area.png"
                alt="Palm Hotel Pool Area"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-10 -right-10 bg-white p-6 shadow-xl rounded-lg hidden md:block max-w-xs">
              <p className="font-serif text-3xl font-bold text-primary mb-2">
                4.5★
              </p>
              <p className="text-gray-600 italic">
                &ldquo;The perfect getaway. Highly recommended for families and
                couples.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            className="w-full lg:w-1/2 space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div>
              <h4 className="text-secondary font-bold tracking-wider text-sm uppercase mb-2">
                About Us
              </h4>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Welcome to Palm Hotel <span className="text-primary">&</span>{" "}
                Recreation
              </h2>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              Conveniently located in Ejigbo, Osun State, Palm Hotel offers a
              unique blend of local charm and world-class hospitality. From our
              well-manicured gardens to our elegant rooms, every detail is
              designed for your comfort.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Whether you are here for a business conference, a family vacation,
              or a romantic weekend, our dedicated staff ensures a memorable
              experience.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 text-secondary-foreground font-medium"
                >
                  <div className="p-2 bg-muted rounded-full text-primary">
                    {feature.icon}
                  </div>
                  <span className="text-sm">{feature.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-primary font-bold hover:text-primary/80 transition-colors"
              >
                Read Our Story{" "}
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
