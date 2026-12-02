"use client"

import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react"
import { emailHref, phoneHref, siteSettings } from "@/lib/content"

const socialLinks = [
  { href: siteSettings.social.facebook, icon: Facebook, color: "bg-[#3eb249]", label: "Facebook" },
  { href: siteSettings.social.twitter, icon: Twitter, color: "bg-[#293070]", label: "Twitter" },
  { href: siteSettings.social.instagram, icon: Instagram, color: "bg-pink-500", label: "Instagram" },
  { href: siteSettings.social.linkedin, icon: Linkedin, color: "bg-blue-600", label: "LinkedIn" },
].filter((link) => link.href)

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h4 className="font-bold text-lg mb-4">About {siteSettings.organizationName}</h4>
            <p className="text-sm text-muted-foreground">
              {siteSettings.footerAbout}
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
                <span className="text-muted-foreground">{siteSettings.shortAddress}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#3eb249]" />
                <a href={emailHref} className="text-muted-foreground hover:text-[#3eb249]">
                  {siteSettings.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#3eb249]" />
                <a href={phoneHref} className="text-muted-foreground hover:text-[#3eb249]">
                  {siteSettings.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          {socialLinks.length > 0 && (
            <div>
              <h4 className="font-bold text-lg mb-4">Follow Us</h4>
              <div className="flex gap-4">
                {socialLinks.map(({ href, icon: Icon, color, label }) => (
                  <a
                    key={label}
                    href={href!}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`w-10 h-10 rounded-full ${color} text-white flex items-center justify-center hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="border-t pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} {siteSettings.organizationName}. All rights reserved. Designed & Developed by <Link href="https://rahulsinghpharthyal.vercel.app/" className="underline">Rahul Singh Pharthyal</Link>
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
