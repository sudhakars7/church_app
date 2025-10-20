export default function VerseCard({ verse }) {
return (
<div className="bg-white shadow-md rounded-lg p-4 mb-4 border-l-4 border-emerald-600">
<p className="italic text-gray-800">“{verse.text}”</p>
<span className="block text-right text-sm text-gray-500">{verse.reference}</span>
</div>
);
}