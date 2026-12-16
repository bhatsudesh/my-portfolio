import { MotionConfig } from 'motion/react';
import SiteLayout from './components/layout/SiteLayout.jsx';
import HomePage from './pages/HomePage.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SiteLayout>
        <HomePage />
      </SiteLayout>
    </MotionConfig>
  );
}
