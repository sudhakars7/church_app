import LessonCard from "../components/LessonCard";

const lessons = [
  {
    id: 1,
    title: "God’s Creation",
    image: "/God’s Creation.png",
    videoUrl: "https://www.youtube.com/embed/tj0T7Uohr8k",
    memoryVerse: "Genesis 1:1",
    description: "Learn how God created the world in 7 days.",
  },
  {
    id: 2,
    title: "Noah’s Ark",
    image: "/nah.png",
    videoUrl: "https://www.youtube.com/embed/qzYjy6lhRag",
    memoryVerse: "Genesis 9:13",
    description: "The story of faith and obedience through Noah’s Ark.",
  },
];

export default function SundaySchool() {
  return (
    <div className="bg-emerald-50 min-h-screen">
      <div className="text-center py-10">
        <h2 className="text-3xl font-bold text-emerald-700">Sunday School</h2>
        <p className="text-lg text-emerald-600 mt-2">Fun Bible Learning for Kids</p>
      </div>
      <div className="container mx-auto grid md:grid-cols-2 gap-6 p-6">
        {lessons.map(lesson => (
          <LessonCard key={lesson.id} lesson={lesson} />
        ))}
      </div>
    </div>
  );
}
