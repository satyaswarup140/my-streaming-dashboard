'use client';
import Link from 'next/link';


export default function Header() {
return (
<header className="flex items-center justify-between p-4 bg-gray-800">
<Link href="/" className="text-xl font-bold">🎬 StreamBox</Link>
<nav className="space-x-4">
<Link href="/" className="hover:text-blue-400">Home</Link>
<Link href="/about" className="hover:text-blue-400">About</Link>
</nav>
</header>
);
}
