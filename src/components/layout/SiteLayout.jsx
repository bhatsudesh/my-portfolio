import { useActiveSection } from '../../hooks/useActiveSection.js';
import { navigationLinks } from '../../data/navigation.js';
import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';

const sectionIds = navigationLinks.map((link) => link.sectionId);

export default function SiteLayout({ children }) {
  const activeSectionId = useActiveSection(sectionIds);

  return (
    <>
      <Navbar activeSectionId={activeSectionId} />
      {children}
      <Footer />
    </>
  );
}
