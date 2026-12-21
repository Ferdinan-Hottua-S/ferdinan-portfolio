import { MotionConfig } from 'framer-motion';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PrintCV } from './components/PrintCV';
import { ProfileSection } from './components/ProfileSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgress } from './components/ScrollProgress';
import { NAV_ITEMS, PROFILE, STORAGE_KEYS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { usePersistentState } from './hooks/usePersistentState';
import {
  cloneDefaultCertificates,
  isCertificateArray,
  isPhotoSelection,
} from './lib/certificates';
import type { Certificate, PhotoSelection } from './types/portfolio';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

const DEFAULT_PHOTO: PhotoSelection = {
  mode: 'preset',
  value: PROFILE.photoPresets[0]?.id ?? 'portrait',
};

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  const [certificates, setCertificates] = usePersistentState<Certificate[]>(
    STORAGE_KEYS.certificates,
    cloneDefaultCertificates,
    isCertificateArray,
  );

  const [photo, setPhoto] = usePersistentState<PhotoSelection>(
    STORAGE_KEYS.photo,
    () => ({ ...DEFAULT_PHOTO }),
    isPhotoSelection,
  );

  return (
    <MotionConfig reducedMotion="user">
      <div id="app-shell" className="relative min-h-screen bg-cream">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:border focus:border-cobalt-700 focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-cobalt-700 focus:shadow-lift"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <Header activeSection={activeSection} />

        <main id="main-content">
          {/* Nav section 01 spans the hero and the formal biography. */}
          <div id="profile">
            <Hero photo={photo} onPhotoChange={setPhoto} credentialCount={certificates.length} />
            <ProfileSection />
          </div>

          <ExpertiseSection />
          <ExperienceSection />
          <ProjectsSection />
          <CertificatesSection certificates={certificates} setCertificates={setCertificates} />
          <ContactSection />
        </main>
      </div>

      {/* Screen-hidden, revealed only by @media print for clean CV/PDF export. */}
      <PrintCV certificates={certificates} />
    </MotionConfig>
  );
}
