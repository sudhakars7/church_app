"use client";
import React from "react";

const songs = [
  {
    title: "Amazing Grace",
    artist: "John Newton",
    audio: "/songs/amazing-grace.mp3",
    cover: "/hope.jpg",
  },
  {
    title: "How Great Thou Art",
    artist: "Carl Boberg",
    audio: "/songs/how-great-thou-art.mp3",
    cover: "/HowGreatThouArt.png",
  },
  {
    title: "Blessed Assurance",
    artist: "Fanny Crosby",
    audio: "/songs/blessed-assurance.mp3",
    cover: "/blessed_assurance.jpg",
  },
];

export default function SongCard() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center text-emerald-700 mb-10">Worship Songs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {songs.map((song, idx) => (
            <div
              key={idx}
              className="bg-gray-50 rounded-xl shadow-lg overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl flex flex-col items-center p-6"
            >
              <img
                src={song.cover}
                alt={song.title}
                className="w-32 h-32 object-cover rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold text-emerald-600 mb-2">{song.title}</h3>
              <p className="text-gray-500 mb-4">{song.artist}</p>
              <audio controls className="w-full">
                <source src={song.audio} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}