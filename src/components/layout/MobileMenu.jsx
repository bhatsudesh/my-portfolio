import { navigationLinks } from '../../data/navigation.js';
import NavItem from '../ui/NavItem.jsx';

export default function MobileMenu({ isOpen, activeSectionId, onNavigate }) {
  return (
    // A CSS transition on purpose: animating `height: auto` with Motion re-applies the
    // scroll position while measuring, which cancels the smooth scroll to a section.
    <div
      id="mobile-menu"
      inert={!isOpen}
      className={`grid bg-page transition-[grid-template-rows,opacity] duration-300 tablet:hidden ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
    >
      <ul className="overflow-hidden px-4">
        {navigationLinks.map((link) => (
          <li key={link.sectionId} className="border-b border-surface py-2 last:border-b-0 last:pb-6">
            <NavItem
              href={`#${link.sectionId}`}
              isActive={activeSectionId === link.sectionId}
              onClick={onNavigate}
              className="flex h-8 items-center"
            >
              {link.label}
            </NavItem>
          </li>
        ))}
      </ul>
    </div>
  );
}
