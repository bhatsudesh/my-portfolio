export default function NavItem({ href, isActive = false, onClick, className = '', children }) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={isActive ? 'location' : undefined}
      className={`leading-[1.3] transition-colors hover:text-white ${isActive ? 'text-white' : 'text-muted'} ${className}`}
    >
      {children}
    </a>
  );
}
