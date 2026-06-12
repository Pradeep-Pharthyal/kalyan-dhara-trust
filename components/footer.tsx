"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="font-bold text-lg mb-4">About Kalyan Dhara Trust</h4>
            <p className="text-sm text-muted-foreground">
              A trusted non-profit organization dedicated to care, protection, and service for vulnerable communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-[#3eb249]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/programs" className="text-muted-foreground hover:text-[#3eb249]">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-muted-foreground hover:text-[#3eb249]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted-foreground hover:text-[#3eb249]">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#3eb249]" />
                <span className="text-muted-foreground">Ranikhet India</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#3eb249]" />
                <a href="mailto:info@kalyandharantrust.org" className="text-muted-foreground hover:text-[#3eb249]">
                  info@kalyandharantrust.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#3eb249]" />
                <a href="tel:+919876543210" className="text-muted-foreground hover:text-[#3eb249]">
                  +91 7302016664
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/share/1XM2QMncGA/"
                className="w-10 h-10 rounded-full bg-[#3eb249] text-white flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#293070] text-white flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center hover:scale-110 transition-transform"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; 2026 Kalyan Dhara Trust. All rights reserved. Designed & Developed by <Link href="https://rahulsinghpharthyal.vercel.app/" className="underline">Rahul Singh Pharthyal</Link>
</p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-[#3eb249]">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-[#3eb249]">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
