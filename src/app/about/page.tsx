"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function AboutPage() {
  const values = [
    "Warm Hospitality",
    "Excellence in Service",
    "Comfort & Safety",
    "Community Focused",
  ];

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-secondary">
        <div className="absolute inset-0 z-0 opacity-40">
          <Image
            src="/images/hero-exterior.png" // Reusing hero for now
            alt="About Palm Hotel"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            className="font-serif text-5xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            About Us
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-2xl mx-auto text-white/90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Unveiling the heart of hospitality in Ejigbo, Osun State.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="text-primary font-bold tracking-wider text-sm uppercase mb-2">
                Our Story
              </h4>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-foreground">
                A Home Away From Home
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Palm Hotel & Recreation Limited began with a simple mission: to
                provide a sanctuary where travelers could find comfort, luxury,
                and genuine warmth. Nestled in the vibrant town of Ejigbo, our
                hotel serves as a beacon of relaxation for both business
                professionals and families.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                We believe that a great hotel experience goes beyond just a
                comfortable bed. It’s about the smiles that greet you at the
                door, the well-manicured gardens that offer peace, and the
                attentive service that anticipates your needs.
              </p>

              <ul className="space-y-3 mt-8">
                {values.map((value, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-secondary-foreground font-medium"
                  >
                    <div className="p-1 bg-primary/20 rounded-full text-primary">
                      <Check size={16} />
                    </div>
                    {value}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="relative h-[600px] w-full rounded-lg overflow-hidden shadow-xl border-4 border-white"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Image
                src="/images/pool-area.png"
                alt="Relaxing Atmosphere"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Callout */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-serif text-3xl font-bold mb-6">
              Experience the Difference
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              "Our guests often tell us that Palm Hotel feels less like a hotel
              and more like a private estate where they are the honored guests.
              We take pride in that."
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-secondary hover:bg-secondary/90">
                Contact Our Team
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
