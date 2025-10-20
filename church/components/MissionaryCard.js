"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import MissionariesPage from "../data/missionaries";

const MissionaryCard = ({ missionary }) => {
  const [index, setIndex] = useState(0);

  // Auto-scroll testimonials every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % missionary.testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [missionary.testimonials.length]);

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition-shadow duration-300 border border-green-100 relative overflow-hidden">
      {/* Missionary Header */}
      <div className="flex items-center mb-4">
        <Image
          src={missionary.image}
          alt={missionary.name}
          width={70}
          height={70}
          className="rounded-full border-2 border-green-600"
        />
        <div className="ml-4">
          <h3 className="text-xl font-semibold text-green-700">{missionary.name}</h3>
          <p className="text-gray-500 text-sm">{missionary.location}</p>
        </div>
      </div>

      {/* Mission Description */}
      <p className="text-gray-700 mb-4 leading-relaxed">{missionary.mission}</p>

      {/* Testimonial Slider */}
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6 }}
        className="bg-green-50 rounded-xl p-4 text-gray-700 shadow-inner"
      >
        <p className="italic text-lg">“{missionary.testimonials[index]}”</p>
        <p className="text-right mt-2 text-green-700 font-semibold">— {missionary.name}</p>
      </motion.div>

      {/* Dots indicator */}
      <div className="flex justify-center mt-3">
        {missionary.testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full mx-1 ${
              i === index ? "bg-green-600" : "bg-green-200"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default MissionaryCard;
