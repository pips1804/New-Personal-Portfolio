import { Helmet } from 'react-helmet-async';
import { Seo } from '@/components/layout/Seo';
import { useSettings } from '@/hooks/useSettings';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { TechStackPreview } from '@/components/sections/TechStackPreview';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProjectsPreview } from '@/components/sections/ProjectsPreview';
import { GallerySection } from '@/components/sections/GallerySection';
import { Contact } from '@/components/sections/Contact';

const Home = () => {
  const { data: settings } = useSettings();
  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: settings.full_name,
    jobTitle: settings.title,
    email: settings.email ?? undefined,
    image: settings.profile_image ?? undefined,
    sameAs: [
      settings.github_url,
      settings.linkedin_url,
      settings.twitter_url,
      settings.instagram_url,
    ].filter(Boolean),
  };

  return (
    <>
      <Seo description={settings.bio_short ?? undefined} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(personLd)}</script>
      </Helmet>
      <Hero />
      <About />
      <TechStackPreview />
      <ExperienceSection />
      <ProjectsPreview />
      <GallerySection />
      <Contact />
    </>
  );
};

export default Home;
