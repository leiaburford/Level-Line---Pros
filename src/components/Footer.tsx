import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-slate text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl">LevelLine Pros</p>
          <p className="mt-2 text-sm text-white/70">
            An independent directory for comparing foundation repair, piering, slab leveling, crawlspace
            encapsulation, and basement waterproofing contractors.
          </p>
        </div>
        <div className="text-sm text-white/80">
          <p className="font-medium text-white">Homeowners</p>
          <div className="mt-2 flex flex-col gap-1">
            <Link href="/directory" className="text-white/80 hover:text-white">
              Browse contractors
            </Link>
            <Link href="/about" className="text-white/80 hover:text-white">
              About LevelLine Pros
            </Link>
            <Link href="/states/tx" className="text-white/80 hover:text-white">
              Texas soil & cost notes
            </Link>
            <Link href="/states/mo" className="text-white/80 hover:text-white">
              Midwest basement notes
            </Link>
          </div>
        </div>
        <div className="text-sm text-white/80">
          <p className="font-medium text-white">Contractors</p>
          <div className="mt-2 flex flex-col gap-1">
            <Link href="/for-contractors" className="text-white/80 hover:text-white">
              List your company
            </Link>
            <Link href="/admin" className="text-white/80 hover:text-white">
              Admin
            </Link>
          </div>
          <p className="mt-4 text-xs text-white/55">
            Inspection requests go to the selected contractor record only — no broker resale.
          </p>
        </div>
      </div>
    </footer>
  );
}
