"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Leaf, Apple } from "lucide-react";

const exports = [
  {
    title: "Fresh Onions",
    description: "Premium quality onions grown in the finest farms. Available in red, white, and yellow varieties with excellent shelf life.",
    icon: Apple,
    image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=800&h=600&fit=crop",
    varieties: ["Red Onions", "White Onions", "Yellow Onions"],
    badge: "Farm Fresh"
  },
  {
    title: "Coconuts",
    description: "Fresh coconuts and coconut products including desiccated coconut, coconut oil, and copra from tropical plantations.",
    icon: Leaf,
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/document-uploads/image-1759728999987.png",
    varieties: ["Fresh Coconuts", "Desiccated Coconut", "Coconut Oil"],
    badge: "Organic"
  }
];

export default function ExportSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            What We Export
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Fresh Agricultural Products
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Delivering the finest quality farm products to international markets
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {exports.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  <Badge className="absolute top-4 right-4 bg-white text-green-700 hover:bg-white">
                    {item.badge}
                  </Badge>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-white/90 backdrop-blur-sm p-3 rounded-lg">
                      <item.icon className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-gray-700 mb-2">
                      Available Varieties:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.varieties.map((variety) => (
                        <Badge
                          key={variety}
                          variant="outline"
                          className="text-xs"
                        >
                          {variety}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}