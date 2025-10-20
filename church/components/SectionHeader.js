export default function SectionHeader({ title, subtitle }) {
return (
<div className="text-center mb-6">
<h2 className="text-2xl font-bold text-emerald-700">{title}</h2>
{subtitle && <p className="text-gray-600">{subtitle}</p>}
</div>
);
}