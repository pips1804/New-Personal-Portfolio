import { Helmet } from 'react-helmet-async';
import { Seo } from '@/components/layout/Seo';
import { useSettings } from '@/hooks/useSettings';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { ExperienceAndTech } from '@/components/sections/ExperienceAndTech';
import { ProjectsPreview } from '@/components/sections/ProjectsPreview';
import { GallerySection } from '@/components/sections/GallerySection';
import { GithubSection } from '@/components/sections/GithubSection';
import { Contact } from '@/components/sections/Contact';

const Home = () => {
  const { data: settings } = useSettings();
  const fullName = settings?.full_name ?? 'Developer';
  const title = settings?.title ?? 'Full-Stack Engineer';
  const bio = settings?.bio_short ?? undefined;

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: fullName,
    jobTitle: title,
    email: settings?.email ?? undefined,
    image: settings?.profile_image ?? undefined,
    sameAs: [
      settings?.github_url,
      settings?.linkedin_url,
      settings?.twitter_url,
      settings?.instagram_url,
    ].filter(Boolean),
  };

  return (
    <>
      <Seo description={bio} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(personLd)}</script>
      </Helmet>

      <Hero />
      <About />
      <ExperienceAndTech />
      <ProjectsPreview />
      <GallerySection />
      <GithubSection />
      <Contact />
    </>
  );
};

export default Home;
