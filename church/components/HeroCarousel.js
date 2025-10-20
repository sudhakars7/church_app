"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import { EffectFade, Autoplay } from "swiper/modules";
import { useEffect, useState } from "react";

export default function HeroCarousel() {
  const [verse, setVerse] = useState(null);

  useEffect(() => {
    fetch("https://beta.ourmanna.com/api/v1/get/?format=json")
      .then(res => res.json())
      .then(data => {
        const details = data.verse.details;
        setVerse({
          text: details.text,
          reference: details.reference,
        });
      })
      .catch(() => setVerse(null));
  }, []);

  const slides = [
    {
      id: 1,
      title: "Welcome to Church",
      subtitle: "Building Faith. Spreading Love.",
      bg: "/church-bg.jpg",
    },
    {
      id: 2,
      title: verse ? "Daily Bible Verse" : "Daily Inspiration",
      subtitle: verse
        ? `“${verse.text}” — ${verse.reference}`
        : "Loading your daily verse...",
      bg: "/church-bg.jpg",
    },
    {
      id: 3,
      title: "Join Our Sunday Service",
      subtitle: "Experience worship and community every week.",
      bg: "/church-bg.jpg",
    },
  ];

  return (
    <section className="relative h-[80vh]">
      <Swiper
        modules={[EffectFade, Autoplay]}
        effect="fade"
        autoplay={{ delay: 6000 }}
        loop
        className="h-full"
      >
        {slides.map(slide => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative h-full flex items-center justify-center bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.bg})` }}
            >
              <div className="absolute inset-0 bg-emerald-900/60"></div>
              <div className="relative text-center text-white z-10 px-4">
                <h2 className="text-sm uppercase tracking-widest mb-2">
                  {slide.id === 2 ? "Verse of the Day" : "Faith & Community"}
                </h2>
                <h1 className="text-5xl font-bold mb-4">{slide.title}</h1>
                <p className="max-w-2xl mx-auto mb-6 text-lg">{slide.subtitle}</p>
                <button className="bg-white text-emerald-700 px-6 py-3 rounded-lg font-semibold hover:bg-emerald-100 transition">
                  Learn More
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
