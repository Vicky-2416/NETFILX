export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-gradient-to-b from-black/80 to-black/0">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="select-none text-xl font-extrabold tracking-[0.25em] text-netflixRed">
              NETFLIX
            </div>
            <nav className="hidden items-center gap-4 text-sm text-white/80 md:flex">
              <a className="hover:text-white" href="#tv">
                TV Shows
              </a>
              <a className="hover:text-white" href="#movies">
                Movies
              </a>
              <a className="hover:text-white" href="#new">
                New & Popular
              </a>
              <a className="hover:text-white" href="#mylist">
                My List
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded bg-netflixRed px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Sign In
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

