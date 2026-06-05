import { Helmet } from 'react-helmet-async';

interface SeoProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  noindex?: boolean;
}

const SITE_NAME = 'Jhon Paul · Portfolio';
const DEFAULT_DESCRIPTION =
  'Personal portfolio of Jhon Paul — full-stack engineer crafting thoughtful, performant software.';

export const Seo = ({
  title,
  description = DEFAULT_DESCRIPTION,
  image,
  url,
  noindex,
}: SeoProps) => {
  const fullTitle = title ? `${title} · ${SITE_NAME}` : SITE_NAME;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {image && <meta property="og:image" content={image} />}
      {url && <meta property="og:url" content={url} />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}
      {url && <link rel="canonical" href={url} />}
      {noindex && <meta name="robots" content="noindex,nofollow" />}
    </Helmet>
  );
};
