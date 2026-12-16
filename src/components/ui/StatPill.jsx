import Icon from '../icons/Icon.jsx';

export default function StatPill({ icon, parts }) {
  return (
    <li className="flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-surface px-4">
      <Icon name={icon} className="text-icon" />
      <span className="text-muted">
        {parts.map((part) => (
          <span key={part.text} className={part.strong ? 'text-white' : undefined}>
            {part.text}
          </span>
        ))}
      </span>
    </li>
  );
}
