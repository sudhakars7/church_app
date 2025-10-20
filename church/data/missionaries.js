 import MissionaryCard from "../components/MissionaryCard";

const missionaries = [
  {
    name: "William Carey",
    location: "Kenya",
    image: "/WilliamCarey.jpg",
    mission: "Providing education and healthcare to all ages.",
    testimonials: [
      "John's work has changed lives.",
      "The community is thriving thanks to his efforts.",
      "A true servant of the community.",
    ],
  },
  {
    name: "Pandita Ramabai",
    location: "India",
    image: "/Pandita_Ramabai.jpg",
    mission: "Empowering women and teaching biblical values to children.",
    testimonials: [
      "The children now sing worship songs with joy!",
      "We have seen lives transformed by prayer.",
      "The Lord provides in every situation.",
    ],
  },
   {
    name: "Mother Teresa",
    location: "India",
    image: "/mother_teresa_1.jpg",
    mission: "Empowering women and teaching biblical values to children.",
    testimonials: [
      "The children now sing worship songs with joy!",
      "We have seen lives transformed by prayer.",
      "The Lord provides in every situation.",
    ],
  },
  
];

export default function MissionariesPage() {
  return (
    <section className="min-h-screen bg-green-50 py-12 px-6">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-10">
        Our Missionaries & Their Stories
      </h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {missionaries.map((m, i) => (
          <MissionaryCard key={i} missionary={m} />
        ))}
      </div>
    </section>
  );
}
