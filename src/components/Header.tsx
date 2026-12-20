/** Claw mark, drawn for this page. The favicon uses the same paths. */
function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="h-6 w-6" fill="currentColor" aria-hidden="true">
      <path d="M9.500 30c-1.200-3.200-3.700-5.200-4.300-9.100C4.300 14.500 7.600 7.200 13.800 2.200c-.6 3.200-.9 5.600-.5 7.800l-1.700.7 1.900 1.300-1.500 1.200 2.100.9-1 1.500c1.800 1.400 4.300 1.700 6.700 1 1.900 3.700.9 8-2.300 10.500-1 .8-1.500 1.700-1.700 2.900z" />
      <path d="M16.400 14.500c2.400-.9 4.100-2.700 4.900-5.200l-1.500-.5 1.800-1.200-.9-1.300 1.700-.4c.1-1.100 0-2.100-.2-3.200 4.600 3.200 6.200 8.800 3.700 13.200-.8 1.300-1.900 2.300-3.300 2.900-1.200-2.200-3.400-3.900-6.200-4.300z" />
    </svg>
  );
}

const links = [["#name", "The name"], ["#abilities", "Abilities"], ["#method", "Method"], ["#work", "Work"]] as const;

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-10">
      <a href="#top" className="flex items-center gap-2.5 py-1 text-sm font-semibold tracking-[.18em]"><Mark />IGOR</a>
      {/* to the right, where no antenna crosses the words */}
      <div className="flex items-center gap-9">
        <nav aria-label="Main" className="hidden gap-8 text-sm font-medium md:flex">
          {links.map(([href, name]) => <a key={href} href={href} className="py-1 underline-offset-4 hover:underline">{name}</a>)}
        </nav>
        <a href="#contact" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-foam transition-colors hover:bg-deep">Contact</a>
      </div>
    </header>
  );
}
