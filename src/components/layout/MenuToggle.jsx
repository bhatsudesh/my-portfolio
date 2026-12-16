const BAR = 'absolute left-2 h-0.5 w-6 rounded-full bg-white transition duration-300';

/** Hamburger that morphs into a close icon (phone layout only). */
export default function MenuToggle({ isOpen, onToggle }) {
  return (
    <button
      type="button"
      className="relative size-10 cursor-pointer tablet:hidden"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
    >
      <span className={`${BAR} top-[11px] ${isOpen ? 'opacity-0' : ''}`} />
      <span className={`${BAR} top-[19px] ${isOpen ? 'rotate-45' : ''}`} />
      <span className={`${BAR} top-[19px] ${isOpen ? '-rotate-45' : ''}`} />
      <span className={`${BAR} top-[27px] ${isOpen ? 'opacity-0' : ''}`} />
    </button>
  );
}
