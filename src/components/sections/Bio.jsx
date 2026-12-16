import { bioParagraphs } from '../../data/profile.js';
import RevealText from '../ui/RevealText.jsx';

export default function Bio() {
  return (
    <section className="px-4 py-32 tablet:px-6">
      <div className="mx-auto flex max-w-[480px] flex-col gap-5 text-justify text-lg leading-[1.3]">
        {bioParagraphs.map((paragraph) => (
          <RevealText key={paragraph} text={paragraph} />
        ))}
      </div>
    </section>
  );
}
