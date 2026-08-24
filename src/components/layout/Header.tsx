import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-white font-bold">M</span>
            </div>
            <span className="text-xl font-bold tracking-tight">
              Medi<span className="text-accent">Compare</span>
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/search" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Find Services
          </Link>
          <Link href="/hospitals" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Hospitals
          </Link>
          <Link href="/compare" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Compare
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard"
            className="text-sm font-medium hover:text-primary transition-colors hidden sm:block"
          >
            For Partners
          </Link>
          <button className="bg-primary text-primary-foreground hover:opacity-90 h-9 px-4 py-2 inline-flex items-center justify-center rounded-md text-sm font-medium transition-opacity">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
}
