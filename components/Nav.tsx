import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const links = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/60 bg-white/70 backdrop-blur dark:border-neutral-800/60 dark:bg-neutral-950/70">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a
          href="#top"
          className="text-sm font-semibold tracking-tight text-stone-700 dark:text-neutral-100"
        >
          Anna Bashlakova
        </a>
        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 text-sm text-neutral-600 dark:text-neutral-400 sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="transition hover:text-pink-600 dark:hover:text-pink-400"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
