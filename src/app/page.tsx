import { HeroSection } from "@/components/home/hero-section";
import { AboutPreview } from "@/components/home/about-preview";
import { RoomsPreview } from "@/components/home/rooms-preview";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <AboutPreview />
      <RoomsPreview />

      {/* Short CTA Section */}
      <section className="py-24 bg-secondary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            Plan Your Next Event With Us
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8 text-lg">
            From weddings to corporate conferences, our event spaces are
            equipped to make your occasion unforgettable.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="/contact"
              className="inline-block bg-white text-secondary font-bold py-3 px-8 rounded-md hover:bg-gray-100 transition-colors"
            >
              Contact Event Planner
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
