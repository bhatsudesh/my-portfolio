import Bio from '../components/sections/Bio.jsx';
import Certifications from '../components/sections/Certifications.jsx';
import ContactCta from '../components/sections/ContactCta.jsx';
import Experience from '../components/sections/Experience.jsx';
import Hero from '../components/sections/Hero.jsx';
import Skills from '../components/sections/Skills.jsx';
import Divider from '../components/ui/Divider.jsx';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Divider />
      <Bio />
      <Divider />
      <Experience />
      <Divider />
      <Skills />
      <Divider />
      <Certifications />
      <Divider />
      <ContactCta />
    </main>
  );
}
