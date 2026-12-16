import { certifications } from '../../data/certifications.js';
import { SECTION_IDS } from '../../data/navigation.js';
import CertificationCard from '../ui/CertificationCard.jsx';
import SectionHeader from '../ui/SectionHeader.jsx';

const TITLE = [{ text: 'Certifications', accent: true }, { text: ' earned' }];

export default function Certifications() {
  return (
    <section
      id={SECTION_IDS.certifications}
      className="flex flex-col gap-32 px-4 py-32 tablet:px-6 desktop:flex-row desktop:items-start desktop:gap-12"
    >
      <SectionHeader icon="award" label="Certifications" title={TITLE} />
      <div className="flex min-w-0 flex-1 flex-col gap-6">
        {certifications.map((certification) => (
          <CertificationCard key={certification.url} {...certification} />
        ))}
      </div>
    </section>
  );
}
