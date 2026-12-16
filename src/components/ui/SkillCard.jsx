import RatingDots from './RatingDots.jsx';
import Reveal from './Reveal.jsx';

export default function SkillCard({ title, skills }) {
  return (
    <Reveal className="flex flex-col gap-12 rounded-3xl border border-outline p-6">
      <h3 className="text-2xl leading-[1.3]">{title}</h3>
      <ul className="grid gap-x-12 gap-y-6 tablet:grid-cols-2">
        {skills.map(({ name, rating }) => (
          <li key={name} className="flex h-6 items-center justify-between gap-2.5 tablet:justify-start">
            <span className="w-24 shrink-0 text-muted">{name}</span>
            <RatingDots rating={rating} />
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
