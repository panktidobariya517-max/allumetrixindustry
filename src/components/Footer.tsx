"use client";

import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/logo-A-1-1759899423374.png"
                alt="Allumetrix Industry Logo"
                width={200}
                height={80}
                className="h-16 w-auto object-contain"
                priority
              />
            </div>
            <p className="text-sm mb-4">
              Your trusted partner in global trade, connecting markets with quality products and reliable service.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="outline" className="rounded-full bg-gray-800 border-gray-700 hover:bg-gray-700">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="rounded-full bg-gray-800 border-gray-700 hover:bg-gray-700">
                <Twitter className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="rounded-full bg-gray-800 border-gray-700 hover:bg-gray-700">
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="outline" className="rounded-full bg-gray-800 border-gray-700 hover:bg-gray-700">
                <Instagram className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "About Us", "Services", "Products", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Our Products</h3>
            <ul className="space-y-2">
              {["Aluminum Scrap", "Chemicals", "Embroidery Machines", "Fresh Onions", "Coconuts"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-white font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  G-29, Meridian Business Center, Opposite Opera Business Center, Lajamni Chowk, Mota Varachha, Surat
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+916352269648" className="text-sm hover:text-white transition-colors">
                  +91 6352269648
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:allumetrixindustry@gmail.com" className="text-sm hover:text-white transition-colors">
                  allumetrixindustry@gmail.com
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="border-t border-gray-800 mt-8 pt-8 text-center text-sm"
        >
          <p>&copy; {new Date().getFullYear()} Allumetrix Industry. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}