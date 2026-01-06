"use client";

import { motion } from "framer-motion";
import {
  Wifi,
  Utensils,
  Waves,
  TreePalm,
  Mic2,
  Clock,
  ShieldCheck,
  Car,
} from "lucide-react";

const amenities = [
  {
    icon: <Wifi size={32} />,
    title: "High-Speed Wi-Fi",
    description:
      "Stay connected with complimentary high-speed internet access available in all rooms and public areas.",
  },
  {
    icon: <Utensils size={32} />,
    title: "On-Site Restaurant",
    description:
      "Savor delicious local and international cuisines prepared by our expert chefs in a cozy dining setting.",
  },
  {
    icon: <Waves size={32} />,
    title: "Swimming Pool",
    description:
      "Take a refreshing dip in our sparkling outdoor pool or relax by the poolside with a cool drink.",
  },
  {
    icon: <TreePalm size={32} />,
    title: "Garden & Lounge",
    description:
      "Unwind in our beautifully manicured gardens or comfortable family lounge areas.",
  },
  {
    icon: <Mic2 size={32} />,
    title: "Event Center",
    description:
      "State-of-the-art event and conference rooms equipped with audio-visual gear for weddings and meetings.",
  },
  {
    icon: <Clock size={32} />,
    title: "24/7 Front Desk",
    description:
      "Our friendly staff is available around the clock to assist with check-in, concierge, and room service.",
  },
  {
    icon: <ShieldCheck size={32} />,
    title: "Security",
    description:
      "Your safety is our priority. We provide secure premises with trained security personnel.",
  },
  {
    icon: <Car size={32} />,
    title: "Ample Parking",
    description:
      "Spacious and secure parking area for all our guests visiting with their vehicles.",
  },
];

export default function AmenitiesPage() {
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
            Amenities
          </motion.h1>
          <p className="text-xl max-w-2xl mx-auto opacity-90">
            More than just a place to sleep. Enjoy a full range of facilities
            designed for your comfort and enjoyment.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {amenities.map((item, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <div className="bg-muted w-16 h-16 rounded-full flex items-center justify-center text-primary mb-6">
                  {item.icon}
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
