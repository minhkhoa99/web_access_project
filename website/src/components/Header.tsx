import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-gray-800">
          MyAgency
        </Link>
        <div className="flex space-x-4">
          <Link href="/services" className="text-gray-600 hover:text-gray-800">Services</Link>
          <Link href="/portfolio" className="text-gray-600 hover:text-gray-800">Portfolio</Link>
          <Link href="/contact" className="text-gray-600 hover:text-gray-800">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
