import Icon from '../icons/Icon.jsx';
import Reveal from './Reveal.jsx';

/** `title` is a list of { text, accent }: accents are white italic serif, the rest muted sans. */
export default function SectionHeader({ icon, label, title }) {
  return (
    <div className="flex flex-col gap-[30px] desktop:sticky desktop:top-20 desktop:w-[420px] desktop:shrink-0">
      <Reveal className="flex items-center gap-6">
        <div className="flex h-9 items-center gap-2 rounded-full bg-surface px-4">
          <Icon name={icon} size={20} />
          {label}
        </div>
        <div className="h-px flex-1 bg-surface" />
      </Reveal>
      <Reveal>
        <h2 className="text-5xl leading-none tracking-[-0.02em] text-muted">
          {title.map(({ text, accent }) =>
            accent ? (
              <em key={text} className="font-serif text-white">
                {text}
              </em>
            ) : (
              <span key={text}>{text}</span>
            ),
          )}
        </h2>
      </Reveal>
    </div>
  );
}
