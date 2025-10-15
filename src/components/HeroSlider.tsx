"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Package, Leaf, Droplet, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useSlider } from "@/contexts/SliderContext";

const slides = [
  {
    id: 1,
    title: "Aluminum Scrap",
    category: "Metal Import",
    description: "High-grade aluminum scrap for recycling and manufacturing. Sourced from certified suppliers worldwide.",
    productImage: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/cc6ce25c-0533-40b6-9112-6bbbe8d509e8/generated_images/professional-product-photography-of-alum-8d8466d4-20251013114224.jpg",
    gradient: "from-slate-600/90 via-gray-500/80 to-zinc-400/70",
    color: "slate",
    icon: Package,
    stats: { purity: "98%", volume: "5000T", origin: "Global" }
  },
  {
    id: 2,
    title: "Fresh Coconuts",
    category: "Agricultural Export",
    description: "Premium quality coconuts and coconut products. Fresh from tropical plantations to your destination.",
    productImage: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/cc6ce25c-0533-40b6-9112-6bbbe8d509e8/generated_images/professional-product-photography-of-fres-8d514f8a-20251013114232.jpg",
    gradient: "from-green-600/90 via-emerald-500/80 to-teal-400/70",
    color: "green",
    icon: Leaf,
    stats: { quality: "Grade A", capacity: "2000T", certification: "Organic" }
  },
  {
    id: 3,
    title: "Industrial Chemicals",
    category: "Chemical Import",
    description: "Certified industrial chemicals with complete documentation. Safe handling and timely delivery guaranteed.",
    productImage: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/cc6ce25c-0533-40b6-9112-6bbbe8d509e8/generated_images/professional-product-photography-of-indu-d40b04b2-20251013114239.jpg",
    gradient: "from-blue-600/90 via-cyan-500/80 to-sky-400/70",
    color: "blue",
    icon: Droplet,
    stats: { grade: "Industrial", compliance: "ISO Certified", delivery: "Global" }
  },
  {
    id: 4,
    title: "Fresh Onions",
    category: "Agricultural Export",
    description: "Export-quality onions in red, white, and yellow varieties. Farm-fresh with excellent shelf life.",
    productImage: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/project-uploads/cc6ce25c-0533-40b6-9112-6bbbe8d509e8/generated_images/professional-product-photography-of-fres-1822ad5c-20251013114246.jpg",
    gradient: "from-amber-600/90 via-orange-500/80 to-yellow-400/70",
    color: "amber",
    icon: Apple,
    stats: { varieties: "3 Types", volume: "3000T", quality: "Premium" }
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const { setCurrentProduct } = useSlider();

  // Update context when slide changes
  useEffect(() => {
    const slide = slides[currentSlide];
    setCurrentProduct({
      title: slide.title,
      category: slide.category,
      color: slide.color,
    });
  }, [currentSlide, setCurrentProduct]);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  }, [currentSlide]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const currentSlideData = slides[currentSlide];
  const SlideIcon = currentSlideData.icon;

  return (
    <section className="relative h-[90vh] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.5 },
          }}
          className="absolute inset-0"
        >
          {/* Gradient Background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${currentSlideData.gradient}`} />

          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white/10 backdrop-blur-sm"
                style={{
                  left: `${(i * 15) % 100}%`,
                  top: `${(i * 12) % 100}%`,
                  width: `${80 + i * 40}px`,
                  height: `${80 + i * 40}px`,
                }}
                animate={{
                  y: [0, -40, 0],
                  x: [0, i % 2 === 0 ? 30 : -30, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 5 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
              />
            ))}
          </div>

          {/* Content Grid */}
          <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
            <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
              {/* Left Content */}
              <div className="max-w-xl">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="mb-6"
                >
                  <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md text-gray-900 px-4 py-2 rounded-full text-sm font-semibold mb-4 shadow-lg">
                    <SlideIcon className="w-4 h-4" />
                    {currentSlideData.category}
                  </div>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-lg"
                >
                  {currentSlideData.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed drop-shadow"
                >
                  {currentSlideData.description}
                </motion.p>

                {/* Stats Grid */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="grid grid-cols-3 gap-4 mb-8"
                >
                  {Object.entries(currentSlideData.stats).map(([key, value]) => (
                    <div
                      key={key}
                      className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30 text-center"
                    >
                      <div className="text-2xl font-bold text-white mb-1">
                        {value}
                      </div>
                      <div className="text-xs text-white/80 capitalize">{key}</div>
                    </div>
                  ))}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Button
                    size="lg"
                    className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-6 shadow-xl"
                  >
                    Request Quote
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 text-lg px-8 py-6"
                  >
                    Learn More
                  </Button>
                </motion.div>
              </div>

              {/* Right Product Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: 50 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
                className="relative h-[500px] lg:h-[600px]"
              >
                {/* Floating effect wrapper */}
                <motion.div
                  animate={{
                    y: [0, -20, 0],
                    rotate: [0, 2, 0, -2, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative h-full"
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-white/30 blur-3xl rounded-full scale-90" />
                  
                  {/* Product Image */}
                  <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30 backdrop-blur-sm">
                    <Image
                      src={currentSlideData.productImage}
                      alt={currentSlideData.title}
                      fill
                      className="object-cover"
                      priority
                    />
                    {/* Image overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>

                  {/* Decorative elements */}
                  <motion.div
                    animate={{
                      rotate: 360,
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -top-8 -right-8 w-32 h-32 border-4 border-white/30 rounded-full"
                  />
                  <motion.div
                    animate={{
                      rotate: -360,
                    }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute -bottom-6 -left-6 w-24 h-24 border-4 border-white/20 rounded-full"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/90 backdrop-blur-md border border-white/30 text-gray-900 hover:bg-white transition-all group shadow-xl"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/90 backdrop-blur-md border border-white/30 text-gray-900 hover:bg-white transition-all group shadow-xl"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? "w-12 bg-white shadow-lg"
                : "w-2 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <motion.div
        className="absolute bottom-0 left-0 h-1 bg-white/80 z-20 shadow-lg"
        initial={{ width: "0%" }}
        animate={{ width: "100%" }}
        transition={{ duration: 5, ease: "linear" }}
        key={currentSlide}
      />
    </section>
  );
}