import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Newsletter Section - Greeking.me style */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Travel inspiration straight to your inbox</h3>
            <form className="flex gap-4">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-3 rounded-full bg-gray-800 border border-gray-700 focus:border-amber-500 focus:outline-none text-white"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-amber-500 text-gray-900 rounded-full hover:bg-amber-400 font-semibold transition-all"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <Image
                src="/images/unique-logo-white.svg"
                alt="Unique Greek Tours"
                width={180}
                height={60}
                className="mb-4"
              />
              <p className="text-gray-400 text-sm leading-relaxed">
                Born and raised in Argos, we share the real Greece beyond tourist crowds. Expert local guides creating authentic Peloponnese experiences since 2008.
              </p>
            </div>
            
            {/* Social Media */}
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/uniquegreektours"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-all"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/unique_greek_tours"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-all"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.youtube.com/channel/UCX8HuXgV9Mq6YKzaKM5FHrA"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 hover:bg-amber-500 rounded-full flex items-center justify-center transition-all"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Tours */}
          <div>
            <h4 className="text-lg font-bold mb-6">Tours & Experiences</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/tours/experiences" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Experiences & Activities
                </Link>
              </li>
              <li>
                <Link href="/tours/private-tours" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Private Tours
                </Link>
              </li>
              <li>
                <Link href="/tours/multi-day" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Multi-Day Tours
                </Link>
              </li>
              <li>
                <Link href="/tours/cruise-shore" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Cruise Shore Excursions
                </Link>
              </li>
              <li>
                <Link href="/tours/tailor-made" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Tailor-Made Tours
                </Link>
              </li>
              <li>
                <Link href="/transfers" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Transfers
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-lg font-bold mb-6">Popular Destinations</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/destinations/mycenae" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Mycenae
                </Link>
              </li>
              <li>
                <Link href="/destinations/epidaurus" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Epidaurus
                </Link>
              </li>
              <li>
                <Link href="/destinations/nafplio" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Nafplio
                </Link>
              </li>
              <li>
                <Link href="/destinations/olympia" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Ancient Olympia
                </Link>
              </li>
              <li>
                <Link href="/destinations/delphi" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Delphi
                </Link>
              </li>
              <li>
                <Link href="/destinations/corinth" className="text-gray-400 hover:text-amber-400 transition-colors">
                  Ancient Corinth
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-500 mt-1 flex-shrink-0" />
                <div className="text-gray-400 text-sm">
                  Tsokri 2, Argos 21200<br />
                  Peloponnese, Greece
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-amber-500 flex-shrink-0" />
                <a href="tel:+302751067616" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  (+30) 27510 67616
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-amber-500 flex-shrink-0" />
                <a href="tel:+306984261899" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  (+30) 698 426 1899
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-amber-500 flex-shrink-0" />
                <a href="mailto:info@uniquegreektours.com" className="text-gray-400 hover:text-amber-400 transition-colors text-sm">
                  info@uniquegreektours.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Certifications */}
            <div className="flex items-center gap-6">
              <Image
                src="/images/eot-logo.png"
                alt="Greek National Tourism Organization"
                width={80}
                height={40}
                className="opacity-70 hover:opacity-100 transition-opacity"
              />
              <Image
                src="/images/hatta-logo.png"
                alt="HATTA"
                width={80}
                height={40}
                className="opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link href="/about" className="text-gray-400 hover:text-amber-400 transition-colors">
                About Us
              </Link>
              <Link href="/blog" className="text-gray-400 hover:text-amber-400 transition-colors">
                Blog
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-amber-400 transition-colors">
                Terms & Conditions
              </Link>
              <Link href="/privacy" className="text-gray-400 hover:text-amber-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/contact" className="text-gray-400 hover:text-amber-400 transition-colors">
                Contact
              </Link>
            </div>

            {/* Copyright */}
            <div className="text-gray-500 text-sm text-center md:text-right">
              © {new Date().getFullYear()} Unique Greek Tours.<br className="md:hidden" /> All rights reserved.
            </div>
          </div>

          {/* License Info */}
          <div className="mt-6 text-center text-xs text-gray-600">
            Travel & Tour Operator License: [Your License Number] | Registered in Argos, Greece
          </div>
        </div>
      </div>
    </footer>
  );
}
