"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

export function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      {/* Top Bar - Contact Info */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center h-12 text-sm">
            <div className="hidden md:flex items-center gap-6">
              <a href="tel:+302751067616" className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors">
                <Phone className="h-4 w-4" />
                <span>(+30) 27510 67616</span>
              </a>
              <a href="mailto:info@uniquegreektours.com" className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors">
                <Mail className="h-4 w-4" />
                <span>info@uniquegreektours.com</span>
              </a>
            </div>
            <div className="ml-auto">
              <Link href="/contact" className="text-amber-600 font-semibold hover:text-amber-700">
                Book Your Tour
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <Image
                src="/images/unique-logo.svg"
                alt="Unique Greek Tours"
                fill
                className="object-contain"
              />
            </div>
            <div className="hidden md:block">
              <div className="text-xl font-bold text-gray-900">Unique Greek Tours</div>
              <div className="text-xs text-gray-500">Authentic Peloponnese Experiences</div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/about" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
              ABOUT
            </Link>
            
            {/* Destinations Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-700 hover:text-amber-600 font-medium transition-colors">
                DESTINATIONS
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <Link href="/destinations/mycenae" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Mycenae
                  </Link>
                  <Link href="/destinations/epidaurus" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Epidaurus
                  </Link>
                  <Link href="/destinations/nafplio" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Nafplio
                  </Link>
                  <Link href="/destinations/olympia" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Ancient Olympia
                  </Link>
                  <Link href="/destinations/delphi" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Delphi
                  </Link>
                </div>
              </div>
            </div>

            {/* Tours Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-gray-700 hover:text-amber-600 font-medium transition-colors">
                TOURS
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  <Link href="/tours/experiences" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Experiences & Activities
                  </Link>
                  <Link href="/tours/private-tours" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Private Tours
                  </Link>
                  <Link href="/tours/multi-day" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Multi-Day Tours
                  </Link>
                  <Link href="/tours/cruise-shore" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Cruise Shore Excursions
                  </Link>
                  <Link href="/tours/tailor-made" className="block px-6 py-3 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Tailor-Made Tours
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/transfers" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
              TRANSFERS
            </Link>
            
            <Link href="/fleet" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
              FLEET
            </Link>

            <Link href="/blog" className="text-gray-700 hover:text-amber-600 font-medium transition-colors">
              BLOG
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="px-8 py-3 bg-amber-500 text-gray-900 rounded-full hover:bg-amber-400 font-semibold transition-all text-sm shadow-md hover:shadow-lg"
            >
              LET'S PLAN MY TRIP
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2">
            <Menu className="h-6 w-6 text-gray-700" />
          </button>
        </div>
      </div>
    </nav>
  );
}
