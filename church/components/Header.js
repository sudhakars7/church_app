import Link from 'next/link';
export default function Header() {
return (
<header className="bg-emerald-700 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Church</h1>
        <nav className="space-x-6">
          <Link href="/">Home</Link>
          <Link href="/bible">Bible</Link>
          <Link href="/songs">Songs</Link>
          <Link href="/stories">Stories</Link>
          <Link href="/missionaries">Missionaries</Link>
          <Link href="/store">Store</Link>
          <Link href="/sunday-school">Sunday School</Link>
        </nav>
        <button className="bg-white text-emerald-700 px-4 py-2 rounded-lg font-semibold hover:bg-emerald-100 transition">
          Join Us
        </button>
      </div>
    </header>
);
}