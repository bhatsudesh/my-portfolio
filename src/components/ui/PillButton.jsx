import Icon from '../icons/Icon.jsx';

const VARIANTS = {
  primary: 'bg-light text-page tracking-[-0.02em]',
  secondary: 'border border-outline bg-surface text-white',
};

/** Rounded call-to-action link. Without `href` it renders as an inert link. */
export default function PillButton({ href, icon, variant = 'primary', external = false, children }) {
  return (
    <a
      href={href || undefined}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      // TODO: the hover ring is inferred from a transparent 10px shadow in the original.
      className={`inline-flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 font-semibold shadow-[0_0_0_10px_rgba(119,119,119,0)] transition-shadow duration-300 hover:shadow-[0_0_0_4px_rgba(119,119,119,0.3)] ${VARIANTS[variant]}`}
    >
      {children}
      <Icon name={icon} />
    </a>
  );
}
