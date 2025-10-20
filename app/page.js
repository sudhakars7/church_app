import HeroCarousel from "@/church/components/HeroCarousel";
import StoryCard from "@/church/components/StoryCard";
import VerseSection from "@/church/components/VerseSection";

import SongCard from "@/church/components/SongCard";
import SundaySchool from "@/church/components/SundaySchool";
import MissionariesPage from "@/church/data/missionaries";

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <VerseSection />
      <StoryCard />
      <SongCard />
      <SundaySchool />
      <MissionariesPage />
    </>
  );
}
