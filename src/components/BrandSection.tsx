"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export const BrandSection = () => {
  return (
    <section className="py-20 px-6 bg-gradient-to-br from-cyan-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative border-4 border-blue-700 rounded-3xl p-8 md:p-12 bg-white shadow-2xl"
        >
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Side - Logo/Badge */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex justify-center"
            >
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl" />
                <div className="relative bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full p-12 shadow-2xl">
                  <div className="bg-white rounded-full p-8">
                    <Image
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/logo-A-1-1759899303002.png"
                      alt="Allumetrix Industry Logo"
                      width={300}
                      height={300}
                      className="w-full h-full object-contain"
                      priority
                      unoptimized
                    />
                  </div>
                  <div className="text-center mt-6">
                    <p className="text-2xl font-serif italic text-white">
                      Your Trusted Trade Partner
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-lg md:text-xl font-serif italic text-blue-700 mb-2">
                  Excellence in Global Trade
                </h3>
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
                  Our Brand - Allumetrix Industry
                </h2>
              </div>

              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  <span className="font-semibold text-blue-700">"Allumetrix Industry"</span> is a renowned{" "}
                  <span className="font-semibold text-cyan-700">International Trade</span> company,
                  specializing in the import and export of{" "}
                  <span className="font-semibold">premium aluminum scrap, embroidery machines, and quality furniture</span>.
                  We deliver excellence across borders with our commitment to quality and reliability.
                </p>

                <p>
                  At Allumetrix Industry, we embody values of{" "}
                  <span className="font-semibold">integrity, innovation, and customer satisfaction</span>.
                  Our global network ensures seamless trade operations worldwide.
                </p>

                <p>
                  Discover our comprehensive range of services, from{" "}
                  <span className="font-semibold">sourcing high-quality aluminum scrap</span> to{" "}
                  <span className="font-semibold">supplying advanced embroidery machinery</span> and{" "}
                  <span className="font-semibold">exporting premium furniture</span>.
                  Each transaction reflects our dedication to excellence and sustainable trade practices.
                </p>
              </div>

              <div className="pt-4">
                <Link
                  href="/contact"
                  className="inline-block px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Contact Now
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandSection;