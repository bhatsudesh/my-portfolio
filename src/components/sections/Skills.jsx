import { SECTION_IDS } from '../../data/navigation.js';
import { skillGroups } from '../../data/skills.js';
import SectionHeader from '../ui/SectionHeader.jsx';
import SkillCard from '../ui/SkillCard.jsx';

const TITLE = [{ text: 'Skill', accent: true }, { text: ' levels' }];

export default function Skills() {
  return (
    <section
      id={SECTION_IDS.skills}
      className="flex flex-col gap-32 px-4 py-32 tablet:px-6 desktop:flex-row desktop:items-start desktop:gap-12"
    >
      <SectionHeader icon="layers" label="Skills" title={TITLE} />
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        {skillGroups.map((group) => (
          <SkillCard key={group.title} {...group} />
        ))}
      </div>
    </section>
  );
}
