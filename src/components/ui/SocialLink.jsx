import Icon from '../icons/Icon.jsx';

export default function SocialLink({ label, icon, url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-icon transition-colors hover:text-white"
    >
      <Icon name={icon} size={30} />
    </a>
  );
}
