"use client";
import React from "react";

const stories = [
  {
    title: "Faith Journey",
    description: "Discover how faith transformed lives in our community.",
    image: "/faith_2.jpg",
  },
  {
    title: "Acts of Kindness",
    description: "Read inspiring stories of kindness and generosity.",
    image: "/kindness.jpg",
  },
  {
    title: "Hope Restored",
    description: "See how hope was restored through prayer and support.",
    image: "/hope.jpg",
  },
  {
    title: "Community Support",
    description: "Experience the power of community coming together.",
    image: "/Community_Support.jpg",
  },
];

export default function StoryCard() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center text-emerald-700 mb-10">Stories of Faith</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stories.map((story, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl flex flex-col items-center"
            >
              <img
                src={story.image}
                alt={story.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold text-emerald-600 mb-2">{story.title}</h3>
                <p className="text-gray-600">{story.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}