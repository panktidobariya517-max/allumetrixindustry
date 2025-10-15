"use client";

import { useState } from "react";
import { Menu, X, Package, Leaf, Droplet, Apple } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useSlider } from "@/contexts/SliderContext";

const productIcons = {
  "Aluminum Scrap": Package,
  "Fresh Coconuts": Leaf,
  "Industrial Chemicals": Droplet,
  "Fresh Onions": Apple
};

const colorClasses = {
  slate: "from-slate-600 to-gray-500 text-white",
  green: "from-green-600 to-emerald-500 text-white",
  blue: "from-blue-600 to-cyan-500 text-white",
  amber: "from-amber-600 to-orange-500 text-white"
};

const themeColors = {
  slate: "bg-gradient-to-r from-slate-500/20 to-gray-400/20 border-slate-400",
  green: "bg-gradient-to-r from-green-500/20 to-emerald-400/20 border-green-400",
  blue: "bg-gradient-to-r from-blue-500/20 to-cyan-400/20 border-blue-400",
  amber: "bg-gradient-to-r from-amber-500/20 to-orange-400/20 border-amber-400"
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { currentProduct } = useSlider();

  const menuItems = ["Home", "Import", "Export", "Services", "About", "Contact"];
  const ProductIcon = productIcons[currentProduct.title as keyof typeof productIcons];
  const colorClass = colorClasses[currentProduct.color as keyof typeof colorClasses];
  const themeColor = themeColors[currentProduct.color as keyof typeof themeColors];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      {/* Dynamic Theme Accent Bar */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentProduct.color}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ scaleX: 0 }}
          transition={{ duration: 0.5 }}
          className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${colorClass} origin-left`} />

      </AnimatePresence>

      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo with Dynamic Theme Border */}
          <div className="flex items-center gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProduct.color}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className={`relative p-2 rounded-lg border-2 ${themeColor}`}>

                <Image
                  src="/logoA.png"
                  alt="Allumetrix Industry Logo"
                  width={180}
                  height={54}
                  className="object-contain" />

              </motion.div>
            </AnimatePresence>

            {/* Dynamic Product Badge */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProduct.title}
                initial={{ opacity: 0, scale: 0.8, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.8, x: 20 }}
                transition={{ duration: 0.3, type: "spring" }}
                className={`hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${colorClass} shadow-lg`}>

                {ProductIcon && <ProductIcon className="w-4 h-4" />}
                <div className="flex flex-col">
                  <span className="text-xs opacity-90">{currentProduct.category}</span>
                  <span className="text-sm font-bold">{currentProduct.title}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {menuItems.map((item) =>
            <Link
              key={item}
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="text-foreground/80 hover:text-primary transition-colors font-medium">

                {item}
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu">

            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen &&
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden">

              <div className="flex flex-col gap-4 pt-4 pb-2">
                {menuItems.map((item) =>
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="text-foreground/80 hover:text-primary transition-colors font-medium py-2"
                onClick={() => setIsOpen(false)}>

                    {item}
                  </Link>
              )}
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>
    </nav>);

}