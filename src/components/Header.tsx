import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-white/10 bg-slate-deep text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-3 text-white">
          <Image
            src="/icon-192.png"
            alt=""
            width={40}
            height={40}
            preload
            className="h-10 w-10 rounded-md"
          />
          <span>
            <span className="block font-serif text-xl leading-none">LevelLine Pros</span>
            <span className="text-xs tracking-wide text-white/70">Foundation & waterproofing directory</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm md:flex">
          <Link href="/directory" className="text-white hover:text-amber">
            Directory
          </Link>
          <Link href="/states/tx" className="text-white hover:text-amber">
            Cost guides
          </Link>
          <Link href="/for-contractors" className="text-white hover:text-amber">
            For contractors
          </Link>
          <Link
            href="/directory"
            className="rounded-md bg-copper px-3 py-2 font-medium text-white hover:bg-copper-dark"
          >
            Find a contractor
          </Link>
        </nav>
        <Link href="/directory" className="rounded-md bg-copper px-3 py-2 text-sm text-white md:hidden">
          Search
        </Link>
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t border-white/10 px-4 py-2 text-sm md:hidden">
        <Link href="/directory" className="whitespace-nowrap text-white">
          Directory
        </Link>
        <Link href="/states/tx" className="whitespace-nowrap text-white">
          Cost guides
        </Link>
        <Link href="/for-contractors" className="whitespace-nowrap text-white">
          For contractors
        </Link>
      </nav>
    </header>
  );
}
