import Link from 'next/link';
import { FileSearch } from 'lucide-react';
import PillButton from '../components/ui/PillButton';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-24">
      <div className="w-16 h-16 rounded-full bg-grass-100 text-grass-600 flex items-center justify-center mb-6">
        <FileSearch className="w-7 h-7" />
      </div>

      <span className="block font-sans text-xs font-bold text-grass-600 uppercase tracking-widest">
        Error 404
      </span>
      <h1 className="mt-2 font-headline uppercase text-5xl sm:text-6xl text-green-900 tracking-tight leading-none">
        Gazette Not Found
      </h1>
      <p className="mt-4 text-sm sm:text-base text-ink-500 max-w-md leading-relaxed">
        This record doesn&apos;t exist in the current registry. It may have been moved, retired, or the reference link is incorrect.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <PillButton href="/">Return Home</PillButton>
        <Link
          href="/database"
          className="font-sans text-sm font-bold text-green-900 hover:text-grass-600 underline underline-offset-4 transition-colors"
        >
          Browse the Database
        </Link>
      </div>
    </div>
  );
}
