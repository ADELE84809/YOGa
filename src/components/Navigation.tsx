import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Flower2, Menu, X, Bookmark, ArrowUpRight } from 'lucide-react';

const sections = [
  ['Exercise library', '/exercises'],
  ['Practice tools', '/ai-tools'],
  ['Courses', '/courses'],
  ['Blog', '/blog'],
  ['My practice', '/wellness-os'],
  ['About', '/about'],
];

export function Navigation() {
  const { pathname, search } = useLocation();
  const [open, setOpen] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    const notify = () => setStorageError(true);
    window.addEventListener('practice-storage-error', notify);
    return () => window.removeEventListener('practice-storage-error', notify);
  }, []);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [pathname, search]);
  const nav = sections.map(([name, path]) =>
    path === '/blog' ? (
      <a key={path} href={path} className="py-3 px-2 hover:text-sage-600">
        {name}
      </a>
    ) : (
      <Link
        key={path}
        to={path}
        aria-current={
          pathname === path ||
          (path === '/exercises' && pathname.startsWith('/exercise/')) ||
          (path === '/courses' && pathname.startsWith('/courses/'))
            ? 'page'
            : undefined
        }
        className="py-3 px-2 aria-[current=page]:text-sage-700 aria-[current=page]:underline underline-offset-8 hover:text-sage-600"
      >
        {name}
      </Link>
    ),
  );
  return (
    <header
      className="fixed top-0 inset-x-0 z-50 bg-cream-50 border-b border-sage-100"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="section-padding h-[68px] flex items-center justify-between gap-2">
        <a className="sr-only focus:not-sr-only focus:absolute bg-white" href="#practice-content">
          Skip to content
        </a>
        <Link to="/" className="inline-flex items-center gap-2" onClick={() => setOpen(false)}>
          <Flower2 className="w-8 h-8 text-[#1e5946]" strokeWidth={1.5} />
          <span className="font-display tracking-tight text-[18px] sm:text-xl font-semibold text-[#163e33]">
            GlobalYogaCourse
          </span>
        </Link>
        <nav
          aria-label="Main"
          className="hidden lg:flex gap-0 xl:gap-3 text-[13px] xl:text-sm font-medium whitespace-nowrap"
        >
          {nav}
        </nav>
        <div className="flex items-center gap-1">
          <Link
            to="/exercises?saved=1"
            aria-label="Saved practices"
            className="p-2.5 rounded-full text-sage-700 hover:bg-sage-100"
          >
            <Bookmark size={19} />
          </Link>
          <Link
            to="/routine-builder"
            className="btn-primary hidden sm:inline-flex text-sm px-4 py-2.5 ml-2 whitespace-nowrap"
          >
            Build a routine <ArrowUpRight size={16} />
          </Link>
          <button
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls={open ? 'mobile-navigation' : undefined}
            ref={button}
            className="p-2 -mr-2 lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="lg:hidden grid text-sm font-medium section-padding py-4 border-t divide-y max-h-[75dvh] overflow-y-auto shadow-xl"
          onClick={() => setOpen(false)}
        >
          {nav}
          <Link to="/routine-builder" className="rounded-xl p-3 bg-sage-800 text-white text-center mt-4">
            Build a routine
          </Link>
        </nav>
      )}

      {storageError && (
        <p role="alert" className="bg-clay-50 p-3 text-center text-sm">
          Unable to save changes. Allow browser storage or free up space and try again.{' '}
          <button onClick={() => setStorageError(false)} className="underline">
            Dismiss
          </button>
        </p>
      )}
    </header>
  );
}
