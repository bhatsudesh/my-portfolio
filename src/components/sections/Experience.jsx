import { experience } from '../../data/experience.js';
import { SECTION_IDS } from '../../data/navigation.js';
import ExperienceItem from '../ui/ExperienceItem.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';

const TITLE = [{ text: 'Companies ' }, { text: 'I\'ve worked', accent: true }, { text: ' at' }];

export default function Experience() {
  return (
    <section
      id={SECTION_IDS.experience}
      className="flex flex-col gap-32 px-4 py-32 tablet:px-6 desktop:flex-row desktop:items-start desktop:gap-12"
    >
      <SectionHeader icon="branch" label="Experience" title={TITLE} />
      <ol className="min-w-0 flex-1">
        {experience.map((job, index) => (
          <ExperienceItem
            key={job.company}
            {...job}
            isFirst={index === 0}
            isLast={index === experience.length - 1}
          />
        ))}
      </ol>
    </section>
  );
}
