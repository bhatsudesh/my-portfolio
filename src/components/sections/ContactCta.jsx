import { config } from '../../data/config.js';
import { SECTION_IDS } from '../../data/navigation.js';
import DotBackdrop from '../ui/DotBackdrop.jsx';
import PillButton from '../ui/PillButton.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function ContactCta() {
  return (
    <section id={SECTION_IDS.contact} className="px-4 py-6 tablet:px-6 tablet:py-[72px]">
      <div className="relative flex h-[640px] items-center justify-center rounded-[160px] py-6 tablet:h-80">
        <DotBackdrop />
        <div className="relative flex w-full max-w-[480px] flex-col items-center gap-6 bg-[radial-gradient(57.36%_75%_at_50%_50%,#111_0%,#111_78%,transparent_100%)] px-12 py-6 text-center">
          <h2 className="max-w-[214px] text-4xl leading-none tracking-[-0.02em] text-muted tablet:max-w-none">
            <em className="font-serif text-white">Interested </em> in
            <br />
            working together?
          </h2>
          <div className="flex flex-col items-center gap-4">
            <Reveal>
              <PillButton href={config.contactUrl} icon="message">
                Reach me out
              </PillButton>
            </Reveal>
            <Reveal>
              <PillButton href={config.resumeUrl} icon="cloudDownload" variant="secondary">
                Download my resume
              </PillButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
