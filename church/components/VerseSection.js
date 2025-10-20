"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function VerseSection() {
  const [verse, setVerse] = useState(null);

  useEffect(() => {
    fetch("https://beta.ourmanna.com/api/v1/get/?format=json")
      .then((res) => res.json())
      .then((data) => {
        const verseData = data.verse.details;
        setVerse({
          text: verseData.text,
          reference: verseData.reference,
        });
      })
      .catch((err) => console.error("Failed to fetch verse:", err));
  }, []);

  if (!verse) {
    return (
      <div className="text-center py-16 text-gray-600 animate-pulse">
        Loading Daily Verse...
      </div>
    );
  }

  return (
    <section className="py-16 bg-white text-center overflow-hidden">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-8 px-4 md:px-10">
        
        {/* Left: Verse Text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="md:w-1/2 text-center md:text-left"
        >
          <h2 className="text-4xl font-bold text-emerald-700 mb-4">
            Daily Verse
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="italic text-lg max-w-xl text-gray-700 mb-2"
          >
            “{verse.text}”
          </motion.p>
          <span className="block text-gray-500">{verse.reference}</span>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="md:w-1/2 flex justify-center"
        >
          <motion.img
            src="/church-bg.jpg"
            alt="Bible verse"
            className="rounded-lg shadow-lg w-full max-w-md object-cover"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
        </motion.div>
      </div>
    </section>
  );
}
