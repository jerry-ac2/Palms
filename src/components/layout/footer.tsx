import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Intro */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-primary">
              Palm Hotel
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Experience warmth and luxury in the heart of Ejigbo. Your perfect
              destination for relaxation, business, and celebrations.
            </p>
            <div className="flex gap-4 pt-2">
              <Link
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <span className="sr-only">Facebook</span>
                <Facebook size={20} />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <span className="sr-only">Instagram</span>
                <Instagram size={20} />
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-primary transition-colors"
              >
                <span className="sr-only">Twitter</span>
                <Twitter size={20} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/rooms"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link
                  href="/amenities"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Amenities
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={20} className="text-primary shrink-0 mt-1" />
                <span>
                  Km 2, Ara-Oshogbo Road,
                  <br />
                  Ejigbo, Osun State, Nigeria
                </span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone size={20} className="text-primary shrink-0" />
                <span>+234 800 123 4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail size={20} className="text-primary shrink-0" />
                <span>info@palmhotels.com</span>
              </li>
            </ul>
          </div>

          {/* Operating Hours */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">
              Reception Hours
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-400">
                <Clock size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-white font-medium">Front Desk</p>
                  <p className="text-sm">24 Hours / 7 Days</p>
                </div>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Clock size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-white font-medium">Restaurant</p>
                  <p className="text-sm">7:00 AM - 10:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>
            &copy; {new Date().getFullYear()} Palm Hotel & Recreation Limited.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
