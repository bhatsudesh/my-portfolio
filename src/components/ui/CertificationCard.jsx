import Icon from '../icons/Icon.jsx';
import Reveal from './Reveal.jsx';

export default function CertificationCard({ title, issuer, description, url }) {
  return (
    <Reveal className="flex flex-col gap-3 rounded-3xl border border-outline p-6">
      <h3 className="text-2xl leading-[1.3]">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline-offset-4 hover:underline"
        >
          {title}
          {/* Non-breaking space keeps the icon on the same line as the last word. */}
          {'\u00a0'}
          <Icon name="externalLink" size={18} className="inline-block align-[-1px] text-muted" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </h3>
      <p className="text-sm text-muted">{issuer}</p>
      <p className="text-muted">{description}</p>
    </Reveal>
  );
}
