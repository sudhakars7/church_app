export default function MissionaryCard({ missionary }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img
        src={missionary.image}
        alt={missionary.name}
        className="w-full h-60 object-cover"
      />
      <div className="p-5">
        <h3 className="text-emerald-700 text-xl font-bold mb-1">{missionary.name}</h3>
        <p className="text-gray-500 text-sm mb-3">{missionary.location}</p>
        <p className="text-gray-700 italic mb-4">“{missionary.testimony}”</p>
        <div className="flex justify-end">
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition">
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}
