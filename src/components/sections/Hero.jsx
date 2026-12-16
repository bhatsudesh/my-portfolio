import { config } from '../../data/config.js';
import { profile, stats } from '../../data/profile.js';
import { SECTION_IDS } from '../../data/navigation.js';
import DotBackdrop from '../ui/DotBackdrop.jsx';
import Reveal from '../ui/Reveal.jsx';
import StatPill from '../ui/StatPill.jsx';

export default function Hero() {
  return (
    <section
      id={SECTION_IDS.top}
      className="flex flex-col items-center gap-12 px-4 py-[72px] tablet:px-6 tablet:py-32"
    >
      <div className="relative flex w-full items-center justify-center rounded-[200px] py-[72px] tablet:py-6 desktop:h-[480px]">
        <DotBackdrop />
        {/* The radial gradient clears the dots behind the text. */}
        <div className="relative flex w-full flex-col items-center justify-center gap-6 bg-[radial-gradient(50%_56%_at_50%_50%,#111_0%_80%,transparent)] px-6 py-[72px] text-center tablet:w-[90%] tablet:bg-[radial-gradient(50%_82.57%_at_50%_50%,#111_0%_70%,transparent)] tablet:px-[72px] tablet:py-6 desktop:h-[432px] desktop:w-[800px] desktop:px-16">
          <Reveal onMount delay={0.2}>
            <img
              src={config.avatarUrl}
              alt=""
              width="240"
              height="120"
              className="h-[90px] w-[180px] rounded-[60px] object-cover tablet:h-[120px] tablet:w-[240px]"
            />
          </Reveal>
          <Reveal onMount delay={0.4}>
            <h1 className="text-[64px] leading-none tracking-[-0.02em]">
              <em className="font-serif">{profile.firstName}</em>{' '}
              <span className="font-semibold">{profile.lastName}</span>
            </h1>
          </Reveal>
          <Reveal onMount delay={0.5}>
            <p className="text-muted">{profile.headline}</p>
          </Reveal>
        </div>
      </div>
      <Reveal onMount delay={0.5}>
        <ul className="flex flex-col items-center gap-4 tablet:flex-row">
          {stats.map((stat) => (
            <StatPill key={stat.id} {...stat} />
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
