export default function LessonCard({ lesson }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img src={lesson.image} alt={lesson.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold text-emerald-700 mb-2">{lesson.title}</h3>
        <p className="text-gray-600 mb-2">{lesson.description}</p>
        <p className="text-sm text-gray-500 mb-4">
          📖 Memory Verse: <em>{lesson.memoryVerse}</em>
        </p>
        <div className="flex justify-between">
          <a
            href={lesson.videoUrl}
            target="_blank"
            className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 transition"
          >
            Watch Video
          </a>
          <button className="bg-yellow-400 text-emerald-900 px-4 py-2 rounded hover:bg-yellow-300 transition">
            Take Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
