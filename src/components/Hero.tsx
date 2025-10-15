"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, TrendingUp, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-purple-100 to-cyan-100">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden !block">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-blue-400/60 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }} />

        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400/60 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }} />

        <motion.div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-400/50 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }} />

        {/* Medium bubbles */}
        {[...Array(8)].map((_, i) =>
        <motion.div
          key={`medium-${i}`}
          className="absolute rounded-full blur-2xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${60 + Math.random() * 100}px`,
            height: `${60 + Math.random() * 100}px`,
            background: `radial-gradient(circle, ${
            ['rgba(59, 130, 246, 0.3)', 'rgba(168, 85, 247, 0.3)', 'rgba(6, 182, 212, 0.3)'][i % 3]} 0%, transparent 70%)`

          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut"
          }} />

        )}

        {/* Small floating particles/bubbles */}
        {[...Array(20)].map((_, i) => {
          const size = 8 + Math.random() * 16;
          return (
            <motion.div
              key={`small-${i}`}
              className="absolute rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${size}px`,
                height: `${size}px`,
                background: `radial-gradient(circle, ${
                ['rgba(59, 130, 246, 0.8)', 'rgba(168, 85, 247, 0.8)', 'rgba(6, 182, 212, 0.8)', 'rgba(147, 51, 234, 0.8)'][i % 4]} 0%, transparent 70%)`,

                boxShadow: `0 0 ${size}px ${
                ['rgba(59, 130, 246, 0.5)', 'rgba(168, 85, 247, 0.5)', 'rgba(6, 182, 212, 0.5)', 'rgba(147, 51, 234, 0.5)'][i % 4]}`

              }}
              animate={{
                y: [0, -40 - Math.random() * 30, 0],
                x: [0, Math.random() * 40 - 20, 0],
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 3 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut"
              }} />);


        })}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6">

            <motion.div
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-6"
              whileHover={{ scale: 1.05 }}
              animate={{
                boxShadow: [
                "0 0 20px rgba(59, 130, 246, 0.5)",
                "0 0 30px rgba(6, 182, 212, 0.5)",
                "0 0 20px rgba(59, 130, 246, 0.5)"]

              }}
              transition={{
                boxShadow: { duration: 2, repeat: Infinity }
              }}>

              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}>

                <Globe className="w-4 h-4" />
              </motion.div>
              Allumetrix Industry
              <Sparkles className="w-4 h-4" />
            </motion.div>
          </motion.div>

          {/* Logo in blue area */}
          {/* <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            whileHover={{ scale: 1.05 }}
            className="mb-8 flex justify-center">
            <Image
              src=""
              alt="Allumetrix Logo"
              width={320}
              height={100}
              className="h-24 object-contain !w-[253px] md:!h-full !max-w-[253px]" />
          </motion.div> */}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">

            Your Trusted Partner in
            <motion.span
              className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-cyan-500"
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: '200% 200%'
              }}>
              Import & Export
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">

            Connecting global markets with quality products. We specialize in importing premium materials and exporting finest agricultural products worldwide.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}>

              <Button size="lg" className="text-lg px-8 py-6 group relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }} />

                <span className="relative z-10 flex items-center">
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}>

              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Learn More
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">

            {[
            { label: "Countries Served", value: "25+", icon: Globe },
            { label: "Years Experience", value: "15+", icon: TrendingUp },
            { label: "Happy Clients", value: "500+", icon: Sparkles }].
            map((stat, index) =>
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.5 + index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{
                scale: 1.1,
                y: -5,
                transition: { duration: 0.2 }
              }}
              className="relative text-center p-4 rounded-xl bg-white/50 backdrop-blur-sm transition-all">

                {/* Gradient shadow effect */}
                <div className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-br from-blue-500/40 via-purple-500/40 to-cyan-500/40 blur-xl" />

                <motion.div
                animate={{
                  y: [0, -5, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2
                }}>

                  <stat.icon className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                </motion.div>
                
                <motion.div
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}>

                  {stat.value}
                </motion.div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>);

}