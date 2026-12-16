import Reveal from './Reveal.jsx';
import TimelineMarker from './TimelineMarker.jsx';

export default function ExperienceItem({ company, role, period, highlights, isFirst, isLast }) {
  return (
    <li className="flex gap-6">
      <TimelineMarker isFirst={isFirst} isLast={isLast} />
      <div className={`min-w-0 flex-1 ${isFirst ? 'pt-1.5' : 'pt-[62px]'}`}>
        <Reveal className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl leading-[1.3]">{company}</h3>
            <div className="flex flex-col gap-1 text-muted tablet:flex-row tablet:items-center tablet:gap-4">
              <p>{role}</p>
              <span className="hidden size-1 rounded-full bg-outline tablet:block" />
              <p className="italic">{period}</p>
            </div>
          </div>
          <ul className="list-disc pl-[27px] text-muted">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </li>
  );
}
